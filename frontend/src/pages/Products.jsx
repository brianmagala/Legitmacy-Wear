import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
];

const Products = ({ products }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedSizes, setSelectedSizes] = useState({});
  const [justAddedId, setJustAddedId] = useState(null);

  const categories = useMemo(() => {
    const unique = new Set(['All']);
    products.forEach((p) => {
      if (p.category) unique.add(p.category);
    });
    return Array.from(unique);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        (product.category || '').toLowerCase() === selectedCategory.toLowerCase();
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = `${product.name || ''} ${product.description || ''} ${product.category || ''}`.toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
    }
    return sorted;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const getSizeFor = (product) => {
    if (selectedSizes[product.id]) return selectedSizes[product.id];
    const sizes = product.sizes && product.sizes.length > 0 ? product.sizes : ['S', 'M', 'L', 'XL'];
    return sizes.includes('M') ? 'M' : sizes[0];
  };

  const handleQuickAdd = (product) => {
    const size = getSizeFor(product);
    addToCart(product, size, 1);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#0C1A2B] text-white pt-10 pb-20 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#B6FF3B] font-semibold">
            Authentic Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mt-1">
            Legitmacy Wear Collection
          </h1>
          <p className="text-gray-400 mt-1 text-sm sm:text-base">
            Filter by category, search styles, and add items directly to your persistent cart.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="self-start md:self-auto px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-sm font-medium transition"
        >
          &larr; Back to Home
        </button>
      </div>

      {/* Category Filter Pills + Search + Sort */}
      <div className="rounded-2xl bg-[#0f1f35] border border-white/10 p-4 sm:p-5 mb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
                  active
                    ? 'bg-[#B6FF3B] text-[#0C1A2B]'
                    : 'bg-[#0C1A2B] text-gray-300 border border-white/10 hover:border-[#B6FF3B]/50'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-8">
            <label htmlFor="catalog-search" className="sr-only">
              Search products
            </label>
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hoodies, tees, track pants, overshirts..."
              className="w-full rounded-xl bg-[#0C1A2B] border border-white/15 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#B6FF3B]"
            />
          </div>
          <div className="sm:col-span-4">
            <label htmlFor="catalog-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-xl bg-[#0C1A2B] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#B6FF3B]"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl bg-[#0f1f35] border border-white/10 p-10 text-center space-y-4">
          <h2 className="text-xl font-bold">No matching products found</h2>
          <p className="text-gray-400 text-sm">
            Try clearing your search filter or switching to another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
              setSortBy('featured');
            }}
            className="px-5 py-2.5 rounded-full bg-[#B6FF3B] text-[#0C1A2B] font-semibold text-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const sizes = product.sizes && product.sizes.length > 0 ? product.sizes : ['S', 'M', 'L', 'XL'];
            const activeSize = getSizeFor(product);
            const isAdded = justAddedId === product.id;

            return (
              <article
                key={product.id}
                className="rounded-2xl bg-[#0f1f35] border border-white/10 overflow-hidden flex flex-col justify-between hover:border-[#B6FF3B]/40 transition"
              >
                <div>
                  <Link to={`/products/${product.id}`} className="block overflow-hidden bg-black/25">
                    {product.image && (
                      <img
                        src={product.image}
                        alt={product.alt || product.name}
                        className="w-full h-60 object-cover hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </Link>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="uppercase tracking-wider text-[#B6FF3B] font-semibold">
                        {product.category || 'Apparel'}
                      </span>
                      <span className="text-gray-400">Size: {activeSize}</span>
                    </div>

                    <Link to={`/products/${product.id}`}>
                      <h2 className="text-xl font-bold mt-1.5 hover:text-[#B6FF3B] transition">
                        {product.name}
                      </h2>
                    </Link>

                    {product.description && (
                      <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                        {product.description}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSizes((prev) => ({ ...prev, [product.id]: size }))}
                          className={`px-2.5 py-1 rounded text-xs font-semibold border transition ${
                            activeSize === size
                              ? 'bg-[#B6FF3B] text-[#0C1A2B] border-[#B6FF3B]'
                              : 'bg-[#0C1A2B] text-gray-300 border-white/10 hover:border-white/30'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="text-lg font-bold text-[#B6FF3B]">
                    UGX {Number(product.price || 0).toLocaleString()}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/products/${product.id}`}
                      className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold transition"
                    >
                      Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className="px-3.5 py-2 rounded-lg bg-[#B6FF3B] text-[#0C1A2B] text-xs font-bold hover:opacity-90 transition"
                    >
                      {isAdded ? 'Added!' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Products;
