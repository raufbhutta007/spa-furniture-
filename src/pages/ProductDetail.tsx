import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { 
  ArrowLeft, 
  MessageSquare, 
  Quote, 
  ShieldCheck, 
  Truck, 
  Ruler, 
  Settings,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';

export function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedColor, setSelectedColor] = useState('Cream');

  if (!product) return <div>Product Not Found</div>;

  return (
    <div className="pt-24 bg-brand-cream">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-brand-taupe">
        <Link to="/collection" className="hover:text-brand-charcoal transition-colors">Collection</Link>
        <ChevronRight size={10} />
        <span className="text-brand-charcoal">{product.category}</span>
        <ChevronRight size={10} />
        <span className="text-brand-charcoal font-bold">{product.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 lg:gap-24 pb-32">
        {/* Left: Visual Gallery */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-square bg-brand-sand overflow-hidden"
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="aspect-square bg-brand-sand opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          
          <div className="bg-brand-sand p-12 space-y-8 luxury-shadow border border-brand-taupe/10">
            <h4 className="text-xs uppercase tracking-[0.3em] text-brand-gold font-bold">Commercial Specifications</h4>
            <div className="grid grid-cols-2 gap-8 text-sm">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Ruler size={16} className="text-brand-taupe" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-brand-taupe">Dimensions</p>
                    <p>W 74cm x D 145cm x H 120cm</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Settings size={16} className="text-brand-taupe" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-brand-taupe">Customization</p>
                    <p>8 Leather Tones / 4 Wood Bases</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={16} className="text-brand-taupe" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-brand-taupe">Warranty</p>
                    <p>5-Year Commercial Frame</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Truck size={16} className="text-brand-taupe" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-brand-taupe">Lead Time</p>
                    <p>4-6 Weeks Manufacturing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Procurement Info */}
        <div className="space-y-12">
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-[0.4em] text-brand-gold font-semibold">{product.category}</span>
            <h1 className="text-5xl md:text-6xl font-serif text-brand-charcoal leading-tight">{product.name}</h1>
            <p className="text-brand-taupe text-lg font-light leading-relaxed">
              {product.description}
            </p>
            <div className="text-3xl font-light tracking-tighter">
              {product.price} <span className="text-sm text-brand-taupe uppercase tracking-widest ml-2">MSRP (B2B Rates Apply)</span>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-taupe">Select Upholstery Palette</h4>
              <div className="flex items-center gap-4">
                {['#F5F1E9', '#8E867E', '#1A1A1A', '#C5A059'].map(c => (
                  <button 
                    key={c}
                    className="w-10 h-10 rounded-full border border-brand-taupe/20 p-1"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Link 
                to="/contact" 
                className="bg-brand-charcoal text-brand-cream py-6 uppercase tracking-[0.3em] text-xs font-bold text-center hover:bg-brand-gold transition-all duration-500 shadow-2xl flex items-center justify-center gap-3"
              >
                Request Commercial Quote
                <Quote size={14} />
              </Link>
              <a 
                href="https://wa.me/yournumber" 
                className="border border-brand-charcoal text-brand-charcoal py-6 uppercase tracking-[0.3em] text-xs font-bold text-center hover:bg-brand-sand transition-all duration-500 flex items-center justify-center gap-3"
              >
                WhatsApp Procurement
                <MessageSquare size={14} />
              </a>
            </div>

            <div className="pt-12 border-t border-brand-taupe/10">
              <ul className="space-y-6">
                {product.features.map(f => (
                  <li key={f} className="flex items-center gap-4 text-sm text-brand-charcoal">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold"></div>
                    <span className="font-light tracking-wide">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Section */}
      <section className="bg-brand-sand py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-12 text-center">
            <h2 className="text-3xl font-serif">Complementary Equipment</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {PRODUCTS.filter(p => p.id !== id).slice(0, 4).map(p => (
                <Link key={p.id} to={`/product/${p.id}`} className="group space-y-4">
                  <div className="aspect-square bg-brand-cream overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all" />
                  </div>
                  <h4 className="font-serif text-lg">{p.name}</h4>
                </Link>
              ))}
            </div>
        </div>
      </section>
    </div>
  );
}
