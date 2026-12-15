import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import RotatingText from '../components/RotatingText';
import ScrollFloat from '../components/ScrollFloat';
import CircularGallery from '../components/CircularGallery';
import BorderGlow from '../components/BorderGlow';
import GlareHover from '../components/GlareHover';
import GradientBlinds from '../components/GradientBlinds';
import { useCart } from '../context/CartContext';
import { INITIAL_PRODUCTS, BRAND_PILLARS, SUPPORT_CHANNELS } from '../data/catalog';

const Home = ({ galleryItems = [], products = INITIAL_PRODUCTS }) => {
  const { addToCart } = useCart();
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const heroSlides = [
    {
      src: '/images/1.webp',
      alt: 'Legitmacy Wear signature hoodie streetwear editorial look',
      tag: 'Drop 01 • Signature Fleece',
    },
    {
      src: '/images/2.webp',
      alt: 'Kampala street oversized tee everyday fashion showcase',
      tag: 'Kampala Street • Combed Cotton',
    },
    {
      src: '/images/3.webp',
      alt: 'Authenticity cargo track pants modern urban silhouette',
      tag: 'Utility Cargo • Built for Movement',
    },
    {
      src: '/images/4.webp',
      alt: 'Highland utility overshirt layered streetwear look',
      tag: 'Highland Edit • Structured Layers',
    },
  ];

  useEffect(() => {
    if (heroPaused) return undefined;
    const timer = window.setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [heroPaused, heroSlides.length]);

  const activeSlide = heroSlides[heroSlide] || heroSlides[0];
  const featuredItems = products.slice(0, 3);

  return (
    <div className="bg-[#0C1A2B] text-white overflow-x-clip">
      {/* Hero Section */}
      <section className="relative min-h-[86vh] flex items-center py-16 px-4 max-w-7xl mx-auto">
        <GradientBlinds />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B6FF3B]/15 border border-[#B6FF3B]/40 text-[#B6FF3B] text-xs font-semibold uppercase tracking-wider">
              Legitmacy Wear &bull; Authentic Streetwear
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
              Style With{' '}
              <span className="text-[#B6FF3B]">
                <RotatingText
                  texts={['Authenticity', 'Presence', 'Precision', 'Confidence']}
                  rotationInterval={2600}
                />
              </span>
            </h1>

            <p className="text-gray-300 text-base sm:text-lg max-w-xl leading-relaxed">
              Structured hoodies, heavyweight tees, and utility silhouettes crafted for everyday life across Uganda, with direct UGX checkout via MTN Mobile Money, Airtel Money, or WhatsApp.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/products"
                className="px-7 py-3.5 rounded-full bg-[#B6FF3B] text-[#0C1A2B] font-bold text-sm sm:text-base hover:opacity-90 transition"
              >
                Shop Collection
              </Link>
              <Link
                to="/checkout"
                className="px-6 py-3.5 rounded-full border border-white/20 hover:border-[#B6FF3B] text-white font-semibold text-sm sm:text-base transition"
              >
                Quick Checkout
              </Link>
            </div>
          </div>

          <div
            className="lg:col-span-6"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
          >
            <BorderGlow className="rounded-3xl bg-[#0f1f35] border border-white/15 p-3 shadow-2xl">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] sm:aspect-square bg-black/30">
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070d17] via-[#070d17]/70 to-transparent p-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold">
                      {activeSlide.tag}
                    </span>
                    <p className="text-sm text-gray-200 mt-0.5">{activeSlide.alt}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {heroSlides.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        aria-label={`Show hero slide ${idx + 1}`}
                        onClick={() => setHeroSlide(idx)}
                        className={`h-2.5 rounded-full transition-all ${
                          idx === heroSlide ? 'w-7 bg-[#B6FF3B]' : 'w-2.5 bg-white/35 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </BorderGlow>
          </div>
        </div>
      </section>

      {/* Featured Drops */}
      <section className="py-16 px-4 max-w-7xl mx-auto border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold">
              Curated Rotation
            </span>
            <ScrollFloat className="text-3xl sm:text-4xl font-bold mt-1">
              Featured Pieces
            </ScrollFloat>
          </div>
          <Link
            to="/products"
            className="text-sm font-semibold text-[#B6FF3B] hover:underline"
          >
            View All Products &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredItems.map((item) => (
            <GlareHover
              key={item.id}
              className="rounded-2xl bg-[#0f1f35] border border-white/10 p-4 flex flex-col justify-between"
            >
              <div>
                <Link
                  to={`/products/${item.id}`}
                  className="block rounded-xl overflow-hidden mb-4 bg-black/20"
                >
                  <img
                    src={item.image}
                    alt={item.alt || item.name}
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                <span className="text-xs uppercase tracking-wider text-[#B6FF3B] font-semibold">
                  {item.category}
                </span>
                <Link to={`/products/${item.id}`}>
                  <h2 className="text-xl font-bold mt-1 hover:text-[#B6FF3B] transition">
                    {item.name}
                  </h2>
                </Link>
                <p className="text-gray-400 text-sm mt-1.5">{item.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <span className="text-base font-bold text-[#B6FF3B]">
                  UGX {Number(item.price || 0).toLocaleString()}
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    to={`/products/${item.id}`}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold"
                  >
                    Inspect
                  </Link>
                  <button
                    type="button"
                    onClick={() => addToCart(item, 'M', 1)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#B6FF3B] text-[#0C1A2B] text-xs font-bold hover:opacity-90"
                  >
                    Add (M)
                  </button>
                </div>
              </div>
            </GlareHover>
          ))}
        </div>
      </section>

      {/* About & Authenticity Standard */}
      <section id="about" className="py-16 px-4 max-w-7xl mx-auto border-t border-white/10">
        <div className="max-w-3xl mb-10">
          <span className="text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold">
            About Legitmacy Wear
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-1">
            Built for Everyday Authenticity
          </h2>
          <p className="text-gray-300 text-sm sm:text-base mt-3 leading-relaxed">
            Legitmacy Wear focuses on clean, dependable garments designed to hold their structure across daily commutes, campus routines, and evening outings—without inflated pricing or unclear terms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BRAND_PILLARS.map((pillar) => (
            <div
              key={pillar.step}
              className="rounded-2xl bg-[#0f1f35] border border-white/10 p-6 space-y-3"
            >
              <span className="inline-block text-xs font-bold tracking-widest text-[#B6FF3B]">
                PILLAR {pillar.step}
              </span>
              <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lookbook Gallery */}
      {galleryItems.length > 0 && (
        <section className="py-16 px-4 max-w-7xl mx-auto border-t border-white/10">
          <div className="mb-8">
            <span className="text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold">
              Visual Archive
            </span>
            <h2 className="text-3xl font-bold mt-1">Lookbook Showcase</h2>
          </div>
          <CircularGallery items={galleryItems} />
        </section>
      )}

      {/* Contact & Dispatch Info */}
      <section id="contact" className="py-16 px-4 max-w-7xl mx-auto border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold">
              Support &amp; Orders
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-1">Contact &amp; Delivery Desk</h2>
          </div>
          <Link
            to="/checkout"
            className="text-sm font-semibold text-[#B6FF3B] hover:underline"
          >
            Proceed to Checkout &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUPPORT_CHANNELS.map((channel) => (
            <div
              key={channel.id}
              className="rounded-2xl bg-[#0f1f35] border border-white/10 p-6 space-y-2.5"
            >
              <h3 className="text-lg font-bold text-white">{channel.title}</h3>
              <p className="text-sm font-semibold text-[#B6FF3B]">{channel.value}</p>
              <p className="text-xs text-gray-400">{channel.hours}</p>
              <p className="text-sm text-gray-300 pt-1 leading-relaxed">{channel.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
