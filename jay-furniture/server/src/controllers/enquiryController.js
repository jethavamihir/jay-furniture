/**
 * Jay Furniture — Enquiry and Order Submission Controller
 */
const enquiryService = require('../services/enquiryService');
const { validateEnquiryInput } = require('../validators/enquiryValidator');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const createEnquiry = async (req, res, next) => {
  try {
    const { isValid, errors, sanitizedData } = validateEnquiryInput(req.body);

    if (!isValid) {
      return sendError(res, 'Validation failed for enquiry submission.', 400, errors);
    }

    const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || null;
    const result = await enquiryService.createEnquiry(sanitizedData, clientIp);

    return sendSuccess(
      res,
      result,
      'Your order enquiry has been successfully registered. You may now continue to WhatsApp.',
      201
    );
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEnquiry,
};
