import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const WHATSAPP_NUMBER_PLACEHOLDER = '256700000000';
const DELIVERY_FEE_UGX = 10000;

const PAYMENT_OPTIONS = [
  {
    id: 'mtn_momo',
    label: 'MTN Mobile Money',
    badge: 'MTN MoMo',
    summary: 'Prompt approval on your MTN Uganda mobile money line.',
  },
  {
    id: 'airtel_money',
    label: 'Airtel Money',
    badge: 'Airtel Money',
    summary: 'Confirm payment directly on your Airtel Uganda wallet.',
  },
  {
    id: 'whatsapp',
    label: 'Order via WhatsApp',
    badge: 'WhatsApp Order',
    summary: 'Opens WhatsApp with a prefilled order summary for fast dispatch.',
  },
];

const Checkout = () => {
  const navigate = useNavigate();
  const { items, subtotal, clearCart, recordOrder } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Kampala');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('mtn_momo');
  const [errors, setErrors] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const deliveryFee = items.length > 0 ? DELIVERY_FEE_UGX : 0;
  const totalUgx = subtotal + deliveryFee;

  const validateForm = () => {
    const nextErrors = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }

    const cleanPhone = phone.replace(/[\s()-]/g, '');
    const ugPhoneRegex = /^(?:\+?256|0)[37]\d{8}$/;
    if (!ugPhoneRegex.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid Uganda mobile number (e.g., 0770000000 or +256770000000).';
    }

    if (!city.trim()) {
      nextErrors.city = 'Please enter a delivery city or town.';
    }

    if (!address.trim() || address.trim().length < 4) {
      nextErrors.address = 'Please provide a specific drop-off location or landmark.';
    }

    return nextErrors;
  };

  const buildWhatsAppMessage = (order) => {
    const lines = [
      `Hello Legitmacy Wear, I would like to place Order #${order.id}:`,
      ...order.items.map(
        (item) =>
          `- ${item.quantity}x ${item.name} (Size: ${item.size}) — UGX ${(
            Number(item.price) * Number(item.quantity)
          ).toLocaleString()}`
      ),
      `Subtotal: UGX ${order.subtotal.toLocaleString()}`,
      `Delivery (${order.city}): UGX ${order.deliveryFee.toLocaleString()}`,
      `Total: UGX ${order.total.toLocaleString()}`,
      `Customer: ${order.customerName} (${order.phone})`,
      `Address: ${order.address}`,
      `Payment Option: ${order.paymentLabel}`,
    ];
    if (order.notes) {
      lines.push(`Notes: ${order.notes}`);
    }
    return lines.join('\n');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    const validationErrors = validateForm();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const selectedOption = PAYMENT_OPTIONS.find((opt) => opt.id === paymentMethod) || PAYMENT_OPTIONS[0];

    // PLACEHOLDER PAYMENT DISPATCH:
    // Replace initiateMtnMoMoPayment / initiateAirtelMoneyPayment with live gateway integration when ready.
    const placeholderPaymentStatus =
      paymentMethod === 'whatsapp'
        ? 'PENDING_WHATSAPP_CONFIRMATION [PLACEHOLDER]'
        : `INITIATED_${selectedOption.id.toUpperCase()}_PLACEHOLDER`;

    const orderRecord = recordOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
      notes: notes.trim(),
      paymentMethod: selectedOption.id,
      paymentLabel: selectedOption.label,
      paymentStatus: placeholderPaymentStatus,
      items: items.map((entry) => ({ ...entry })),
      subtotal,
      deliveryFee,
      total: totalUgx,
    });

    if (paymentMethod === 'whatsapp') {
      const encodedText = encodeURIComponent(buildWhatsAppMessage(orderRecord));
      const waHref = `https://wa.me/${WHATSAPP_NUMBER_PLACEHOLDER}?text=${encodedText}`;
      setWhatsappUrl(waHref);
    } else {
      setWhatsappUrl('');
    }

    setSubmittedOrder(orderRecord);
    clearCart();
  };

  if (submittedOrder) {
    return (
      <div className="min-h-screen bg-[#0C1A2B] text-white pt-12 pb-20 px-4 max-w-3xl mx-auto">
        <div className="rounded-2xl bg-[#0f1f35] border border-[#B6FF3B]/40 p-6 sm:p-8 space-y-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold">
              Order Recorded
            </span>
            <h1 className="text-3xl font-bold mt-1">Thank you, {submittedOrder.customerName}</h1>
            <p className="text-gray-300 text-sm mt-2">
              Reference <strong className="text-white">#{submittedOrder.id}</strong> &bull; Method:{' '}
              <strong className="text-white">{submittedOrder.paymentLabel}</strong>
            </p>
            <p className="text-xs text-amber-300/90 mt-2">
              Placeholder Notice: Mobile money gateway triggers are currently simulated placeholders ({submittedOrder.paymentStatus}).
            </p>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-2 text-sm">
            {submittedOrder.items.map((item, idx) => (
              <div key={`${item.id}-${item.size}-${idx}`} className="flex justify-between text-gray-200">
                <span>
                  {item.quantity} &times; {item.name} ({item.size})
                </span>
                <span>UGX {(Number(item.price) * Number(item.quantity)).toLocaleString()}</span>
              </div>
            ))}
            <div className="flex justify-between text-gray-400 pt-2 border-t border-white/10">
              <span>Delivery ({submittedOrder.city} — {submittedOrder.address})</span>
              <span>UGX {submittedOrder.deliveryFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-[#B6FF3B] pt-2 border-t border-white/10">
              <span>Total</span>
              <span>UGX {submittedOrder.total.toLocaleString()}</span>
            </div>
          </div>

          {whatsappUrl && (
            <div className="rounded-xl bg-[#0C1A2B] border border-white/15 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm text-gray-200">
                Your prefilled WhatsApp order message is ready to send.
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[#B6FF3B] text-[#0C1A2B] font-bold text-sm text-center hover:opacity-90 transition"
              >
                Open WhatsApp Message
              </a>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <Link
              to="/products"
              className="px-5 py-2.5 rounded-full bg-[#B6FF3B] text-[#0C1A2B] font-semibold text-sm hover:opacity-90 transition"
            >
              Continue Shopping
            </Link>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-5 py-2.5 rounded-full border border-white/20 text-sm font-medium hover:bg-white/10 transition"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#0C1A2B] text-white flex flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-2">Your Cart Is Empty</h1>
        <p className="text-gray-400 mb-6">Add authentic pieces to your cart before proceeding to checkout.</p>
        <Link
          to="/products"
          className="px-6 py-3 rounded-full bg-[#B6FF3B] text-[#0C1A2B] font-bold hover:opacity-90 transition"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0C1A2B] text-white pt-10 pb-20 px-4 max-w-6xl mx-auto">
      <div className="mb-8">
        <span className="text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold">
          Legitmacy Wear Checkout
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold mt-1">Delivery &amp; Payment</h1>
      </div>

      <form onSubmit={handlePlaceOrder} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <section className="rounded-2xl bg-[#0f1f35] border border-white/10 p-6 space-y-4">
            <h2 className="text-xl font-bold">Delivery Details</h2>

            <div>
              <label htmlFor="checkout-name" className="block text-sm font-medium text-gray-200 mb-1">
                Full Name *
              </label>
              <input
                id="checkout-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Semakula Brian"
                className="w-full rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#B6FF3B]"
              />
              {errors.customerName && (
                <p role="alert" className="text-xs text-red-300 mt-1">{errors.customerName}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="checkout-phone" className="block text-sm font-medium text-gray-200 mb-1">
                  Mobile Number *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0770 000 000"
                  className="w-full rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#B6FF3B]"
                />
                {errors.phone && (
                  <p role="alert" className="text-xs text-red-300 mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-city" className="block text-sm font-medium text-gray-200 mb-1">
                  City / Town *
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Kampala / Kabale / Mbarara"
                  className="w-full rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#B6FF3B]"
                />
                {errors.city && (
                  <p role="alert" className="text-xs text-red-300 mt-1">{errors.city}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="checkout-address" className="block text-sm font-medium text-gray-200 mb-1">
                Street / Landmark / Drop-Off Address *
              </label>
              <input
                id="checkout-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Nakawa / Acacia Ave / Kabale Town"
                className="w-full rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#B6FF3B]"
              />
              {errors.address && (
                <p role="alert" className="text-xs text-red-300 mt-1">{errors.address}</p>
              )}
            </div>

            <div>
              <label htmlFor="checkout-notes" className="block text-sm font-medium text-gray-200 mb-1">
                Delivery Notes (Optional)
              </label>
              <textarea
                id="checkout-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Preferred delivery window or rider instructions"
                className="w-full rounded-lg bg-[#0C1A2B] border border-white/15 px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#B6FF3B]"
              />
            </div>
          </section>

          <section className="rounded-2xl bg-[#0f1f35] border border-white/10 p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Payment Method</h2>
              <span className="text-xs text-amber-300">Gateway calls are clearly marked placeholders</span>
            </div>

            <div className="space-y-3 pt-1" role="radiogroup" aria-label="Payment method">
              {PAYMENT_OPTIONS.map((option) => {
                const selected = paymentMethod === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setPaymentMethod(option.id)}
                    className={`w-full text-left rounded-xl p-4 border transition flex items-start justify-between gap-4 ${
                      selected
                        ? 'bg-[#B6FF3B]/10 border-[#B6FF3B]'
                        : 'bg-[#0C1A2B] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-white">{option.label}</div>
                      <p className="text-xs text-gray-400 mt-1">{option.summary}</p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        selected ? 'bg-[#B6FF3B] text-[#0C1A2B]' : 'bg-white/10 text-gray-300'
                      }`}
                    >
                      {option.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl bg-[#0f1f35] border border-white/10 p-6 space-y-5 sticky top-24">
            <h2 className="text-xl font-bold">Order Summary</h2>

            <ul className="divide-y divide-white/10 text-sm">
              {items.map((item) => (
                <li key={`${item.id}-${item.size}`} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-white">{item.name}</div>
                    <div className="text-xs text-gray-400">
                      Size: {item.size} &times; {item.quantity}
                    </div>
                  </div>
                  <span className="font-semibold text-gray-200">
                    UGX {(Number(item.price) * Number(item.quantity)).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-2 border-t border-white/10 pt-4 text-sm">
              <div className="flex justify-between text-gray-300">
                <span>Subtotal</span>
                <span>UGX {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Delivery Fee</span>
                <span>UGX {deliveryFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-[#B6FF3B] pt-2 border-t border-white/10">
                <span>Total</span>
                <span>UGX {totalUgx.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-full bg-[#B6FF3B] text-[#0C1A2B] font-bold hover:opacity-90 transition"
            >
              {paymentMethod === 'whatsapp'
                ? 'Generate WhatsApp Order'
                : `Confirm Order — UGX ${totalUgx.toLocaleString()}`}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
};

export default Checkout;
