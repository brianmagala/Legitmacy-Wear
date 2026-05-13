import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import CardNav from './components/CardNav';
import Logo from './components/Logo';
import BorderGlow from './components/BorderGlow';
import Home from './pages/Home';
import { AiOutlineShoppingCart, AiOutlineUser, AiOutlineMenu } from 'react-icons/ai';

// Enhanced page components
const Products = ({ products }) => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-brand-dark text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 uppercase tracking-tighter">Our Collection</h1>
        <p className="text-gray-400 text-lg mb-12">Discover our latest fashion pieces</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <BorderGlow
              key={product.id}
              backgroundColor="#112338"
              borderRadius={20}
              glowRadius={30}
              edgeSensitivity={25}
              glowIntensity={0.8}
              glowColor="280 100 50"
              colors={['#B6FF3B', '#FEC700', '#B6FF3B']}
              fillOpacity={0.3}
            >
              <div className="p-6">
                <div className="h-72 rounded-[20px] mb-4 overflow-hidden bg-gray-800">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="font-light tracking-widest text-lg mb-2 uppercase">{product.name}</h3>
                <p className="text-brand-lime font-bold">UGX {product.price.toLocaleString()}</p>
                <button 
                  onClick={() => navigate('/cart')}
                  className="mt-4 w-full bg-brand-lime text-brand-dark py-2 uppercase tracking-widest font-bold hover:bg-white transition-colors cursor-pointer rounded-lg"
                >
                  Add to Cart
                </button>
              </div>
            </BorderGlow>
          ))}
        </div>
      </div>
    </div>
  );
};

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems] = useState([
    { id: 1, name: 'Street Style Tee', price: 190000, qty: 1 },
    { id: 2, name: 'Premium Jacket', price: 575000, qty: 1 }
  ]);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-brand-dark text-white pt-20">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 uppercase tracking-tighter">Shopping Cart</h1>
        {cartItems.length > 0 ? (
          <>
            <div className="space-y-4 mb-8">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between items-center bg-[#112338] border border-white/5 p-6">
                  <div>
                    <h3 className="font-light tracking-widest uppercase">{item.name}</h3>
                    <p className="text-gray-400">Qty: {item.qty}</p>
                  </div>
                  <span className="text-brand-lime font-bold text-lg">UGX {item.price.toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="bg-[#112338] border border-brand-lime/30 p-6 mb-8">
              <div className="flex justify-between mb-4">
                <span className="text-lg">Total:</span>
                <span className="text-brand-lime font-bold text-2xl">UGX {total.toLocaleString()}</span>
              </div>
              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-brand-lime text-brand-dark py-3 uppercase tracking-widest font-bold hover:bg-white transition-colors"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        ) : (
          <p className="text-gray-400">Your cart is empty</p>
        )}
      </div>
    </div>
  );
};

const Checkout = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', name: '', address: '' });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert('Order placed successfully!');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white pt-20">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 uppercase tracking-tighter">Checkout</h1>
        <form onSubmit={handleSubmit} className="space-y-6 bg-[#112338] border border-white/5 p-8">
          <div>
            <label className="block text-sm uppercase tracking-widest mb-2">Email</label>
            <input
              type="email"
              name="email"
              required
              onChange={handleChange}
              className="w-full bg-transparent border border-white/20 px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-brand-lime transition-colors"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="block text-sm uppercase tracking-widest mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              required
              onChange={handleChange}
              className="w-full bg-transparent border border-white/20 px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-brand-lime transition-colors"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm uppercase tracking-widest mb-2">Address</label>
            <textarea
              name="address"
              required
              onChange={handleChange}
              className="w-full bg-transparent border border-white/20 px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-brand-lime transition-colors h-24"
              placeholder="Your address"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-brand-lime text-brand-dark py-3 uppercase tracking-widest font-bold hover:bg-white transition-colors"
          >
            Complete Order
          </button>
        </form>
      </div>
    </div>
  );
};

