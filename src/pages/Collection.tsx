import { motion } from 'motion/react';
import { useState } from 'react';
import { PRODUCTS } from '../constants';
import { Link } from 'react-router-dom';
import { Filter, SlidersHorizontal, ArrowUpRight } from 'lucide-react';

export function Collection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Pedicure Chairs', 'Massage Tables', 'Facial Beds', 'Shampoo Stations'];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-40 pb-32 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <header className="mb-20 space-y-6">
          <span className="text-xs lg:text-sm uppercase tracking-[0.5em] text-brand-gold font-medium">Professional Solutions</span>
          <h1 className="text-5xl md:text-6xl font-serif text-brand-charcoal">The Master Collection</h1>
          <p className="text-brand-taupe text-lg max-w-2xl font-light">
            Each piece in our collection is a testament to the intersection of 
            advanced ergonomics and timeless luxury design.
          </p>
        </header>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-y border-brand-taupe/10 py-8 mb-16 gap-8">
          <div className="flex items-center gap-8 overflow-x-auto pb-4 md:pb-0 w-full md:w-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] uppercase tracking-[0.3em] font-medium transition-all whitespace-nowrap ${
                  activeCategory === cat ? 'text-brand-gold border-b border-brand-gold' : 'text-brand-taupe hover:text-brand-charcoal'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-12 text-brand-taupe">
            <button className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] hover:text-brand-charcoal transition-colors">
              <SlidersHorizontal size={14} /> Filter
            </button>
            <button className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] hover:text-brand-charcoal transition-colors">
              Sort By <Filter size={14} />
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {filteredProducts.map((product, idx) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="group"
            >
              <Link to={`/product/${product.id}`} className="block space-y-6">
                <div className="aspect-[4/5] overflow-hidden bg-brand-sand relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center luxury-shadow">
                      <ArrowUpRight size={18} className="text-brand-charcoal" />
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-[0.25em] text-brand-taupe">{product.category}</span>
                      <h3 className="text-xl font-serif text-brand-charcoal">{product.name}</h3>
                    </div>
                    <span className="text-sm font-medium">{product.price}</span>
                  </div>
                  <p className="text-sm text-brand-taupe font-light line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="pt-4 flex flex-wrap gap-2">
                    {product.features.slice(0, 2).map(f => (
                      <span key={f} className="text-[9px] uppercase tracking-widest px-3 py-1.5 bg-brand-sand text-brand-taupe rounded-full">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
