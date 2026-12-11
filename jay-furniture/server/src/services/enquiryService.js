/**
 * Jay Furniture — Enquiry and Order Service with ACID MySQL Transactions
 */
const db = require('../config/db');
const logger = require('../utils/logger');

const inMemoryEnquiries = [];

const createEnquiry = async (enquiryData, clientIp = null) => {
  const {
    name,
    phone,
    email,
    city,
    address,
    message,
    enquiryType = 'whatsapp_order',
    items = []
  } = enquiryData;

  // Calculate total amount from items
  const totalAmount = items.reduce((sum, item) => {
    return sum + ((parseFloat(item.price) || 0) * (parseInt(item.quantity, 10) || 1));
  }, 0);

  const isDbAlive = await db.checkHealth();

  if (isDbAlive) {
    let connection = null;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();

      // Insert into enquiries table
      const insertEnquirySql = `
        INSERT INTO enquiries 
        (customer_name, phone, email, city, address, message, total_amount, enquiry_type, status, ip_address)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)
      `;
      const [enquiryResult] = await connection.query(insertEnquirySql, [
        name,
        phone,
        email || null,
        city || null,
        address || null,
        message || null,
        totalAmount,
        enquiryType,
        clientIp
      ]);

      const enquiryId = enquiryResult.insertId;

      // Insert line items if any exist
      if (items.length > 0) {
        const insertItemSql = `
          INSERT INTO enquiry_items 
          (enquiry_id, product_id, product_name, sku, quantity, price, variant_info)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        for (const item of items) {
          await connection.query(insertItemSql, [
            enquiryId,
            item.productId || null,
            item.productName,
            item.sku,
            item.quantity,
            item.price,
            item.variantInfo || null
          ]);
        }
      }

      await connection.commit();
      logger.info(`Enquiry #${enquiryId} successfully saved to MySQL database via transaction.`);

      return {
        enquiryId,
        customerName: name,
        phone,
        email,
        totalAmount,
        itemCount: items.length,
        status: 'new',
        createdAt: new Date().toISOString()
      };
    } catch (error) {
      if (connection) {
        await connection.rollback();
        logger.error('Transaction rolled back due to error:', error);
      }
      throw error;
    } finally {
      if (connection) {
        connection.release();
      }
    }
  }

  // Resilient fallback record keeping
  logger.warn('MySQL not actively reachable for transaction; recording enquiry in memory store.');
  const enquiryId = inMemoryEnquiries.length + 10001;
  const newRecord = {
    enquiryId,
    customerName: name,
    phone,
    email,
    city,
    address,
    message,
    totalAmount,
    enquiryType,
    items,
    status: 'new',
    createdAt: new Date().toISOString()
  };
  inMemoryEnquiries.push(newRecord);
  return newRecord;
};

module.exports = {
  createEnquiry,
};