const Profile = () => (
  <div className="min-h-screen bg-brand-dark text-white pt-20">
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 uppercase tracking-tighter">My Account</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-[#112338] border border-white/5 p-8">
          <h2 className="text-xl font-light tracking-widest uppercase mb-6">Profile</h2>
          <div className="space-y-4 text-gray-400">
            <p><strong className="text-white">Name:</strong> John Doe</p>
            <p><strong className="text-white">Email:</strong> john@example.com</p>
            <p><strong className="text-white">Member Since:</strong> 2024</p>
          </div>
        </div>
        <div className="bg-[#112338] border border-white/5 p-8">
          <h2 className="text-xl font-light tracking-widest uppercase mb-6">Recent Orders</h2>
          <div className="space-y-4 text-gray-400">
            <p>No orders yet</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Admin = ({ products, setProducts, galleryItems, setGalleryItems }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showAddGalleryForm, setShowAddGalleryForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', price: '', category: '', image: null });
  const [galleryFormData, setGalleryFormData] = useState({ text: '', image: null });
  const [previewUrl, setPreviewUrl] = useState(null);
  const [galleryPreviewUrl, setGalleryPreviewUrl] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGalleryImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setGalleryFormData({ ...galleryFormData, image: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setGalleryPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGalleryInputChange = (e) => {
    setGalleryFormData({ ...galleryFormData, [e.target.name]: e.target.value });
  };

  const handleGallerySubmit = (e) => {
    e.preventDefault();
    if (galleryFormData.text && galleryFormData.image) {
      const newItem = {
        id: galleryItems.length + 1,
        text: galleryFormData.text,
        image: galleryPreviewUrl
      };
      setGalleryItems([newItem, ...galleryItems]);
      alert(`Gallery item "${galleryFormData.text}" added successfully!`);
      setGalleryFormData({ text: '', image: null });
      setGalleryPreviewUrl(null);
      setShowAddGalleryForm(false);
    } else {
      alert('Please provide both text and an image');
    }
  };

  const handleGalleryItemRemove = (id) => {
    if (window.confirm("Are you sure you want to remove this image?")) {
      setGalleryItems(galleryItems.filter(item => item.id !== id));
    }
  };

  const handleGalleryItemUpdateImage = (id, file) => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setGalleryItems(galleryItems.map(item => 
          item.id === id ? { ...item, image: reader.result } : item
        ));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGalleryItemUpdateText = (id, newText) => {
    setGalleryItems(galleryItems.map(item => 
      item.id === id ? { ...item, text: newText } : item
    ));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.price && formData.image) {
      const newProduct = {
        id: products.length + 1,
        name: formData.name,
        price: Number(formData.price),
        category: formData.category,
        image: previewUrl
      };
      setProducts([newProduct, ...products]);
      alert(`Product "${formData.name}" added successfully!`);
      setFormData({ name: '', price: '', category: '', image: null });
      setPreviewUrl(null);
      setShowAddForm(false);
    } else {
      alert('Please fill in all fields including an image');
    }
  };

  const handleProductRemove = (id) => {
    if (window.confirm("Are you sure you want to remove this product?")) {
      setProducts(products.filter(product => product.id !== id));
    }
  };

  const [activeAdminTab, setActiveAdminTab] = useState('products');

  return (
    <div className="min-h-screen bg-brand-dark text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 uppercase tracking-tighter">Admin Dashboard</h1>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { label: 'Total Sales', value: 'UGX 12,450,000', icon: '📊' },
            { label: 'Total Orders', value: '145', icon: '📦' },
            { label: 'Active Products', value: '87', icon: '👕' }
          ].map((stat, i) => (
            <div key={i} className="bg-[#112338] border border-brand-lime/30 p-6 text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <p className="text-gray-400 text-sm uppercase tracking-widest">{stat.label}</p>
              <p className="text-brand-lime font-bold text-2xl mt-2">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-4 mb-12 border-b border-white/10 pb-4">
          <button 
            onClick={() => setActiveAdminTab('products')}
            className={`px-8 py-3 uppercase tracking-widest font-bold transition-colors ${activeAdminTab === 'products' ? 'bg-brand-lime text-brand-dark' : 'bg-transparent border border-white/20 text-white hover:border-brand-lime'}`}
          >
            Manage Products
          </button>
          <button 
            onClick={() => setActiveAdminTab('gallery')}
            className={`px-8 py-3 uppercase tracking-widest font-bold transition-colors ${activeAdminTab === 'gallery' ? 'bg-brand-lime text-brand-dark' : 'bg-transparent border border-white/20 text-white hover:border-brand-lime'}`}
          >
            Manage Gallery
          </button>
        </div>

        {activeAdminTab === 'products' && (
          <div>
            {!showAddForm ? (
              <button 
                onClick={() => setShowAddForm(true)}
                className="bg-brand-lime text-brand-dark px-8 py-3 uppercase tracking-widest font-bold hover:bg-white transition-colors mb-8"
              >
                Add New Product
              </button>
            ) : (
          <div className="bg-[#112338] border border-brand-lime/30 p-8 max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl uppercase tracking-widest font-bold">Add New Product</h2>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm uppercase tracking-widest mb-2">Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border border-white/20 px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-brand-lime transition-colors"
                  placeholder="e.g., Premium Hoodie"
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-widest mb-2">Price (UGX)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border border-white/20 px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-brand-lime transition-colors"
                  placeholder="e.g. 190000"
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-widest mb-2">Category</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border border-white/20 px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-brand-lime transition-colors"
                  placeholder="e.g., Hoodies"
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-widest mb-2">Product Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full text-gray-400 focus:outline-none"
                />
                {previewUrl && (
                  <div className="mt-4">
                    <p className="text-sm text-gray-400 mb-2">Preview:</p>
                    <img src={previewUrl} alt="Preview" className="w-full max-w-xs h-auto border border-brand-lime/30" />
                  </div>
                )}
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-brand-lime text-brand-dark py-3 uppercase tracking-widest font-bold hover:bg-white transition-colors"
                >
                  Add Product
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 bg-transparent border border-white/20 text-white py-3 uppercase tracking-widest font-bold hover:border-white transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="mt-16">
          <h2 className="text-2xl uppercase tracking-widest font-bold mb-8">Manage Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map(product => (
              <div key={product.id} className="group bg-[#112338] border border-white/5 p-4 rounded-lg overflow-hidden cursor-pointer hover:border-brand-lime/30 transition-colors">
                <div className="overflow-hidden mb-4 rounded h-48">
                   <div className="w-full h-full bg-gray-800 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500" style={{ backgroundImage: `url(${product.image})` }}></div>
                </div>
                <h3 className="font-light tracking-widest text-lg mb-1 uppercase">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-2 uppercase">{product.category}</p>
                <div className="flex justify-between items-center">
                  <p className="text-brand-lime font-bold">UGX {product.price.toLocaleString()}</p>
                  <button 
                    onClick={() => handleProductRemove(product.id)}
                    className="text-red-400 hover:text-red-300 text-sm font-bold uppercase tracking-widest transition-colors opacity-0 group-hover:opacity-100"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
        )}

        {activeAdminTab === 'gallery' && (
        <div className="mt-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl uppercase tracking-widest font-bold">Manage Gallery Images</h2>
            {!showAddGalleryForm && (
              <button 
                onClick={() => setShowAddGalleryForm(true)}
                className="bg-brand-lime text-brand-dark px-6 py-2 uppercase tracking-widest font-bold hover:bg-white transition-colors"
              >
                Add Image
              </button>
            )}
          </div>

          {showAddGalleryForm && (
            <div className="bg-[#112338] border border-brand-lime/30 p-8 max-w-2xl mb-12">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl uppercase tracking-widest font-bold">Add Gallery Image</h3>
                <button onClick={() => setShowAddGalleryForm(false)} className="text-gray-400 hover:text-white text-2xl">✕</button>
              </div>
              <form onSubmit={handleGallerySubmit} className="space-y-6">
                <div>
                  <label className="block text-sm uppercase tracking-widest mb-2">Display Text</label>
                  <input
                    type="text"
                    name="text"
                    value={galleryFormData.text}
                    onChange={handleGalleryInputChange}
                    className="w-full bg-transparent border border-white/20 px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-brand-lime transition-colors"
                    placeholder="e.g., Street Vibes"
                  />
                </div>
                <div>
                  <label className="block text-sm uppercase tracking-widest mb-2">Gallery Image</label>
                  <input type="file" accept="image/*" onChange={handleGalleryImageChange} className="w-full text-gray-400 focus:outline-none" />
                  {galleryPreviewUrl && (
                    <div className="mt-4">
                      <p className="text-sm text-gray-400 mb-2">Preview:</p>
                      <img src={galleryPreviewUrl} alt="Gallery Preview" className="w-full max-w-xs h-auto border border-brand-lime/30" />
                    </div>
                  )}
                </div>
                <div className="flex gap-4 pt-4">
                  <button type="submit" className="flex-1 bg-brand-lime text-brand-dark py-3 uppercase tracking-widest font-bold hover:bg-white transition-colors">
                    Add to Gallery
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {galleryItems.map(item => (
              <div key={item.id} className="group bg-[#112338] border border-white/5 p-3 rounded-lg overflow-hidden transition-colors hover:border-brand-lime/30 relative">
                <div className="overflow-hidden mb-3 rounded h-32 relative">
                  <div className="w-full h-full bg-gray-800 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500" style={{ backgroundImage: `url(${item.image})` }}></div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <label className="cursor-pointer bg-brand-lime text-brand-dark px-3 py-1 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors">
                      Change Img
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => handleGalleryItemUpdateImage(item.id, e.target.files[0])}
                      />
                    </label>
                  </div>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <input 
                    type="text" 
                    value={item.text}
                    onChange={(e) => handleGalleryItemUpdateText(item.id, e.target.value)}
                    className="font-light tracking-widest text-sm uppercase bg-transparent border-b border-transparent hover:border-white/20 focus:border-brand-lime focus:outline-none w-full"
                  />
                  <button 
                    onClick={() => handleGalleryItemRemove(item.id)}
                    className="text-red-400 hover:text-red-300 text-xs font-bold uppercase tracking-widest transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0"
                    title="Remove Image"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}

      </div>
    </div>
  );
};

function App() {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(2);
  const [products, setProducts] = useState([
    { id: 1, name: 'Street Style Tee', price: 190000, category: 'Tees', image: '/images/12.jfif' },
    { id: 2, name: 'Premium Jacket', price: 575000, category: 'Jackets', image: '/images/13.jfif' },
    { id: 3, name: 'Dark Mode Hoodie', price: 345000, category: 'Hoodies', image: '/images/14.jfif' },
    { id: 4, name: 'Classic Joggers', price: 270000, category: 'Pants', image: '/images/15.jfif' },
    { id: 5, name: 'Urban Beanie', price: 120000, category: 'Accessories', image: '/images/16.jfif' },
    { id: 6, name: 'Dark Overcoat', price: 650000, category: 'Jackets', image: '/images/17.jfif' },
    { id: 7, name: 'Signature Cap', price: 185000, category: 'Accessories', image: '/images/18.jfif' },
    { id: 8, name: 'Noir Sneakers', price: 420000, category: 'Shoes', image: '/images/19.jfif' }
  ]);
  const [galleryItems, setGalleryItems] = useState([
    { id: 1, image: '/images/10.jfif', text: 'Street' },
    { id: 2, image: '/images/11.jfif', text: 'Night' },
    { id: 3, image: '/images/12.jfif', text: 'Shadow' },
    { id: 4, image: '/images/13.jfif', text: 'Urban' },
    { id: 5, image: '/images/14.jfif', text: 'Edgy' },
    { id: 6, image: '/images/15.jfif', text: 'Pulse' },
    { id: 7, image: '/images/16.jfif', text: 'Vibe' },
    { id: 8, image: '/images/17.jfif', text: 'Echo' },
    { id: 9, image: '/images/18.jfif', text: 'Noir' },
    { id: 10, image: '/images/19.jfif', text: 'Grit' },
  ]);

  const navItems = [
    {
      label: 'Shop',
      bgColor: '#B6FF3B',
      textColor: '#0C1A2B',
      links: [
        { label: 'New Arrivals', href: '/products?sort=new', ariaLabel: 'Shop new arrivals' },
        { label: 'All Products', href: '/products', ariaLabel: 'View all products' }
      ]
    },
    {
      label: 'Collections',
      bgColor: '#0C1A2B',
      textColor: '#B6FF3B',
      links: [
        { label: 'Featured', href: '/products?featured=true', ariaLabel: 'Featured items' },
        { label: 'Sale', href: '/products?sale=true', ariaLabel: 'Sale items' }
      ]
    },
    {
      label: 'Contact',
      bgColor: '#B6FF3B',
      textColor: '#0C1A2B',
      links: [
        { label: 'Email Us', href: 'mailto:info@legitmacy.com', ariaLabel: 'Email support' },
        { label: 'FAQ', href: '#faq', ariaLabel: 'Frequently asked questions' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-brand-dark text-white overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[99] bg-[#070d17] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center hover:opacity-80 transition-opacity">
            <Logo size="sm" />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/products"
              className="uppercase tracking-widest text-sm font-light hover:text-brand-lime transition-colors"
            >
              Shop
            </Link>
            <a
              href="#contact"
              className="uppercase tracking-widest text-sm font-light hover:text-brand-lime transition-colors"
            >
              Contact
            </a>
            <Link
              to="/profile"
              className="uppercase tracking-widest text-sm font-light hover:text-brand-lime transition-colors flex items-center gap-2"
            >
              <AiOutlineUser size={18} /> Account
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/cart')}
              className="relative p-2 hover:text-brand-lime transition-colors"
              title="Shopping Cart"
            >
              <AiOutlineShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-lime text-brand-dark text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Home galleryItems={galleryItems} />} />
          <Route path="/products" element={<Products products={products} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<Admin products={products} setProducts={setProducts} galleryItems={galleryItems} setGalleryItems={setGalleryItems} />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-[#070d17] text-gray-500 py-12 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white uppercase tracking-widest text-sm font-bold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/products" className="hover:text-brand-lime transition-colors">All Products</Link></li>
                <li><Link to="/products?sale=true" className="hover:text-brand-lime transition-colors">Sale</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white uppercase tracking-widest text-sm font-bold mb-4">Account</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/profile" className="hover:text-brand-lime transition-colors">My Account</Link></li>
                <li><Link to="/cart" className="hover:text-brand-lime transition-colors">Cart</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white uppercase tracking-widest text-sm font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#contact" className="hover:text-brand-lime transition-colors">Contact</a></li>
                <li><a href="#faq" className="hover:text-brand-lime transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white uppercase tracking-widest text-sm font-bold mb-4">Admin</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/admin" className="hover:text-brand-lime transition-colors">Dashboard</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 text-center">
            <p className="uppercase tracking-widest text-xs">&copy; 2026 Legitmacy Wear. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
