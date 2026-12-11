/**
 * Jay Furniture — Admin Customer Enquiries & WhatsApp Orders Manager
 */
import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/Admin/AdminLayout';
import { 
  MessageSquareText, 
  MessageSquare, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Search, 
  Trash2, 
  CheckCircle, 
  AlertCircle, 
  Layers, 
  X, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import api from '../../services/api';
import { openWhatsApp } from '../../utils/whatsapp';

export const AdminEnquiries = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeEnquiryModal, setActiveEnquiryModal] = useState(null);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    loadEnquiries();
  }, []);

  const loadEnquiries = async () => {
    try {
      setLoading(true);
      const data = await api.getAdminEnquiries();
      setEnquiries(data || []);
    } catch (err) {
      console.error('Error loading enquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (enquiryId, newStatus) => {
    try {
      await api.updateAdminEnquiryStatus(enquiryId, newStatus);
      setEnquiries(prev => prev.map(eq => eq.id === enquiryId ? { ...eq, status: newStatus } : eq));
      if (activeEnquiryModal && activeEnquiryModal.id === enquiryId) {
        setActiveEnquiryModal(prev => ({ ...prev, status: newStatus }));
      }
      setNotice({ type: 'success', message: `Enquiry status updated to "${newStatus}".` });
    } catch (err) {
      setNotice({ type: 'error', message: err.message || 'Failed to update status.' });
    }
  };

  const handleDelete = async (enquiryId) => {
    if (!window.confirm('Are you sure you want to delete this customer enquiry?')) return;
    try {
      await api.deleteAdminEnquiry(enquiryId);
      setEnquiries(prev => prev.filter(e => e.id !== enquiryId));
      if (activeEnquiryModal && activeEnquiryModal.id === enquiryId) {
        setActiveEnquiryModal(null);
      }
      setNotice({ type: 'success', message: 'Enquiry deleted successfully.' });
    } catch (err) {
      setNotice({ type: 'error', message: err.message || 'Failed to delete enquiry.' });
    }
  };

  const handleWhatsAppReply = (enquiry) => {
    const name = enquiry.customer_name || 'Customer';
    let text = `Hello ${name},\n\nThank you for reaching out to *Jay Furniture*! We are preparing your custom room quotation for the following designs:\n\n`;
    
    if (enquiry.items && enquiry.items.length > 0) {
      enquiry.items.forEach((it, i) => {
        text += `${i + 1}. *${it.product_name}*\n   • SKU: ${it.sku || 'N/A'}\n   • Quantity: ${it.quantity || 1}\n`;
        if (it.variant_info) text += `   • Finish/Variant: ${it.variant_info}\n`;
      });
    } else {
      text += `• Custom Bespoke Furniture Consultation\n`;
    }
    
    text += `\nI would be delighted to share 3D layout options, timber finishes, and delivery timelines.\n\nWarm regards,\nJay Furniture Design Team`;
    
    openWhatsApp(text, enquiry.phone);
  };

  const filteredEnquiries = enquiries.filter(eq => {
    const matchesFilter = filterStatus === 'all' || eq.status === filterStatus;
    const matchesSearch = !searchTerm ||
      eq.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.phone?.includes(searchTerm) ||
      eq.city?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 uppercase">New</span>;
      case 'contacted':
        return <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 uppercase">Contacted</span>;
      case 'quote_sent':
        return <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800 uppercase">Quote Sent</span>;
      case 'completed':
        return <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-green-100 text-green-800 uppercase">Completed</span>;
      case 'cancelled':
        return <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-red-100 text-red-800 uppercase">Cancelled</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-sand-200 text-charcoal-700 uppercase">{status}</span>;
    }
  };

  return (
    <AdminLayout title="Customer Enquiries & WhatsApp Orders">
      <div className="space-y-6">
        
        {/* Top Filter Bar */}
        <div className="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft-card space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-charcoal-900">
                Customer Enquiries ({filteredEnquiries.length})
              </h2>
              <p className="text-xs text-charcoal-500">
                View submitted multi-product selection requests, contact notes, and launch 1-click WhatsApp replies.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full sm:w-72 relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search name, phone, city..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 bg-sand-50/50"
              />
              <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5" />
            </div>
          </div>

          {/* Status Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 border-t border-sand-200 pt-3">
            {['all', 'new', 'contacted', 'quote_sent', 'completed', 'cancelled'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilterStatus(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  filterStatus === tab
                    ? 'bg-charcoal-900 text-white shadow-sm'
                    : 'bg-sand-50 text-charcoal-600 hover:bg-sand-100 border border-sand-200'
                }`}
              >
                {tab.replace(/_/g, ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Notice Alert */}
        {notice && (
          <div className={`p-4 rounded-2xl border text-xs flex items-center justify-between gap-3 ${
            notice.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            <div className="flex items-center gap-2">
              {notice.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              <span>{notice.message}</span>
            </div>
            <button onClick={() => setNotice(null)} className="p-1 hover:opacity-70">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Enquiries Table */}
        <div className="bg-white rounded-3xl border border-sand-200 shadow-soft-card overflow-hidden">
          {loading ? (
            <div className="py-20 text-center text-xs text-charcoal-400">
              Loading customer inquiries...
            </div>
          ) : filteredEnquiries.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <p className="text-sm font-bold text-charcoal-800">No customer enquiries found in this view.</p>
              <button
                onClick={() => { setFilterStatus('all'); setSearchTerm(''); }}
                className="btn-secondary text-xs py-2 px-4 rounded-full"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-sand-50/80 border-b border-sand-200 text-charcoal-400 uppercase tracking-wider text-[10px]">
                    <th className="py-4 px-6 font-bold">Customer Name</th>
                    <th className="py-4 px-4 font-bold">Phone Number</th>
                    <th className="py-4 px-4 font-bold">City / Location</th>
                    <th className="py-4 px-4 font-bold">Items Count</th>
                    <th className="py-4 px-4 font-bold">Status</th>
                    <th className="py-4 px-4 font-bold">Received</th>
                    <th className="py-4 px-6 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-200">
                  {filteredEnquiries.map((eq) => (
                    <tr key={eq.id} className="hover:bg-sand-50/40 transition-colors">
                      
                      {/* Name */}
                      <td className="py-4 px-6 font-bold text-charcoal-900">
                        {eq.customer_name}
                      </td>

                      {/* Phone */}
                      <td className="py-4 px-4 font-mono font-semibold text-charcoal-700">
                        {eq.phone}
                      </td>

                      {/* City */}
                      <td className="py-4 px-4 text-charcoal-600">
                        {eq.city || 'N/A'}
                      </td>

                      {/* Items count */}
                      <td className="py-4 px-4">
                        <span className="font-semibold text-charcoal-800">
                          {eq.items && eq.items.length > 0 ? `${eq.items.length} Design(s)` : 'General Consultation'}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4">
                        <select
                          value={eq.status}
                          onChange={(e) => handleStatusChange(eq.id, e.target.value)}
                          className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-sand-100 border border-sand-300 focus:outline-none"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="quote_sent">Quote Sent</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>

                      {/* Date */}
                      <td className="py-4 px-4 text-[11px] text-charcoal-400">
                        {eq.created_at ? new Date(eq.created_at).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }) : 'Recent'}
                      </td>

                      {/* Action buttons */}
                      <td className="py-4 px-6 text-right space-x-2">
                        <button
                          onClick={() => setActiveEnquiryModal(eq)}
                          className="btn-secondary py-1 px-3 text-xs rounded-full font-semibold"
                        >
                          Details
                        </button>

                        <button
                          onClick={() => handleWhatsAppReply(eq)}
                          className="btn-whatsapp py-1 px-3 text-xs font-bold rounded-full inline-flex items-center gap-1"
                          title="Open WhatsApp Chat"
                        >
                          <MessageSquare className="w-3.5 h-3.5 fill-current" />
                          <span>WhatsApp</span>
                        </button>

                        <button
                          onClick={() => handleDelete(eq.id)}
                          className="p-1.5 rounded-lg text-charcoal-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete Enquiry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>

      {/* Enquiry Details Modal */}
      {activeEnquiryModal && (
        <div className="fixed inset-0 z-50 bg-charcoal-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl space-y-6 animate-fadeIn max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-sand-200">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-gold-500/20 text-gold-700">
                  <MessageSquareText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-charcoal-900">
                    Enquiry Details #{activeEnquiryModal.id}
                  </h3>
                  <span className="text-xs text-charcoal-400">
                    Received: {activeEnquiryModal.created_at ? new Date(activeEnquiryModal.created_at).toLocaleString() : 'Recent'}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setActiveEnquiryModal(null)}
                className="p-2 rounded-full text-charcoal-400 hover:bg-sand-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Customer Information Grid */}
            <div className="bg-sand-50/80 p-4 sm:p-5 rounded-2xl border border-sand-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-charcoal-400 block text-[10px] uppercase tracking-wider font-bold">Customer Name</span>
                <strong className="text-charcoal-900 text-sm">{activeEnquiryModal.customer_name}</strong>
              </div>

              <div>
                <span className="text-charcoal-400 block text-[10px] uppercase tracking-wider font-bold">Phone Number</span>
                <a href={`tel:${activeEnquiryModal.phone}`} className="text-gold-700 font-mono font-bold text-sm hover:underline">
                  {activeEnquiryModal.phone}
                </a>
              </div>

              <div>
                <span className="text-charcoal-400 block text-[10px] uppercase tracking-wider font-bold">Email Address</span>
                <span className="text-charcoal-700">{activeEnquiryModal.email || 'Not provided'}</span>
              </div>

              <div>
                <span className="text-charcoal-400 block text-[10px] uppercase tracking-wider font-bold">City / Location</span>
                <span className="text-charcoal-700 font-semibold">{activeEnquiryModal.city || 'Not provided'}</span>
              </div>

              {activeEnquiryModal.address && (
                <div className="sm:col-span-2 pt-2 border-t border-sand-200">
                  <span className="text-charcoal-400 block text-[10px] uppercase tracking-wider font-bold">Delivery Address</span>
                  <span className="text-charcoal-700">{activeEnquiryModal.address}</span>
                </div>
              )}

              {activeEnquiryModal.message && (
                <div className="sm:col-span-2 pt-2 border-t border-sand-200">
                  <span className="text-charcoal-400 block text-[10px] uppercase tracking-wider font-bold">Customer Note / Dimensions</span>
                  <p className="text-charcoal-800 italic bg-white p-3 rounded-xl border border-sand-200 mt-1">
                    "{activeEnquiryModal.message}"
                  </p>
                </div>
              )}
            </div>

            {/* Requested Items Breakdown */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-charcoal-700">
                Selected Furniture Designs ({activeEnquiryModal.items?.length || 0})
              </h4>

              {activeEnquiryModal.items && activeEnquiryModal.items.length > 0 ? (
                <div className="space-y-2">
                  {activeEnquiryModal.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white border border-sand-200 flex items-center justify-between shadow-sm"
                    >
                      <div>
                        <strong className="text-xs text-charcoal-900 block font-bold">
                          {item.product_name}
                        </strong>
                        <div className="flex items-center gap-3 text-[11px] text-charcoal-500 mt-0.5">
                          <span>SKU: {item.sku || 'N/A'}</span>
                          {item.variant_info && <span>• Finish: {item.variant_info}</span>}
                        </div>
                      </div>

                      <span className="px-3 py-1 rounded-full bg-sand-100 text-charcoal-800 font-bold text-xs">
                        Qty: {item.quantity || 1}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-sand-50 text-xs text-charcoal-500 text-center">
                  General Consultation / Custom Design Enquiry (No specific catalog items selected)
                </div>
              )}
            </div>

            {/* Status Change & WhatsApp Action */}
            <div className="pt-4 border-t border-sand-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <span className="text-xs font-bold text-charcoal-700">Status:</span>
                <select
                  value={activeEnquiryModal.status}
                  onChange={(e) => handleStatusChange(activeEnquiryModal.id, e.target.value)}
                  className="px-3 py-1.5 rounded-full text-xs font-bold uppercase bg-sand-100 border border-sand-300"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="quote_sent">Quote Sent</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={() => setActiveEnquiryModal(null)}
                  className="btn-secondary py-2.5 px-5 text-xs rounded-full"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={() => handleWhatsAppReply(activeEnquiryModal)}
                  className="btn-whatsapp py-2.5 px-6 text-xs font-bold rounded-full flex items-center gap-2 shadow-md"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Reply on WhatsApp</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </AdminLayout>
  );
};

export default AdminEnquiries;
