import React, { useState } from 'react';
import { 
  Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, ChevronDown,
  Landmark, Coins, Receipt, Stamp, FileSearch, TrendingUp, BarChart4, Wallet, ShieldCheck 
} from 'lucide-react';
import { NavLink, PageView } from '../types';

interface HeaderProps {
  currentView: PageView;
  onNavigate: (view: PageView) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesHovered, setIsServicesHovered] = useState(false);

  const navLinks: NavLink[] = [
    { label: 'Home', view: 'home' },
    { label: 'About Us', view: 'about' },
    { label: 'Our Services', view: 'services' },
    { label: 'Contact Us', view: 'contact' },
    { label: 'Location', view: 'location' },
  ];

  const serviceDropdownItems = [
    { 
      label: 'Corporate & Personal Tax Returns', 
      view: 'service-tax-returns', 
      icon: <Landmark size={24} strokeWidth={1.2} /> 
    },
    { 
      label: 'Rental Property HST Rebates', 
      view: 'service-rental-rebates', 
      icon: <Coins size={24} strokeWidth={1.2} /> 
    },
    { 
      label: 'HST, Payroll & WSIB', 
      view: 'service-payroll', 
      icon: <Receipt size={24} strokeWidth={1.2} /> 
    },
    { 
      label: 'Incorporation & Registration', 
      view: 'service-incorporation', 
      icon: <Stamp size={24} strokeWidth={1.2} /> 
    },
    { 
      label: 'CRA Audits & Appeals', 
      view: 'service-cra', 
      icon: <FileSearch size={24} strokeWidth={1.2} /> 
    },
    { 
      label: 'Financial & Business Growth Consulting', 
      view: 'service-financial-growth', 
      icon: <TrendingUp size={24} strokeWidth={1.2} /> 
    },
    { 
      label: 'Business Plans & Projections', 
      view: 'service-business-plans', 
      icon: <BarChart4 size={24} strokeWidth={1.2} /> 
    },
    { 
      label: 'Loans & Mortgages', 
      view: 'service-loans-mortgages', 
      icon: <Wallet size={24} strokeWidth={1.2} /> 
    },
    { 
      label: 'Estate Planning', 
      view: 'service-estate-planning', 
      icon: <ShieldCheck size={24} strokeWidth={1.2} /> 
    },
  ];

  const handleNavClick = (view: PageView) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
    setIsServicesHovered(false);
  };

  const Logo = () => (
    <div className="flex items-center gap-2 group">
      <div className="relative w-12 h-12 flex items-center justify-center">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-md group-hover:bg-cyan-400/30 transition-all duration-300"></div>
        {/* Black Circle Icon */}
        <div className="relative w-10 h-10 bg-[#1a1a1a] rounded-full border-2 border-cyan-400/50 flex items-center justify-center shadow-inner overflow-hidden">
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
             <path d="M7 13l5-5 5 5" />
             <path d="M7 17l5-5 5 5" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col">
        <div className="flex items-baseline">
          <span className="text-2xl font-black text-[#0f2a4a] tracking-tight">Tax</span>
          <span className="text-2xl font-black text-cyan-500 tracking-tight">360</span>
        </div>
        <span className="text-[10px] font-bold text-slate-400 tracking-[0.25em] -mt-1 uppercase">Advisors</span>
      </div>
    </div>
  );

  return (
    <header className="w-full relative z-50 font-sans shadow-md">
      {/* Top Bar - Dark Blue Theme */}
      <div className="bg-[#0f2a4a] text-white text-sm py-3 px-4 hidden lg:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex space-x-6">
             <span className="flex items-center gap-2">
              <Mail size={16} /> info@taxpro360.ca
            </span>
            <span className="flex items-center gap-2 border-l border-slate-600 pl-6">
              <Phone size={16} /> +1 905-370-0360
            </span>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-400 transition-colors"><Facebook size={16} /></a>
            <a href="#" className="hover:text-blue-400 transition-colors"><Twitter size={16} /></a>
            <a href="#" className="hover:text-blue-400 transition-colors"><Linkedin size={16} /></a>
            <a href="#" className="hover:text-blue-400 transition-colors"><Instagram size={16} /></a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* Logo Container */}
            <div 
              className="flex-shrink-0 cursor-pointer" 
              onClick={() => handleNavClick('home')}
            >
              <Logo />
            </div>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex space-x-8 items-center h-full">
              {navLinks.map((link) => {
                 if (link.label === 'Our Services') {
                   return (
                     <div 
                        key={link.view} 
                        className="relative h-full flex items-center"
                        onMouseEnter={() => setIsServicesHovered(true)}
                        onMouseLeave={() => setIsServicesHovered(false)}
                     >
                        <button
                          onClick={() => handleNavClick(link.view)}
                          className={`text-base font-medium transition-colors duration-200 flex items-center gap-1 ${
                            currentView === link.view || currentView.startsWith('service-')
                              ? 'text-blue-700'
                              : 'text-slate-600 hover:text-blue-700'
                          }`}
                        >
                          {link.label}
                          <ChevronDown size={16} className={`transition-transform duration-200 ${isServicesHovered ? 'rotate-180' : ''}`} />
                        </button>
                        
                        {/* Mega Menu Dropdown */}
                        <div 
                            className={`absolute top-full left-1/2 -translate-x-1/2 w-[1000px] bg-white shadow-2xl rounded-b-xl border-t-4 border-[#0f2a4a] p-8 transition-all duration-300 origin-top ${
                                isServicesHovered ? 'opacity-100 scale-y-100 visible' : 'opacity-0 scale-y-95 invisible'
                            }`}
                        >
                            <div className="grid grid-cols-3 gap-6">
                                {serviceDropdownItems.map((item, idx) => (
                                    <div 
                                        key={idx}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleNavClick(item.view as PageView);
                                        }}
                                        className="group flex items-center gap-4 p-4 rounded-lg border border-slate-100 hover:border-blue-200 hover:shadow-md hover:bg-slate-50 cursor-pointer transition-all duration-200"
                                    >
                                        <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-md bg-blue-50 text-[#0f2a4a] group-hover:bg-[#0f2a4a] group-hover:text-white transition-colors duration-300">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h4 className="text-base font-bold text-slate-700 group-hover:text-[#0f2a4a] transition-colors leading-tight">
                                                {item.label}
                                            </h4>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                     </div>
                   );
                 }

                 return (
                    <button
                      key={link.view}
                      onClick={() => handleNavClick(link.view)}
                      className={`text-base font-medium transition-colors duration-200 ${
                        currentView === link.view
                          ? 'text-blue-700'
                          : 'text-slate-600 hover:text-blue-700'
                      }`}
                    >
                      {link.label}
                    </button>
                 );
              })}
              <button 
                onClick={() => handleNavClick('contact')}
                className="bg-[#0f2a4a] hover:bg-blue-900 text-white px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg"
              >
                Get In Touch
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-800 hover:text-blue-700 p-2"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 absolute w-full shadow-2xl z-50 h-[calc(100vh-6rem)] overflow-y-auto">
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => (
                <div key={link.view}>
                    <button
                    onClick={() => {
                        if (link.label !== 'Our Services') {
                            handleNavClick(link.view);
                        } else {
                            handleNavClick(link.view);
                        }
                    }}
                    className={`block w-full text-left px-4 py-3 text-base font-medium rounded-md ${
                        currentView === link.view
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                    >
                    {link.label}
                    </button>
                    {link.label === 'Our Services' && (
                        <div className="pl-6 space-y-1 mt-1 border-l-2 border-slate-100 ml-4">
                            {serviceDropdownItems.map((item, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleNavClick(item.view as PageView)}
                                    className="block w-full text-left px-4 py-2 text-base text-slate-500 hover:text-[#0f2a4a]"
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
              ))}
              <div className="pt-4 mt-4 border-t border-slate-100">
                <button 
                  onClick={() => handleNavClick('contact')}
                  className="w-full bg-[#0f2a4a] text-white px-5 py-4 rounded text-base font-bold uppercase text-center shadow-md"
                >
                  Get In Touch
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;