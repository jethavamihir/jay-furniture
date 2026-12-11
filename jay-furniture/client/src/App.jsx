/**
 * Jay Furniture — Main Application Root Component (with Gallery Route)
 */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { OrderSelectionProvider } from './context/OrderSelectionContext';

// Core Components
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import OrderSelectionDock from './components/OrderSelection/OrderSelectionDock';
import OrderDrawer from './components/OrderSelection/OrderDrawer';
import WhatsAppModal from './components/WhatsAppModal/WhatsAppModal';
import ToastContainer from './components/Toast/ToastContainer';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Category from './pages/Category';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

// 404 Page
const NotFoundPage = () => (
  <div className="pt-40 pb-28 text-center max-w-md mx-auto px-4 space-y-4">
    <span className="text-gold-600 font-serif text-6xl font-bold block">404</span>
    <h1 className="text-3xl font-serif font-bold text-charcoal-900">Page Not Found</h1>
    <p className="text-xs text-charcoal-500">
      The furniture page or collection you requested does not exist or has been relocated.
    </p>
    <div className="pt-4">
      <Link to="/" className="btn-primary text-xs rounded-md">
        Return to Home
      </Link>
    </div>
  </div>
);

export const App = () => {
  return (
    <OrderSelectionProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-ivory-50 text-charcoal-900 selection:bg-gold-500 selection:text-white">
          
          {/* Top Luxury Navbar */}
          <Navbar />

          {/* Main Page Route Views */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:slug" element={<ProductDetails />} />
              <Route path="/category/:slug" element={<Category />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          {/* Persistent Order Selection Dock */}
          <OrderSelectionDock />

          {/* Slide-out Order Drawer */}
          <OrderDrawer />

          {/* Customer Details & WhatsApp Launch Modal */}
          <WhatsAppModal />

          {/* Toast Notifications */}
          <ToastContainer />

          {/* Luxury Footer */}
          <Footer />

        </div>
      </Router>
    </OrderSelectionProvider>
  );
};

export default App;
