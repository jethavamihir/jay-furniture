/**
 * Jay Furniture — Admin Add / Edit Product Form
 */
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import AdminLayout from '../../components/Admin/AdminLayout';
import { 
  Save, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Image as ImageIcon, 
  Layers, 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  Loader2 
} from 'lucide-react';
import api from '../../services/api';

export const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEditing);
  const [notice, setNotice] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    category_slug: 'wardrobes',
    category_id: 1,
    sku: '',
    material: 'Grade-A Seasoned Teak & Marine Ply',
    finish: 'Matte PU Clear Coat',
    color: 'Natural Wood & Charcoal',
    dimensions: 'Custom Modular Sizing',
    stock_status: 'made_to_order',
    featured: false,
    short_description: '',
    description: '',
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80'
    ],
    specifications: [
      { specification_name: 'Primary Timber', specification_value: '100% Solid Seasoned Hardwood' },
      { specification_name: 'Hardware Fittings', specification_value: 'German Blumotion Soft-Close System' },
      { specification_name: 'Warranty', specification_value: '10 Years Structural Frame Warranty' }
    ]
  });

  useEffect(() => {
    const init = async () => {
      try {
        const cats = await api.getCategories();
        setCategories(cats || []);

        if (isEditing) {
          const prods = await api.getAdminProducts();
          const existing = prods.find(p => String(p.id) === String(id));
          if (existing) {
            setFormData({
              name: existing.name || '',
              category_slug: existing.category_slug || 'wardrobes',
              category_id: existing.category_id || 1,
              sku: existing.sku || '',
              material: existing.material || '',
              finish: existing.finish || '',
              color: existing.color || '',
              dimensions: existing.dimensions || '',
              stock_status: existing.stock_status || 'made_to_order',
              featured: Boolean(existing.featured),
              short_description: existing.short_description || '',
              description: existing.description || '',
              images: Array.isArray(existing.images) && existing.images.length > 0 
                ? existing.images.map(img => typeof img === 'string' ? img : img.image_url) 
                : [existing.primary_image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80'],
              specifications: existing.specifications && existing.specifications.length > 0 
                ? existing.specifications 
                : [
                    { specification_name: 'Primary Timber', specification_value: existing.material || 'Hardwood' },
                    { specification_name: 'Warranty', specification_value: '10 Years Frame Warranty' }
                  ]
            });
          }
        }
      } catch (err) {
        console.error('Error initializing form:', err);
      } finally {
        setInitialLoading(false);
      }
    };
    init();
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleCategoryChange = (e) => {
    const slug = e.target.value;
    const cat = categories.find(c => c.slug === slug);
    setFormData(prev => ({
      ...prev,
      category_slug: slug,
      category_id: cat?.id || 1
    }));
  };

  // Image helpers
  const handleImageChange = (index, value) => {
    const updated = [...formData.images];
    updated[index] = value;
    setFormData(prev => ({ ...prev, images: updated }));
  };

  const addImageField = () => {
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, '']
    }));
  };

  const removeImageField = (index) => {
    const updated = formData.images.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, images: updated.length > 0 ? updated : [''] }));
  };

  // Specification helpers
  const handleSpecChange = (index, field, value) => {
    const updated = [...formData.specifications];
    updated[index][field] = value;
    setFormData(prev => ({ ...prev, specifications: updated }));
  };

  const addSpecRow = () => {
    setFormData(prev => ({
      ...prev,
      specifications: [
        ...prev.specifications,
        { specification_name: '', specification_value: '' }
      ]
    }));
  };

  const removeSpecRow = (index) => {
    setFormData(prev => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNotice(null);

    if (!formData.name.trim()) {
      setNotice({ type: 'error', message: 'Product Name is required.' });
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await api.updateAdminProduct(id, formData);
        setNotice({ type: 'success', message: 'Product updated successfully!' });
      } else {
        await api.createAdminProduct(formData);
        setNotice({ type: 'success', message: 'Product created successfully!' });
      }

      setTimeout(() => {
        navigate('/admin/products');
      }, 900);
    } catch (err) {
      setNotice({ type: 'error', message: err.message || 'Failed to save product.' });
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <AdminLayout title="Loading Product...">
        <div className="py-20 text-center text-xs text-charcoal-400">
          Loading product configuration...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title={isEditing ? `Edit: ${formData.name || 'Product'}` : 'Create New Modular Product'}>
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Back Link & Header */}
        <div className="flex items-center justify-between">
          <Link
            to="/admin/products"
            className="text-xs text-charcoal-600 hover:text-charcoal-950 font-bold flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Products</span>
          </Link>

          <span className="text-xs text-gold-700 font-bold uppercase tracking-wider">
            {isEditing ? 'Editing Mode' : 'New Creation'}
          </span>
        </div>

        {/* Notice Alert */}
        {notice && (
          <div className={`p-4 rounded-2xl border text-xs flex items-center gap-2 ${
            notice.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            {notice.type === 'success' ? <CheckCircle className="w-4 h-4 flex-shrink-0" /> : <AlertCircle className="w-4 h-4 flex-shrink-0" />}
            <span>{notice.message}</span>
          </div>
        )}

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border border-sand-200 shadow-soft-card space-y-8">
          
          {/* Section 1: Basic Information */}
          <div className="space-y-4">
            <h3 className="font-bold text-base text-charcoal-900 border-b border-sand-200 pb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-gold-600" />
              <span>1. Basic Information</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Aspen 3-Door Smoked Glass Wardrobe"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  Furniture Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.category_slug}
                  onChange={handleCategoryChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 font-medium bg-white"
                >
                  {categories.map(c => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  SKU Code
                </label>
                <input
                  type="text"
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  placeholder="e.g. JF-WRD-009"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  Stock / Production Status
                </label>
                <select
                  name="stock_status"
                  value={formData.stock_status}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 font-medium bg-white"
                >
                  <option value="made_to_order">Made to Order</option>
                  <option value="custom_size">Custom Sizing</option>
                  <option value="in_stock">Showroom Ready (In Stock)</option>
                  <option value="low_stock">Low Stock</option>
                </select>
              </div>

              <div className="flex items-center pt-6">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-charcoal-800">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    className="w-4 h-4 rounded text-gold-500 focus:ring-gold-400 accent-gold-500"
                  />
                  <span>Feature on Homepage</span>
                </label>
              </div>

            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                Short Description (Summary)
              </label>
              <input
                type="text"
                name="short_description"
                value={formData.short_description}
                onChange={handleChange}
                placeholder="Floor-to-ceiling modular wardrobe with fluted tinted glass, motion sensor LED, and trouser racks."
                className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                Full Description & Craftsmanship Details
              </label>
              <textarea
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe timber curing, joinery, and internal organizers..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 font-medium"
              />
            </div>

          </div>

          {/* Section 2: Materials & Dimensions */}
          <div className="space-y-4">
            <h3 className="font-bold text-base text-charcoal-900 border-b border-sand-200 pb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold-600" />
              <span>2. Materials & Dimensions</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  Primary Material
                </label>
                <input
                  type="text"
                  name="material"
                  value={formData.material}
                  onChange={handleChange}
                  placeholder="e.g. Burma Teak & Fluted Glass"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  Finish / Polish
                </label>
                <input
                  type="text"
                  name="finish"
                  value={formData.finish}
                  onChange={handleChange}
                  placeholder="e.g. Hand-Rubbed Melamine"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700 mb-1">
                  Dimensions (L x W x H)
                </label>
                <input
                  type="text"
                  name="dimensions"
                  value={formData.dimensions}
                  onChange={handleChange}
                  placeholder="e.g. 240 cm W x 65 cm D x 240 cm H"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Multi-Angle Photo URLs */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-sand-200 pb-2">
              <h3 className="font-bold text-base text-charcoal-900 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-gold-600" />
                <span>3. Product Image URLs ({formData.images.length})</span>
              </h3>
              <button
                type="button"
                onClick={addImageField}
                className="text-xs text-gold-600 hover:text-gold-700 font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Image URL</span>
              </button>
            </div>

            <div className="space-y-3">
              {formData.images.map((imgUrl, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="text-xs font-mono text-charcoal-400 w-6">#{idx + 1}</span>
                  <input
                    type="url"
                    value={imgUrl}
                    onChange={(e) => handleImageChange(idx, e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="flex-1 px-3.5 py-2 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900"
                  />
                  {imgUrl && (
                    <img
                      src={imgUrl}
                      alt="Preview"
                      className="w-8 h-8 rounded-lg object-cover bg-sand-100 flex-shrink-0"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => removeImageField(idx)}
                    className="p-2 text-charcoal-400 hover:text-red-600"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Technical Specifications */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-sand-200 pb-2">
              <h3 className="font-bold text-base text-charcoal-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-gold-600" />
                <span>4. Technical Specifications ({formData.specifications.length})</span>
              </h3>
              <button
                type="button"
                onClick={addSpecRow}
                className="text-xs text-gold-600 hover:text-gold-700 font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Specification</span>
              </button>
            </div>

            <div className="space-y-3">
              {formData.specifications.map((spec, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-3 items-center">
                  <div className="col-span-5">
                    <input
                      type="text"
                      value={spec.specification_name}
                      onChange={(e) => handleSpecChange(idx, 'specification_name', e.target.value)}
                      placeholder="e.g. Door Mechanism"
                      className="w-full px-3 py-2 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900 font-semibold"
                    />
                  </div>
                  <div className="col-span-6">
                    <input
                      type="text"
                      value={spec.specification_value}
                      onChange={(e) => handleSpecChange(idx, 'specification_value', e.target.value)}
                      placeholder="e.g. Ultra-Silent Bottom Bearing Sliding"
                      className="w-full px-3 py-2 rounded-xl border border-sand-300 text-xs focus:outline-none focus:border-charcoal-900"
                    />
                  </div>
                  <div className="col-span-1 text-right">
                    <button
                      type="button"
                      onClick={() => removeSpecRow(idx)}
                      className="p-2 text-charcoal-400 hover:text-red-600"
                      title="Remove row"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-sand-200 flex items-center justify-end gap-3">
            <Link
              to="/admin/products"
              className="btn-secondary py-3 px-6 text-xs rounded-full"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary py-3 px-8 text-xs font-bold rounded-full flex items-center gap-2 shadow-md"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving Product...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>{isEditing ? 'Save Changes' : 'Publish Product to Catalog'}</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </AdminLayout>
  );
};

export default AdminProductForm;
