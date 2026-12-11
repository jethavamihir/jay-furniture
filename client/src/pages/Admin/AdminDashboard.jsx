/**
 * Jay Furniture — Admin Overview Dashboard
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/Admin/AdminLayout';
import { 
  Armchair, 
  MessageSquareText, 
  Layers, 
  TrendingUp, 
  PlusCircle, 
  ArrowRight, 
  Clock, 
  CheckCircle, 
  MessageSquare,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import api from '../../services/api';
import { openWhatsApp } from '../../utils/whatsapp';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        setLoading(true);
        const data = await api.getAdminStats();
        setStats(data);
      } catch (err) {
        console.error('Error loading admin stats:', err);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 uppercase">New</span>;
      case 'contacted':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 uppercase">Contacted</span>;
      case 'quote_sent':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800 uppercase">Quote Sent</span>;
      case 'completed':
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-green-800 uppercase">Completed</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sand-200 text-charcoal-700 uppercase">{status}</span>;
    }
  };

  const handleWhatsAppReply = (enquiry) => {
    const name = enquiry.customer_name || 'Customer';
    let text = `Hello ${name},\n\nThank you for choosing *Jay Furniture*! We received your enquiry regarding:\n`;
    if (enquiry.items && enquiry.items.length > 0) {
      enquiry.items.forEach((it, i) => {
        text += `${i + 1}. *${it.product_name}* (Qty: ${it.quantity})\n`;
      });
    } else {
      text += `• Custom bespoke furniture consultation.\n`;
    }
    text += `\nI am sharing our catalogue, wood swatches, and custom pricing for your space.\n\nBest regards,\nJay Furniture Team`;
    
    openWhatsApp(text, enquiry.phone);
  };

  return (
    <AdminLayout title="Overview Dashboard">
      <div className="space-y-8">
        
        {/* Welcome Banner */}
        <div className="bg-charcoal-900 text-white rounded-3xl p-6 sm:p-8 shadow-floating border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-[11px] font-bold uppercase tracking-wider border border-gold-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Showroom Operations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Welcome back, Store Administrator
            </h2>
            <p className="text-xs text-ivory-300 font-light max-w-xl">
              Track customer inquiries, update modular furniture inventory, and send instant room quotations over WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 z-10">
            <Link
              to="/admin/products/new"
              className="btn-pill-gold text-xs py-2.5 px-5 flex items-center gap-2 shadow-md"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add New Product</span>
            </Link>

            <Link
              to="/admin/enquiries"
              className="btn-pill-outline text-white border-white/30 hover:bg-white/10 text-xs py-2.5 px-5"
            >
              <span>View Enquiries</span>
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          {/* Card 1: Total Products */}
          <div className="bg-white p-6 rounded-3xl border border-sand-200 shadow-soft-card space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-widest font-bold text-charcoal-400">
                Catalog Size
              </span>
              <div className="w-10 h-10 rounded-2xl bg-sand-100 text-charcoal-900 flex items-center justify-center">
                <Armchair className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-charcoal-950">
              {loading ? '...' : stats?.totalProducts || 0}
            </div>
            <div className="flex items-center justify-between text-xs pt-1 border-t border-sand-200">
              <span className="text-charcoal-500">Active Designs</span>
              <Link to="/admin/products" className="text-gold-600 font-bold hover:underline">
                Manage →
              </Link>
            </div>
          </div>

          {/* Card 2: New Inquiries */}
          <div className="bg-white p-6 rounded-3xl border border-sand-200 shadow-soft-card space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-widest font-bold text-amber-700">
                New Inquiries
              </span>
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <MessageSquareText className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-charcoal-950">
              {loading ? '...' : stats?.newEnquiries || 0}
            </div>
            <div className="flex items-center justify-between text-xs pt-1 border-t border-sand-200">
              <span className="text-charcoal-500">Needs Response</span>
              <Link to="/admin/enquiries" className="text-amber-700 font-bold hover:underline">
                View →
              </Link>
            </div>
          </div>

          {/* Card 3: In Progress Inquiries */}
          <div className="bg-white p-6 rounded-3xl border border-sand-200 shadow-soft-card space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-widest font-bold text-blue-700">
                In Discussion
              </span>
              <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-charcoal-950">
              {loading ? '...' : stats?.contactedEnquiries || 0}
            </div>
            <div className="flex items-center justify-between text-xs pt-1 border-t border-sand-200">
              <span className="text-charcoal-500">Quotes & Floorplans</span>
              <span className="text-blue-700 font-bold">Active</span>
            </div>
          </div>

          {/* Card 4: Categories */}
          <div className="bg-white p-6 rounded-3xl border border-sand-200 shadow-soft-card space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-widest font-bold text-charcoal-400">
                Categories
              </span>
              <div className="w-10 h-10 rounded-2xl bg-sand-100 text-charcoal-900 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold text-charcoal-950">
              {loading ? '...' : stats?.totalCategories || 10}
            </div>
            <div className="flex items-center justify-between text-xs pt-1 border-t border-sand-200">
              <span className="text-charcoal-500">Modular Lines</span>
              <Link to="/admin/products" className="text-gold-600 font-bold hover:underline">
                Catalog →
              </Link>
            </div>
          </div>

        </div>

        {/* Recent Inquiries List */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft-card space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-sand-200">
            <div>
              <h3 className="font-bold text-lg text-charcoal-900">
                Recent Customer Enquiries & WhatsApp Orders
              </h3>
              <p className="text-xs text-charcoal-500">
                Latest customer submissions from the website and multi-product selection dock.
              </p>
            </div>

            <Link
              to="/admin/enquiries"
              className="btn-pill-dark text-xs py-2 px-4 flex items-center gap-1"
            >
              <span>View All Enquiries</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="py-12 text-center text-xs text-charcoal-400">
              Loading recent enquiries...
            </div>
          ) : !stats?.recentEnquiries || stats.recentEnquiries.length === 0 ? (
            <div className="py-12 text-center text-xs text-charcoal-500">
              No enquiries registered yet. Customer enquiries will show up here in real time.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-sand-200 text-charcoal-400 uppercase tracking-wider text-[10px]">
                    <th className="pb-3 font-bold">Customer Name</th>
                    <th className="pb-3 font-bold">Phone Number</th>
                    <th className="pb-3 font-bold">City</th>
                    <th className="pb-3 font-bold">Designs Requested</th>
                    <th className="pb-3 font-bold">Status</th>
                    <th className="pb-3 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-200">
                  {stats.recentEnquiries.map((enquiry) => (
                    <tr key={enquiry.id} className="hover:bg-sand-50/50 transition-colors">
                      <td className="py-3.5 font-bold text-charcoal-900">
                        {enquiry.customer_name}
                      </td>
                      <td className="py-3.5 font-mono text-charcoal-600">
                        {enquiry.phone}
                      </td>
                      <td className="py-3.5 text-charcoal-600">
                        {enquiry.city || 'N/A'}
                      </td>
                      <td className="py-3.5 text-charcoal-700 font-medium">
                        {enquiry.items && enquiry.items.length > 0 
                          ? `${enquiry.items.length} Design(s)`
                          : 'General Consultation'}
                      </td>
                      <td className="py-3.5">
                        {getStatusBadge(enquiry.status)}
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          onClick={() => handleWhatsAppReply(enquiry)}
                          className="btn-whatsapp py-1.5 px-3 text-[11px] font-bold inline-flex items-center gap-1.5"
                          title="Open WhatsApp Chat"
                        >
                          <MessageSquare className="w-3.5 h-3.5 fill-current" />
                          <span>Reply</span>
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
    </AdminLayout>
  );
};

export default AdminDashboard;
