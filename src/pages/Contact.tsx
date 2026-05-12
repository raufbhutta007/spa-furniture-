import { motion } from 'motion/react';
import { Send, Phone, Mail, MapPin, MessageSquare, Quote } from 'lucide-react';

export function Contact() {
  return (
    <div className="pt-40 pb-32 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-24">
        {/* Left Column — Info */}
        <div className="space-y-16">
          <header className="space-y-6">
            <span className="text-xs lg:text-sm uppercase tracking-[0.5em] text-brand-gold font-medium">Concierge Service</span>
            <h1 className="text-5xl md:text-6xl font-serif text-brand-charcoal leading-tight">Elevate Your Vision with Aura Luxe</h1>
            <p className="text-brand-taupe text-lg font-light leading-relaxed">
              Whether you are designing a boutique salon or a multi-floor wellness resort, 
              our consultants are ready to assist with scale, materials, and international logistics.
            </p>
          </header>

          <div className="grid sm:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-[0.2em] text-brand-gold font-bold">B2B Headquarters</h4>
              <p className="text-brand-charcoal text-sm leading-relaxed">
                420 Premium Avenue, 7th Floor<br />
                Wellness District, NY 10012<br />
                United States
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs uppercase tracking-[0.2em] text-brand-gold font-bold">Direct Inquiry</h4>
              <div className="space-y-2 text-sm text-brand-charcoal">
                <p className="flex items-center gap-2 hover:text-brand-gold transition-colors"><Mail size={14} /> concierge@auraluxe.com</p>
                <p className="flex items-center gap-2 hover:text-brand-gold transition-colors"><Phone size={14} /> +1 (800) AURA-LUXE</p>
              </div>
            </div>
          </div>

          <div className="bg-brand-sand p-12 space-y-6 luxury-shadow">
            <Quote size={32} className="text-brand-gold opacity-50" />
            <p className="font-serif text-xl italic text-brand-charcoal leading-relaxed">
              "Aura Luxe didn't just sell us furniture; they transformed the very air in our Ritz-Carlton spa. The durability is matched only by their aesthetic precision."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-taupe/20"></div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest">Elena Moretti</p>
                <p className="text-[10px] text-brand-taupe uppercase tracking-widest">Global Director of Spa | Ritz-Carlton</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column — Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-12 border border-brand-taupe/10 luxury-shadow space-y-10"
        >
          <div className="space-y-2">
            <h3 className="text-2xl font-serif text-brand-charcoal">Request a Bespoke Quote</h3>
            <p className="text-xs text-brand-taupe uppercase tracking-widest font-medium">B2B, Hospitality & Distributor Inquiries</p>
          </div>

          <form className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-brand-taupe">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-brand-taupe/30 py-3 focus:outline-none focus:border-brand-gold transition-colors" placeholder="Johnathan Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-brand-taupe">Business Email</label>
                <input type="email" className="w-full bg-transparent border-b border-brand-taupe/30 py-3 focus:outline-none focus:border-brand-gold transition-colors" placeholder="john@spa-enterprise.com" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-brand-taupe">Company / Salon</label>
                <input type="text" className="w-full bg-transparent border-b border-brand-taupe/30 py-3 focus:outline-none focus:border-brand-gold transition-colors" placeholder="Luxe Spa Resorts Inc." />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-brand-taupe">Interest</label>
                <select className="w-full bg-transparent border-b border-brand-taupe/30 py-3 focus:outline-none focus:border-brand-gold transition-colors text-sm">
                  <option>Bulk Order Quote</option>
                  <option>Individual Purchase</option>
                  <option>Distributor Program</option>
                  <option>Custom Manufacturing</option>
                  <option>Interior Design Partnership</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold tracking-widest text-brand-taupe">Project Details</label>
              <textarea rows={4} className="w-full bg-transparent border border-brand-taupe/20 p-4 focus:outline-none focus:border-brand-gold transition-colors text-sm" placeholder="Tell us about your space and requirements..."></textarea>
            </div>

            <button className="w-full bg-brand-charcoal text-brand-cream py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-brand-gold transition-all duration-500 flex items-center justify-center gap-3">
              Send Inquiry
              <Send size={14} />
            </button>

            <div className="flex items-center justify-center gap-4 text-brand-taupe">
              <div className="h-[1px] bg-brand-taupe/20 flex-grow"></div>
              <span className="text-[9px] uppercase tracking-[0.2em]">Priority response via WhatsApp</span>
              <div className="h-[1px] bg-brand-taupe/20 flex-grow"></div>
            </div>

            <a 
              href="https://wa.me/yournumber" 
              className="w-full border border-[#25D366] text-[#25D366] py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-[#25D366] hover:text-white transition-all duration-500 flex items-center justify-center gap-3"
            >
              Consult via WhatsApp
              <MessageSquare size={14} fill="currentColor" />
            </a>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
