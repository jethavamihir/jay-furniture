/**
 * Jay Furniture — Admin Products Management Table
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/Admin/AdminLayout';
import { 
  PlusCircle, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  SlidersHorizontal, 
  AlertCircle, 
  CheckCircle, 
  Sparkles,
  Layers,
  X
} from 'lucide-react';
import api from '../../services/api';

export const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [deleteModalProduct, setDeleteModalProduct] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionNotice, setActionNotice] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [prods, cats] = await Promise.all([
        api.getAdminProducts(),
        api.getCategories()
      ]);
      setProducts(prods || []);
      setCategories(cats || []);
    } catch (err) {
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteModalProduct) return;
    setIsDeleting(true);
    try {
      await api.deleteAdminProduct(deleteModalProduct.id);
      setProducts(prev => prev.filter(p => p.id !== deleteModalProduct.id));
      setActionNotice({ type: 'success', message: `Product "${deleteModalProduct.name}" was successfully deleted.` });
      setDeleteModalProduct(null);
    } catch (err) {
      setActionNotice({ type: 'error', message: err.message || 'Failed to delete product.' });
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = !searchTerm || 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.material && p.material.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = !selectedCategory || 
      p.category_slug === selectedCategory || 
      String(p.category_id) === String(selectedCategory);

    return matchesSearch && matchesCategory;
  });

  return (
    <AdminLayout title="Products Catalog Manager">
      <div className="space-y-6">
        
        {/* Top Actions & Filters Bar */}
        <div className="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft-card space-y-4">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-charcoal-900">
                All Furniture Products ({filteredProducts.length})
              </h2>
              <p className="text-xs text-charcoal-500">
                Create new modular furniture models, update wood specifications, or adjust stock status.
              </p>
            </div>

            <Link
              to="/admin/products/new"
              className="btn-pill-dark text-xs py-2.5 px-5 flex items-center gap-2 shadow-md"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add New Product</span>
            </Link>
          </div>

          {/* Search & Category Select Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-sand-200">
            <div className="sm:col-span-8 relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by product name, SKU (e.g. JF-WRD-001), or material..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 bg-sand-50/50"
              />
              <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-3" />
            </div>

            <div className="sm:col-span-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 bg-white font-medium"
              >
                <option value="">All Categories ({categories.length})</option>
                {categories.map(c => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

        </div>

        {/* Action Notice Alert */}
        {actionNotice && (
          <div className={`p-4 rounded-2xl border text-xs flex items-center justify-between gap-3 ${
            actionNotice.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            <div className="flex items-center gap-2">
              {actionNotice.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              <span>{actionNotice.message}</span>
            </div>
            <button onClick={() => setActionNotice(null)} className="p-1 hover:opacity-70">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Products Table */}
        <div className="bg-white rounded-3xl border border-sand-200 shadow-soft-card overflow-hidden">
          {loading ? (
            <div className="py-20 text-center text-xs text-charcoal-400">
              Loading catalog products...
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <p className="text-sm font-bold text-charcoal-800">No products matched your search.</p>
              <button
                onClick={() => { setSearchTerm(''); setSelectedCategory(''); }}
                className="btn-secondary text-xs py-2 px-4 rounded-full"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-sand-50/80 border-b border-sand-200 text-charcoal-400 uppercase tracking-wider text-[10px]">
                    <th className="py-4 px-6 font-bold">Product</th>
                    <th className="py-4 px-4 font-bold">SKU</th>
                    <th className="py-4 px-4 font-bold">Category</th>
                    <th className="py-4 px-4 font-bold">Primary Material</th>
                    <th className="py-4 px-4 font-bold">Status</th>
                    <th className="py-4 px-6 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-200">
                  {filteredProducts.map((p) => {
                    const imgUrl = p.images?.[0]?.image_url || p.primary_image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80';

                    return (
                      <tr key={p.id} className="hover:bg-sand-50/40 transition-colors">
                        
                        {/* Product Title & Thumbnail */}
                        <td className="py-3.5 px-6">
                          <div className="flex items-center gap-3">
                            <img
                              src={imgUrl}
                              alt={p.name}
                              className="w-12 h-12 rounded-xl object-cover bg-sand-100 flex-shrink-0"
                            />
                            <div className="min-w-0">
                              <span className="font-bold text-sm text-charcoal-900 block truncate max-w-xs">
                                {p.name}
                              </span>
                              <span className="text-[11px] text-charcoal-400 block truncate">
                                {p.dimensions || 'Custom Sizing'}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* SKU */}
                        <td className="py-3.5 px-4 font-mono text-[11px] text-charcoal-600">
                          {p.sku}
                        </td>

                        {/* Category */}
                        <td className="py-3.5 px-4 text-charcoal-700 font-semibold">
                          {p.category_name || p.category_slug}
                        </td>

                        {/* Material */}
                        <td className="py-3.5 px-4 text-charcoal-600 truncate max-w-[150px]">
                          {p.material}
                        </td>

                        {/* Stock Status Badge */}
                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            p.stock_status === 'in_stock' 
                              ? 'bg-green-100 text-green-800' 
                              : p.stock_status === 'custom_size'
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-sand-200 text-charcoal-800'
                          }`}>
                            {p.stock_status?.replace(/_/g, ' ') || 'Made to Order'}
                          </span>
                        </td>

                        {/* Action buttons */}
                        <td className="py-3.5 px-6 text-right space-x-1.5">
                          <Link
                            to={`/products/${p.slug}`}
                            target="_blank"
                            className="p-2 rounded-lg bg-sand-100 hover:bg-charcoal-900 hover:text-white text-charcoal-700 inline-flex transition-colors"
                            title="View on Live Storefront"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Link>

                          <Link
                            to={`/admin/products/edit/${p.id}`}
                            className="p-2 rounded-lg bg-sand-100 hover:bg-gold-500 hover:text-charcoal-950 text-charcoal-700 inline-flex transition-colors"
                            title="Edit Product Details"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </Link>

                          <button
                            onClick={() => setDeleteModalProduct(p)}
                            className="p-2 rounded-lg bg-red-50 hover:bg-red-600 hover:text-white text-red-600 inline-flex transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalProduct && (
        <div className="fixed inset-0 z-50 bg-charcoal-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4 animate-fadeIn">
            <div className="flex items-center gap-3 text-red-600">
              <div className="p-3 rounded-2xl bg-red-100">
                <Trash2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-charcoal-900">Delete Product?</h3>
                <p className="text-xs text-charcoal-500">This action cannot be undone.</p>
              </div>
            </div>

            <p className="text-xs text-charcoal-600 leading-relaxed bg-sand-50 p-3 rounded-xl border border-sand-200">
              Are you sure you want to delete <strong>"{deleteModalProduct.name}"</strong> (SKU: {deleteModalProduct.sku})?
            </p>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteModalProduct(null)}
                className="btn-secondary py-2.5 px-5 text-xs rounded-full"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="py-2.5 px-6 rounded-full bg-red-600 text-white text-xs font-bold hover:bg-red-700 shadow-md transition-all"
              >
                {isDeleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

    </AdminLayout>
  );
};

export default AdminProducts;
