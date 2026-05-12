import { motion } from 'motion/react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, MessageSquare, Quote } from 'lucide-react';
import { useState } from 'react';
import { NAV_LINKS } from '../constants';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link to="/" className="group flex flex-col pt-1">
            <span className="font-serif text-2xl lg:text-3xl tracking-widest uppercase text-brand-charcoal">Aura Luxe</span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-brand-taupe -mt-1 group-hover:text-brand-gold transition-colors">Wellness Furniture</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-12">
            {NAV_LINKS.map((link) => (
              <NavLink 
                key={link.path} 
                to={link.path}
                className={({ isActive }) => 
                  `text-xs uppercase tracking-[0.2em] transition-colors hover:text-brand-gold ${isActive ? 'text-brand-gold font-medium' : 'text-brand-taupe'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-6">
            <button className="text-xs uppercase tracking-[0.2em] text-brand-charcoal hover:text-brand-gold transition-colors flex items-center gap-2">
              <Quote size={14} />
              Request Quote
            </button>
            <Link 
              to="/contact" 
              className="bg-brand-charcoal text-brand-cream px-8 py-3.5 text-xs uppercase tracking-[0.2em] hover:bg-brand-gold transition-all duration-500 luxury-shadow"
            >
              Inquiry
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-brand-charcoal p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-brand-cream border-t border-brand-taupe/10 px-6 py-12 space-y-8"
        >
          {NAV_LINKS.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className="block text-lg font-serif tracking-widest text-brand-charcoal hover:text-brand-gold"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-8 border-t border-brand-taupe/10 flex flex-col space-y-4">
            <Link 
              to="/contact"
              className="w-full text-center bg-brand-charcoal text-white py-4 uppercase tracking-[0.2em] text-xs"
            >
              Request Quote
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-cream pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24 mb-24">
        <div className="space-y-6">
          <Link to="/" className="flex flex-col">
            <span className="font-serif text-2xl tracking-widest uppercase">Aura Luxe</span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-brand-taupe/60 italic">Architects of Wellness</span>
          </Link>
          <p className="text-brand-taupe text-sm leading-relaxed max-w-xs">
            Global leaders in luxury spa furniture manufacturing. We bridge the gap between architectural vision and commercial reality.
          </p>
        </div>
        
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] mb-8 text-brand-gold">Collection</h4>
          <ul className="space-y-4 text-sm text-brand-taupe">
            <li><Link to="/collection" className="hover:text-brand-cream transition-colors">Pedicure Chairs</Link></li>
            <li><Link to="/collection" className="hover:text-brand-cream transition-colors">Massage Tables</Link></li>
            <li><Link to="/collection" className="hover:text-brand-cream transition-colors">Shampoo Stations</Link></li>
            <li><Link to="/collection" className="hover:text-brand-cream transition-colors">Facial Beds</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] mb-8 text-brand-gold">Support</h4>
          <ul className="space-y-4 text-sm text-brand-taupe">
            <li><Link to="/distributors" className="hover:text-brand-cream transition-colors">Distributor Program</Link></li>
            <li><Link to="/warranty" className="hover:text-brand-cream transition-colors">Warranty & Care</Link></li>
            <li><Link to="/shipping" className="hover:text-brand-cream transition-colors">Global Shipping</Link></li>
            <li><Link to="/b2b" className="hover:text-brand-cream transition-colors">Contract & Hospitality</Link></li>
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-xs uppercase tracking-[0.2em] text-brand-gold">Stay Informed</h4>
          <div className="flex border-b border-brand-taupe/30 pb-2">
            <input 
              type="email" 
              placeholder="Email for Catalog" 
              className="bg-transparent border-none outline-none text-sm w-full py-2 placeholder:text-brand-taupe/50"
            />
            <button className="text-xs uppercase font-medium tracking-widest text-brand-gold">Join</button>
          </div>
          <div className="flex space-x-6 text-brand-taupe">
            {/* Social Icons Placeholder */}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 border-t border-brand-taupe/10 pt-12 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-brand-taupe/50 gap-4">
        <p>&copy; 2024 Aura Luxe Furniture. Developed for Excellence.</p>
        <div className="flex space-x-8">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/yournumber"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-[#128C7E] transition-colors"
    >
      <MessageSquare size={24} fill="currentColor" />
    </motion.a>
  );
}
