/**
 * Jay Furniture — Main Application Root Component (Storefront + Admin Portal)
 */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { OrderSelectionProvider } from './context/OrderSelectionContext';
import { AdminAuthProvider } from './context/AdminAuthContext';

// Storefront Core Components
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import OrderSelectionDock from './components/OrderSelection/OrderSelectionDock';
import OrderDrawer from './components/OrderSelection/OrderDrawer';
import WhatsAppModal from './components/WhatsAppModal/WhatsAppModal';
import ToastContainer from './components/Toast/ToastContainer';

// Storefront Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Category from './pages/Category';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

// Admin Portal Components & Pages
import AdminProtectedRoute from './components/Admin/AdminProtectedRoute';
import AdminLogin from './pages/Admin/AdminLogin';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminProducts from './pages/Admin/AdminProducts';
import AdminProductForm from './pages/Admin/AdminProductForm';
import AdminEnquiries from './pages/Admin/AdminEnquiries';

// 404 Page
const NotFoundPage = () => (
  <div className="pt-40 pb-28 text-center max-w-md mx-auto px-4 space-y-4">
    <span className="text-gold-600 font-serif text-6xl font-bold block">404</span>
    <h1 className="text-3xl font-serif font-bold text-charcoal-900">Page Not Found</h1>
    <p className="text-xs text-charcoal-500">
      The furniture page or collection you requested does not exist or has been relocated.
    </p>
    <div className="pt-4">
      <Link to="/" className="btn-primary text-xs rounded-full">
        Return to Home
      </Link>
    </div>
  </div>
);

// App Layout Shell handling Storefront vs Admin UI
const AppShell = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-ivory-50 text-charcoal-900 selection:bg-gold-500 selection:text-white">
      
      {/* Show Customer Storefront Navbar only on non-admin routes */}
      {!isAdminRoute && <Navbar />}

      {/* Page Routes */}
      <main className="flex-grow">
        <Routes>
          {/* Public Storefront Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetails />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />

          {/* Admin Portal Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route 
            path="/admin" 
            element={
              <AdminProtectedRoute>
                <AdminDashboard />
              </AdminProtectedRoute>
            } 
          />
          <Route 
            path="/admin/products" 
            element={
              <AdminProtectedRoute>
                <AdminProducts />
              </AdminProtectedRoute>
            } 
          />
          <Route 
            path="/admin/products/new" 
            element={
              <AdminProtectedRoute>
                <AdminProductForm />
              </AdminProtectedRoute>
            } 
          />
          <Route 
            path="/admin/products/edit/:id" 
            element={
              <AdminProtectedRoute>
                <AdminProductForm />
              </AdminProtectedRoute>
            } 
          />
          <Route 
            path="/admin/enquiries" 
            element={
              <AdminProtectedRoute>
                <AdminEnquiries />
              </AdminProtectedRoute>
            } 
          />

          {/* Fallback 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Customer Storefront Overlays & Footer (Only on non-admin pages) */}
      {!isAdminRoute && (
        <>
          <OrderSelectionDock />
          <OrderDrawer />
          <WhatsAppModal />
          <Footer />
        </>
      )}

      {/* Global Toast Container */}
      <ToastContainer />

    </div>
  );
};

export const App = () => {
  return (
    <AdminAuthProvider>
      <OrderSelectionProvider>
        <Router>
          <AppShell />
        </Router>
      </OrderSelectionProvider>
    </AdminAuthProvider>
  );
};

export default App;
