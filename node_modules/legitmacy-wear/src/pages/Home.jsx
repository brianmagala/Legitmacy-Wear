import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GradientBlinds from '../components/GradientBlinds';
import ScrollFloat from '../components/ScrollFloat';
import RotatingText from '../components/RotatingText';
import GlareHover from '../components/GlareHover';
import Logo from '../components/Logo';
import CircularGallery from '../components/CircularGallery';

export default function Home({ galleryItems }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const featuredProducts = [
    { id: 1, name: 'Street Style Tee', image: '/images/2.jfif', price: 'UGX 190,000' },
    { id: 2, name: 'Authentic Hoodie', image: '/images/3.jfif', price: 'UGX 345,000' },
    { id: 3, name: 'Premium Jacket', image: '/images/4.jfif', price: 'UGX 575,000' },
    { id: 4, name: 'Classic Joggers', image: '/images/5.jfif', price: 'UGX 270,000' }
  ];

  const brands = ['/images/6.jfif', '/images/7.jfif', '/images/8.jfif', '/images/9.jfif'];

  const handleSubscribe = e => {
    e.preventDefault();
    if (email) {
      alert(`Subscribed with ${email}`);
      setEmail('');
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section with GradientBlinds */}
      <section className="relative h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden">
        <GradientBlinds
          colors={['#0C1A2B', '#132840', '#0a1524']}
          speed={1.5}
          blindWidth={80}
          className="absolute inset-0"
          interactive={true}
        >
          <div className="absolute inset-0 bg-black/40" />
        </GradientBlinds>

        <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4">
          <div className="mb-8">
            <Logo size="lg" imageOnly={true} />
          </div>
          <ScrollFloat
            containerClassName="mb-4"
            textClassName="text-white drop-shadow-lg uppercase tracking-widest text-lg md:text-2xl font-light"
            scrollStart="center bottom"
            scrollEnd="bottom center"
            animationDuration={1.2}
          >
            legitmacy wear
          </ScrollFloat>

          <div className="mb-6 uppercase">
            <RotatingText
              texts={['Dark Fashion', 'Elevated Style', 'Urban Edge']}
              interval={4000}
              duration={0.8}
              fontSize="text-5xl md:text-8xl"
              fontWeight="font-bold"
              textColor="text-brand-lime"
              effect="slideUp"
            />
          </div>

          <p className="text-gray-300 text-lg md:text-2xl max-w-3xl mb-12 drop-shadow-md font-light tracking-wide">
            Embrace the night. Premium apparel designed for the bold and the fearless.
          </p>

          <div className="flex gap-6 flex-wrap justify-center">
            <button
              onClick={() => navigate('/products')}
              className="px-10 py-4 bg-brand-lime text-brand-dark uppercase tracking-widest font-bold rounded-none hover:bg-white transition-colors duration-300 cursor-pointer"
            >
              Shop Collection
            </button>
            <button
              onClick={() => document.getElementById('lookbook')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-4 border border-brand-lime text-brand-lime uppercase tracking-widest font-bold rounded-none hover:bg-brand-lime hover:text-brand-dark transition-colors duration-300 cursor-pointer"
            >
              View Lookbook
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 md:py-32 px-4 max-w-7xl mx-auto border-t border-white/10">
        <div className="mb-16 flex flex-col md:flex-row justify-between items-end">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-2 uppercase tracking-tighter">Latest Arrivals</h2>
            <p className="text-brand-lime text-xl font-light tracking-wide">The Season's Darkest Essentials</p>
          </div>
          <button
            onClick={() => navigate('/products')}
            className="hidden md:block pb-1 border-b border-brand-lime text-brand-lime uppercase tracking-widest hover:text-white hover:border-white transition-colors cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <GlareHover
              key={product.id}
              glareColor="rgba(182, 255, 59, 0.4)"
              glareSize={300}
              glareOpacity={0.6}
              scale={1.03}
              borderRadius="0"
              containerClassName="h-full group cursor-pointer"
            >
              <div
                onClick={() => navigate(`/products?id=${product.id}`)}
                className="bg-[#112338] overflow-hidden flex flex-col h-full border border-white/5 transition-colors duration-500 hover:border-brand-lime/30"
              >
                <div className="h-80 md:h-72 overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[0.8] contrast-125 brightness-90 group-hover:grayscale-0"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <h3 className="font-light tracking-widest text-lg text-white mb-4 uppercase">{product.name}</h3>
                  <div className="flex justify-between items-end">
                    <span className="text-brand-lime font-bold text-xl">{product.price}</span>
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        navigate('/cart');
                      }}
                      className="text-sm uppercase tracking-widest text-gray-400 hover:text-brand-lime transition-colors cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>
            </GlareHover>
          ))}
        </div>
        <div className="mt-12 text-center md:hidden">
          <button
            onClick={() => navigate('/products')}
            className="pb-1 border-b border-brand-lime text-brand-lime uppercase tracking-widest hover:text-white hover:border-white transition-colors cursor-pointer"
          >
            View All
          </button>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 md:py-32 overflow-hidden bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 mb-16 text-center">
          <h2 className="text-sm md:text-base font-bold text-brand-lime uppercase tracking-[0.3em] mb-4">Visuals</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-tighter">Lookbook Gallery</h3>
        </div>
        <div style={{ height: '600px', position: 'relative' }} className="w-full">
          <CircularGallery 
            bend={3} 
            textColor="#b6ff3b" 
            borderRadius={0.05} 
            scrollEase={0.02}
            items={galleryItems}
          />
        </div>
      </section>

      {/* Brands Section */}
      <section id="lookbook" className="py-20 md:py-32 px-4 bg-[#0a1524]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm md:text-base font-bold text-brand-lime uppercase tracking-[0.3em] mb-4">Partners In Crime</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white uppercase tracking-tighter">Featured Brands</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {brands.map((brand, idx) => (
              <GlareHover
                key={idx}
                glareColor="rgba(255, 255, 255, 0.1)"
                glareSize={250}
                glareOpacity={0.2}
                scale={1.05}
                borderRadius="0"
              >
                <div className="bg-[#112338] border border-white/5 p-8 flex items-center justify-center h-40 filter grayscale hover:grayscale-0 hover:border-brand-lime/20 transition-all duration-500 cursor-pointer">
                  <img src={brand} alt={`Brand ${idx + 1}`} className="max-w-full max-h-full object-contain opacity-60 hover:opacity-100 transition-opacity" />
                </div>
              </GlareHover>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 md:py-40 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#112338] z-0 flex items-center justify-center overflow-hidden">
          <div className="w-[150vw] h-[150vw] md:w-[60vw] md:h-[60vw] bg-brand-lime/5 rounded-full blur-3xl absolute opacity-50"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10 border border-brand-lime/10 bg-[#0C1A2B]/80 backdrop-blur-md p-10 md:p-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-tighter">Join the Underground</h2>
          <p className="text-xl text-gray-400 mb-10 font-light tracking-wide">Unlock exclusive early access, secret drops, and the lookbook directly in your inbox.</p>

          <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-0 max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="YOUR EMAIL ADDRESS"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="flex-1 px-6 py-4 bg-transparent border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-brand-lime transition-colors tracking-widest text-sm rounded-[20px]"
              required
            />
            <button
              type="submit"
              className="px-10 py-4 bg-brand-lime text-brand-dark font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300 mt-4 md:mt-0 rounded-[20px] w-full md:w-auto cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
