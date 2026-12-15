import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import CardNav from './components/CardNav';
import Logo from './components/Logo';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import { CartProvider, useCart } from './context/CartContext';
import { INITIAL_PRODUCTS, INITIAL_GALLERY } from './data/catalog';
import { AiOutlineShoppingCart, AiOutlineUser, AiOutlineMenu } from 'react-icons/ai';

const ADMIN_SESSION_KEY = 'legitmacy_admin_auth';
const EXPECTED_ADMIN_EMAIL = (import.meta.env.VITE_ADMIN_EMAIL || '').trim().toLowerCase();
const EXPECTED_ADMIN_PASSCODE = import.meta.env.VITE_ADMIN_PASSCODE || '';

const AccountPage = () => {
  const { orders } = useCart();

  return (
    <div className="min-h-screen bg-[#0C1A2B] text-white pt-10 pb-20 px-4 max-w-5xl mx-auto">
      <div className="mb-8">
        <span className="text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold">
          Customer Account &amp; Orders
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold mt-1">Order History</h1>
        <p className="text-gray-400 text-sm mt-1">
          Orders placed in this browser session are recorded below.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl bg-[#0f1f35] border border-white/10 p-8 text-center space-y-4">
          <h2 className="text-xl font-bold">No Orders Yet</h2>
          <p className="text-gray-400 text-sm">
            Items you check out with MTN Mobile Money, Airtel Money, or WhatsApp will appear here.
          </p>
          <Link
            to="/products"
            className="inline-block px-5 py-2.5 rounded-full bg-[#B6FF3B] text-[#0C1A2B] font-semibold text-sm"
          >
            Shop Collection
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="rounded-2xl bg-[#0f1f35] border border-white/10 p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <span className="font-bold text-white">Order #{order.id}</span>
                  <span className="text-xs text-gray-400 ml-3">{order.paymentLabel}</span>
                </div>
                <span className="text-sm font-bold text-[#B6FF3B]">
                  UGX {Number(order.total || 0).toLocaleString()}
                </span>
              </div>
              <p className="text-xs text-gray-300">
                Deliver to {order.customerName} ({order.phone}) — {order.address}, {order.city}
              </p>
              <div className="text-xs text-amber-300/90">Status: {order.paymentStatus}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const AdminLogin = ({ onAuthenticated }) => {
  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const normalizedEmail = email.trim().toLowerCase();
    const isConfigured = Boolean(EXPECTED_ADMIN_EMAIL && EXPECTED_ADMIN_PASSCODE);

    if (!isConfigured) {
      setError('Admin login is not configured. Set VITE_ADMIN_EMAIL and VITE_ADMIN_PASSCODE in your environment.');
      return;
    }

    if (normalizedEmail === EXPECTED_ADMIN_EMAIL && passcode === EXPECTED_ADMIN_PASSCODE) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'authenticated');
      setPasscode('');
      onAuthenticated(true);
      return;
    }

    setError('Invalid administrator credentials.');
  };

  return (
    <div className="min-h-[75vh] bg-[#0C1A2B] text-white flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl bg-[#0f1f35] border border-white/10 p-8 shadow-xl">
        <div className="mb-6">
          <span className="text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold">
            Restricted Access
          </span>
          <h1 className="text-2xl font-bold mt-1">Admin Sign In</h1>
          <p className="text-gray-400 text-sm mt-1">
            Sign in with authorized credentials to manage Legitmacy Wear catalog items.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-sm font-medium text-gray-200 mb-1">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#B6FF3B]"
              placeholder="admin@legitmacywear.example"
            />
          </div>

          <div>
            <label htmlFor="admin-passcode" className="block text-sm font-medium text-gray-200 mb-1">
              Passcode
            </label>
            <input
              id="admin-passcode"
              type="password"
              autoComplete="current-password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              required
              className="w-full rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#B6FF3B]"
              placeholder="Enter admin passcode"
            />
          </div>

          {error && (
            <div role="alert" className="rounded-lg bg-red-500/15 border border-red-400/40 px-3.5 py-2.5 text-sm text-red-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-lg bg-[#B6FF3B] text-[#0C1A2B] font-semibold hover:opacity-90 transition"
          >
            Sign In to Admin
          </button>
        </form>
      </div>
    </div>
  );
};

const AdminDashboard = ({ products, setProducts, galleryItems, setGalleryItems, onSignOut }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showAddGalleryForm, setShowAddGalleryForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', price: '', category: '', description: '', image: '' });
  const [galleryFormData, setGalleryFormData] = useState({ title: '', image: '' });

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price) return;
    const nextProduct = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      price: Number(formData.price),
      category: formData.category.trim() || 'Apparel',
      sizes: ['S', 'M', 'L', 'XL'],
      description: formData.description.trim(),
      image: formData.image.trim() || '/images/1.webp',
      alt: formData.name.trim(),
    };
    setProducts((prev) => [...prev, nextProduct]);
    setFormData({ name: '', price: '', category: '', description: '', image: '' });
    setShowAddForm(false);
  };

  const handleAddGalleryItem = (e) => {
    e.preventDefault();
    if (!galleryFormData.image.trim()) return;
    const nextItem = {
      id: Date.now().toString(),
      title: galleryFormData.title.trim() || 'Lookbook Item',
      image: galleryFormData.image.trim(),
    };
    setGalleryItems((prev) => [...prev, nextItem]);
    setGalleryFormData({ title: '', image: '' });
    setShowAddGalleryForm(false);
  };

  return (
    <div className="min-h-screen bg-[#0C1A2B] text-white pt-10 px-4 max-w-7xl mx-auto pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">Manage catalog items and lookbook gallery entries.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="px-4 py-2 rounded-lg bg-[#B6FF3B] text-[#0C1A2B] font-semibold text-sm hover:opacity-90 transition"
          >
            {showAddForm ? 'Close Product Form' : 'Add Product'}
          </button>
          <button
            type="button"
            onClick={() => setShowAddGalleryForm((prev) => !prev)}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 font-medium text-sm transition"
          >
            {showAddGalleryForm ? 'Close Gallery Form' : 'Add Gallery Item'}
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="px-4 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-sm font-medium transition"
          >
            Sign Out
          </button>
        </div>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddProduct} className="mb-8 rounded-2xl bg-[#0f1f35] border border-white/10 p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Product name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2 text-white"
          />
          <input
            type="number"
            min="0"
            placeholder="Price in UGX"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
            className="rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2 text-white"
          />
          <input
            type="text"
            placeholder="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2 text-white"
          />
          <input
            type="text"
            placeholder="Image path or URL"
            value={formData.image}
            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            className="rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2 text-white"
          />
          <textarea
            placeholder="Short description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="md:col-span-2 rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2 text-white"
            rows={2}
          />
          <div className="md:col-span-2 flex justify-end">
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#B6FF3B] text-[#0C1A2B] font-semibold text-sm">
              Save Product
            </button>
          </div>
        </form>
      )}

      {showAddGalleryForm && (
        <form onSubmit={handleAddGalleryItem} className="mb-8 rounded-2xl bg-[#0f1f35] border border-white/10 p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Lookbook title"
            value={galleryFormData.title}
            onChange={(e) => setGalleryFormData({ ...galleryFormData, title: e.target.value })}
            className="rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2 text-white"
          />
          <input
            type="text"
            placeholder="Image path or URL"
            value={galleryFormData.image}
            onChange={(e) => setGalleryFormData({ ...galleryFormData, image: e.target.value })}
            required
            className="rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2 text-white"
          />
          <div className="md:col-span-2 flex justify-end">
            <button type="submit" className="px-5 py-2 rounded-lg bg-[#B6FF3B] text-[#0C1A2B] font-semibold text-sm">
              Save Gallery Item
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-[#0f1f35] border border-white/10 p-6">
          <h2 className="text-lg font-bold mb-3">Products ({products.length})</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            {products.map((item) => (
              <li key={item.id} className="flex items-center justify-between py-2 border-b border-white/5">
                <span>{item.name}</span>
                <span className="text-[#B6FF3B] font-semibold">UGX {Number(item.price || 0).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-[#0f1f35] border border-white/10 p-6">
          <h2 className="text-lg font-bold mb-3">Gallery Items ({galleryItems.length})</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            {galleryItems.map((item, idx) => (
              <li key={item.id || idx} className="flex items-center justify-between py-2 border-b border-white/5">
                <span>{item.title || `Gallery Item ${idx + 1}`}</span>
                <span className="text-gray-400 truncate max-w-[200px]">{item.image}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const ProtectedAdmin = ({ products, setProducts, galleryItems, setGalleryItems }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'authenticated';
    } catch {
      return false;
    }
  });

  const handleSignOut = () => {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AdminLogin onAuthenticated={setIsAuthenticated} />;
  }

  return (
    <AdminDashboard
      products={products}
      setProducts={setProducts}
      galleryItems={galleryItems}
      setGalleryItems={setGalleryItems}
      onSignOut={handleSignOut}
    />
  );
};

const StoreShell = ({ products, setProducts, galleryItems, setGalleryItems }) => {
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/products' },
    { label: 'About', to: '/#about' },
    { label: 'Contact', to: '/#contact' },
    { label: 'Checkout', to: '/checkout' },
  ];

  return (
    <div className="min-h-screen bg-[#0C1A2B] text-white flex flex-col">
      <header className="fixed top-0 inset-x-0 z-40 bg-[#0C1A2B]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2" aria-label="Legitmacy Wear Home">
            <Logo size="sm" />
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-gray-200 hover:text-[#B6FF3B] transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/cart')}
              aria-label={`Shopping Cart with ${itemCount} items`}
              className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-gray-100 hover:text-[#B6FF3B] transition text-sm font-semibold"
            >
              <AiOutlineShoppingCart className="w-5 h-5" />
              <span>{itemCount}</span>
            </button>
            <Link
              to="/account"
              aria-label="Account and Orders"
              className="p-2 rounded-lg hover:bg-white/10 text-gray-200 hover:text-[#B6FF3B] transition"
            >
              <AiOutlineUser className="w-5 h-5" />
            </Link>
            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10 text-gray-200"
            >
              <AiOutlineMenu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0C1A2B] px-4 py-3 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm text-gray-200 hover:text-[#B6FF3B]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <CardNav items={navItems} />
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 pt-16">
        <Routes>
          <Route path="/" element={<Home galleryItems={galleryItems} products={products} />} />
          <Route path="/products" element={<Products products={products} />} />
          <Route path="/products/:id" element={<ProductDetail products={products} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/account" element={<AccountPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedAdmin
                products={products}
                setProducts={setProducts}
                galleryItems={galleryItems}
                setGalleryItems={setGalleryItems}
              />
            }
          />
        </Routes>
      </main>

      <footer className="bg-[#070d17] text-gray-400 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <span className="text-sm">Legitmacy Wear — Style with Authenticity.</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <Link to="/" className="hover:text-[#B6FF3B] transition">Home</Link>
            <Link to="/products" className="hover:text-[#B6FF3B] transition">Shop</Link>
            <a href="/#about" className="hover:text-[#B6FF3B] transition">About</a>
            <a href="/#contact" className="hover:text-[#B6FF3B] transition">Contact</a>
            <Link to="/cart" className="hover:text-[#B6FF3B] transition">Cart ({itemCount})</Link>
            <Link to="/checkout" className="hover:text-[#B6FF3B] transition">Checkout</Link>
            <Link to="/account" className="hover:text-[#B6FF3B] transition">Orders</Link>
          </div>

          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Legitmacy Wear. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [galleryItems, setGalleryItems] = useState(INITIAL_GALLERY);

  return (
    <CartProvider>
      <Router>
        <StoreShell
          products={products}
          setProducts={setProducts}
          galleryItems={galleryItems}
          setGalleryItems={setGalleryItems}
        />
      </Router>
    </CartProvider>
  );
}

export default App;
