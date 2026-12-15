import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const AVAILABLE_SIZES = ['S', 'M', 'L', 'XL'];

const ProductDetail = ({ products }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((item) => String(item.id) === String(id));
  const sizes = product?.sizes && product.sizes.length > 0 ? product.sizes : AVAILABLE_SIZES;

  const [selectedSize, setSelectedSize] = useState(sizes[1] || sizes[0] || 'M');
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  useEffect(() => {
    if (product) {
      const nextSizes = product.sizes && product.sizes.length > 0 ? product.sizes : AVAILABLE_SIZES;
      setSelectedSize(nextSizes.includes('M') ? 'M' : nextSizes[0]);
      setQuantity(1);
      setAddedNotice(false);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[70vh] bg-[#0C1A2B] text-white flex flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-2">Product Not Found</h1>
        <p className="text-gray-400 mb-6">
          The item you requested is unavailable or has been removed from the catalog.
        </p>
        <Link
          to="/products"
          className="px-5 py-2.5 rounded-full bg-[#B6FF3B] text-[#0C1A2B] font-semibold hover:opacity-90 transition"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(product, selectedSize, quantity);
    setAddedNotice(true);
  };

  return (
    <div className="min-h-screen bg-[#0C1A2B] text-white pt-10 pb-20 px-4 max-w-6xl mx-auto">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="text-sm text-gray-300 hover:text-[#B6FF3B] transition"
        >
          &larr; Back
        </button>
        <Link to="/products" className="text-sm text-gray-400 hover:text-white transition">
          All Products
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div className="rounded-2xl overflow-hidden bg-[#0f1f35] border border-white/10">
          <img
            src={product.image}
            alt={product.alt || product.name}
            className="w-full h-[420px] sm:h-[480px] object-cover"
          />
        </div>

        <div className="rounded-2xl bg-[#0f1f35] border border-white/10 p-6 sm:p-8 space-y-6">
          <div>
            <span className="inline-block text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold">
              {product.category || 'Apparel'}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold mt-2">{product.name}</h1>
            <p className="text-2xl font-bold text-[#B6FF3B] mt-3">
              UGX {Number(product.price || 0).toLocaleString()}
            </p>
          </div>

          <p className="text-gray-300 leading-relaxed">
            {product.description || 'Authentic Legitmacy Wear piece crafted for daily durability and clean style.'}
          </p>

          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-medium text-gray-200">Select Size</span>
              <span className="text-gray-400">Selected: {selectedSize}</span>
            </div>
            <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Product size">
              {sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setSelectedSize(size);
                      setAddedNotice(false);
                    }}
                    className={`min-w-[48px] px-4 py-2 rounded-lg text-sm font-semibold border transition ${
                      active
                        ? 'bg-[#B6FF3B] text-[#0C1A2B] border-[#B6FF3B]'
                        : 'bg-[#0C1A2B] text-gray-200 border-white/15 hover:border-[#B6FF3B]/60'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="detail-qty" className="block text-sm font-medium text-gray-200 mb-2">
              Quantity
            </label>
            <div className="inline-flex items-center rounded-lg border border-white/15 bg-[#0C1A2B]">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3.5 py-2 text-gray-200 hover:text-[#B6FF3B]"
              >
                -
              </button>
              <input
                id="detail-qty"
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                className="w-14 text-center bg-transparent text-white font-semibold focus:outline-none"
              />
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3.5 py-2 text-gray-200 hover:text-[#B6FF3B]"
              >
                +
              </button>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 py-3 px-6 rounded-full bg-[#B6FF3B] text-[#0C1A2B] font-bold hover:opacity-90 transition"
            >
              Add to Cart
            </button>
            <Link
              to="/checkout"
              className="py-3 px-6 rounded-full border border-white/20 text-center font-semibold hover:bg-white/10 transition"
            >
              Go to Checkout
            </Link>
          </div>

          {addedNotice && (
            <div
              role="status"
              className="rounded-xl bg-[#B6FF3B]/15 border border-[#B6FF3B]/40 px-4 py-3 text-sm text-[#B6FF3B] flex items-center justify-between gap-3"
            >
              <span>
                Added {quantity} &times; {product.name} ({selectedSize}) to cart.
              </span>
              <Link to="/cart" className="underline font-semibold whitespace-nowrap">
                View Cart
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
