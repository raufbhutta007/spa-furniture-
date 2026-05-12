import { motion } from 'motion/react';
import { ArrowRight, Star, Shield, Truck, Globe, Settings2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';

export function Home() {
  return (
    <div className="pt-24">
      {/* SECTION 1 — HERO */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-brand-sand">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544161515-4af6b1d81bc3?auto=format&fit=crop&q=80&w=2600"
            alt="Luxury Spa Interior"
            className="w-full h-full object-cover opacity-30 grayscale-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/50 via-transparent to-brand-cream"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <span className="text-xs lg:text-sm uppercase tracking-[0.5em] text-brand-taupe font-medium inline-block">
              Luxury Craftsmanship for Elite Spaces
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-charcoal tracking-tight leading-[1.1] max-w-5xl mx-auto">
              Where Comfort Meets <br />
              <span className="italic font-normal text-brand-gold">Architectural Excellence</span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-brand-taupe text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed px-4"
          >
            Premium spa and salon furniture designed to elevate client experiences 
            and define the atmosphere of world-class wellness centers.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link 
              to="/collection" 
              className="w-full sm:w-auto bg-brand-charcoal text-brand-cream px-12 py-5 text-sm uppercase tracking-[0.2em] hover:bg-brand-gold transition-all duration-500 luxury-shadow flex items-center justify-center gap-2 group"
            >
              Explore Collection
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/contact" 
              className="w-full sm:w-auto border border-brand-charcoal/20 text-brand-charcoal px-12 py-5 text-sm uppercase tracking-[0.2em] hover:bg-brand-sand transition-all duration-500"
            >
              Download Catalog
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
        >
          <span className="text-[10px] uppercase tracking-widest text-brand-charcoal">Scroll</span>
          <div className="w-[1px] h-12 bg-brand-charcoal"></div>
        </motion.div>
      </section>

      {/* SECTION 2 — TRUST BAR */}
      <section className="py-20 bg-brand-cream border-y border-brand-taupe/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 opacity-40 grayscale">
            {/* Logos Placeholder */}
            {['VOGUE', 'RITZ-CARLTON', 'L’ORÉAL', 'FOUR SEASONS'].map((brand) => (
              <div key={brand} className="flex justify-center items-center text-xl font-serif tracking-widest text-brand-charcoal font-bold">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — FEATURED COLLECTIONS */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl space-y-4">
              <span className="text-xs uppercase tracking-[0.4em] text-brand-gold font-semibold">Exquisite Selections</span>
              <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal">Curated Collections for the Modern Sanctuary</h2>
            </div>
            <Link to="/collection" className="text-xs uppercase tracking-[0.2em] text-brand-taupe hover:text-brand-charcoal flex items-center gap-2 group transition-colors">
              View All Products
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group luxury-card"
              >
                <div className="aspect-[4/5] overflow-hidden bg-brand-sand mb-6 relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <Link 
                      to={`/product/${product.id}`}
                      className="bg-brand-cream text-brand-charcoal px-6 py-3 text-[10px] uppercase tracking-[0.2em] shadow-xl"
                    >
                      Quick View
                    </Link>
                  </div>
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-brand-taupe font-medium">{product.category}</span>
                  <h3 className="text-lg font-serif text-brand-charcoal group-hover:text-brand-gold transition-colors">{product.name}</h3>
                  <div className="flex items-center justify-between pt-4 border-t border-brand-taupe/10">
                    <span className="text-sm font-medium tracking-tighter">{product.price}</span>
                    <button className="text-[10px] uppercase tracking-widest text-brand-gold font-bold flex items-center gap-1">
                      Inquire <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — WHY CHOOSE US */}
      <section className="py-32 bg-brand-sand relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.4em] text-brand-gold font-semibold">The Aura Difference</span>
              <h2 className="text-4xl md:text-5xl font-serif text-brand-charcoal leading-tight">Crafting Environments, Not Just Equipment</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-12">
              {[
                { icon: <Shield size={24} />, title: "Lifetime Assurance", desc: "Commercial-grade durability backed by world-class warranties." },
                { icon: <Settings2 size={24} />, title: "Bespoke Finishing", desc: "Custom colors, materials, and branding for unique identities." },
                { icon: <Truck size={24} />, title: "Global Logistics", desc: "White-glove delivery to distributors and spas worldwide." },
                { icon: <Globe size={24} />, title: "Eco-Conscious", desc: "Sustainable materials meeting international safety certifications." }
              ].map((item, idx) => (
                <div key={idx} className="space-y-4">
                  <div className="text-brand-gold">{item.icon}</div>
                  <h4 className="text-lg font-serif text-brand-charcoal">{item.title}</h4>
                  <p className="text-sm text-brand-taupe font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=1200" 
              alt="Detailing" 
              className="w-full h-full object-cover luxury-shadow grayscale-[0.2]"
            />
            <div className="absolute -bottom-8 -left-8 bg-brand-charcoal p-12 text-brand-cream hidden md:block">
              <span className="text-5xl font-serif text-brand-gold block mb-2">15+</span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-brand-taupe">Years of Mastery</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — FINAL CTA */}
      <section className="py-40 bg-brand-charcoal text-center space-y-12">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <h2 className="text-4xl md:text-6xl font-serif text-brand-cream leading-tight">Ready to Elevate Your Wellness Experience?</h2>
          <p className="text-brand-taupe text-lg font-light">Join the elite network of spas and salons defined by Aura Luxe craftsmanship.</p>
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              to="/contact" 
              className="w-full sm:w-auto bg-brand-gold text-brand-charcoal px-16 py-6 text-sm uppercase tracking-[0.3em] font-semibold hover:bg-brand-cream transition-all duration-500"
            >
              Book Consultation
            </Link>
            <button 
              className="w-full sm:w-auto border border-brand-cream/10 text-brand-cream px-16 py-6 text-sm uppercase tracking-[0.3em] hover:bg-brand-cream/5 transition-all duration-500"
            >
              Get Bulk Pricing
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
