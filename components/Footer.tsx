import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { PageView } from '../types';

interface FooterProps {
  onNavigate: (view: PageView) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const Logo = () => (
    <div className="flex items-center gap-2 group cursor-pointer" onClick={() => onNavigate('home')}>
      <div className="relative w-12 h-12 flex items-center justify-center">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-cyan-400/10 rounded-full blur-md group-hover:bg-cyan-400/20 transition-all duration-300"></div>
        {/* Black Circle Icon */}
        <div className="relative w-10 h-10 bg-[#1a1a1a] rounded-full border border-cyan-400/40 flex items-center justify-center shadow-inner overflow-hidden">
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
             <path d="M7 13l5-5 5 5" />
             <path d="M7 17l5-5 5 5" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col">
        <div className="flex items-baseline">
          <span className="text-2xl font-black text-white tracking-tight">Tax</span>
          <span className="text-2xl font-black text-cyan-400 tracking-tight">360</span>
        </div>
        <span className="text-[10px] font-bold text-slate-400 tracking-[0.25em] -mt-1 uppercase">Advisors</span>
      </div>
    </div>
  );

  return (
    <footer className="bg-[#0f2a4a] text-white overflow-hidden relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
            <div className="w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <Logo />
            <p className="text-base leading-relaxed text-slate-300">
              At Tax360 Advisors, we specialize in providing professional accounting, tax, and business consulting services tailored to your unique needs.
            </p>
            <button 
              onClick={() => onNavigate('contact')}
              className="bg-[#2563eb] hover:bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-colors flex items-center gap-2 w-fit"
            >
                Contact Us <ArrowRight size={14} />
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-base font-bold uppercase mb-6 tracking-widest">Quick links</h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Location', 'Contact Us'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => onNavigate(item.toLowerCase().split(' ')[0] as PageView)}
                    className="text-base text-slate-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-base font-bold uppercase mb-6 tracking-widest">Contact us</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-400 flex-shrink-0" />
                <span className="text-base text-slate-300">+1 905-370-0360</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-400 flex-shrink-0" />
                <span className="text-base text-slate-300">info@taxpro360.ca</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-400 mt-1 flex-shrink-0" />
                <span className="text-base text-slate-300">204 Queen St S, Mississauga, ON L5M 1L3</span>
              </li>
            </ul>
          </div>

          {/* Map Image Placeholder */}
          <div className="rounded-lg overflow-hidden h-48 border border-white/10">
             <img 
               src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
               alt="Map Location" 
               className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
             />
          </div>

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-sm flex flex-col md:flex-row justify-between items-center text-slate-400">
          <p>&copy; {new Date().getFullYear()}. Tax360 Advisors. All rights reserved. Designed by X10 Media</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white bg-[#1e3a8a] p-2 rounded-full transition-colors"><Facebook size={16} /></a>
            <a href="#" className="hover:text-white bg-[#1e3a8a] p-2 rounded-full transition-colors"><Twitter size={16} /></a>
            <a href="#" className="hover:text-white bg-[#1e3a8a] p-2 rounded-full transition-colors"><Linkedin size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;