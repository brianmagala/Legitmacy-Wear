import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartDrawerView = () => {
  const navigate = useNavigate();
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#0C1A2B] text-white flex flex-col items-center justify-center px-4 py-16 text-center">
        <span className="text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold mb-2">
          Shopping Cart
        </span>
        <h1 className="text-3xl font-bold mb-2">Your Cart Is Currently Empty</h1>
        <p className="text-gray-400 max-w-md mb-6 text-sm sm:text-base">
          Explore the Legitmacy Wear collection and add items to calculate your UGX total and check out.
        </p>
        <Link
          to="/products"
          className="px-6 py-3 rounded-full bg-[#B6FF3B] text-[#0C1A2B] font-bold hover:opacity-90 transition"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0C1A2B] text-white pt-10 pb-20 px-4 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold">
            Shopping Cart
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold mt-1">Your Bag</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={clearCart}
            className="px-4 py-2 rounded-lg border border-white/15 hover:bg-white/10 text-sm text-gray-300 transition"
          >
            Clear Cart
          </button>
          <Link
            to="/products"
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-sm font-medium transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-4">
          {items.map((item) => {
            const lineTotal = (Number(item.price) || 0) * (Number(item.quantity) || 0);
            return (
              <div
                key={`${item.id}-${item.size}`}
                className="rounded-2xl bg-[#0f1f35] border border-white/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover bg-black/20 shrink-0"
                    />
                  )}
                  <div>
                    <Link
                      to={`/products/${item.id}`}
                      className="text-lg font-bold hover:text-[#B6FF3B] transition"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-gray-400 mt-1">
                      Size: <span className="text-gray-200 font-semibold">{item.size}</span> &bull; Unit Price:{' '}
                      <span className="text-gray-200">UGX {Number(item.price || 0).toLocaleString()}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="inline-flex items-center rounded-lg border border-white/15 bg-[#0C1A2B]">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                      className="px-3 py-1.5 text-sm text-gray-200 hover:text-[#B6FF3B]"
                    >
                      -
                    </button>
                    <span className="px-3 py-1.5 text-sm font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                      className="px-3 py-1.5 text-sm text-gray-200 hover:text-[#B6FF3B]"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right min-w-[110px]">
                    <div className="font-bold text-[#B6FF3B]">
                      UGX {lineTotal.toLocaleString()}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="text-xs text-gray-400 hover:text-red-300 mt-1 transition"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-2xl bg-[#0f1f35] border border-white/10 p-6 space-y-5 sticky top-24">
            <h2 className="text-xl font-bold">Order Summary</h2>
            <div className="space-y-2.5 text-sm border-t border-white/10 pt-4">
              <div className="flex justify-between text-gray-300">
                <span>Subtotal</span>
                <span>UGX {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-[#B6FF3B] pt-3 border-t border-white/10">
                <span>Estimated Total</span>
                <span>UGX {subtotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="w-full py-3.5 px-6 rounded-full bg-[#B6FF3B] text-[#0C1A2B] font-bold hover:opacity-90 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CartDrawerView;
