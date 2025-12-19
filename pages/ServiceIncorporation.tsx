import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, ChevronRight, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { PageView } from '../types';

interface ServiceDetailProps {
  onNavigate: (view: PageView) => void;
}

const ServiceIncorporation: React.FC<ServiceDetailProps> = ({ onNavigate }) => {
  const [openService, setOpenService] = useState<number | null>(0);

  const toggleService = (index: number) => {
    setOpenService(openService === index ? null : index);
  };

  const sidebarLinks = [
    "Corporate & Personal Tax Returns",
    "Incorporation & Registration",
    "Business Plans & Projections",
    "Loans & Mortgages",
    "Rental Property HST Rebates",
    "CRA Audits & Appeals",
    "HST, Payroll & WSIB",
    "Financial & Business Growth Consulting"
  ];

  const serviceOfferings = [
    { 
        title: "Business Structure Advisory", 
        desc: "Guidance on choosing the right business structure—sole proprietorship, partnership, or corporation—based on your goals, liability protection, and tax advantages." 
    },
    { 
        title: "Name Search & Registration", 
        desc: "Conducting NUANS name searches to ensure your business name is unique and registering it with the appropriate government bodies." 
    },
    { 
        title: "Federal & Provincial Incorporation", 
        desc: "Handling the complete filing process for both federal and provincial incorporations, ensuring all articles and forms are submitted correctly." 
    },
    { 
        title: "GST/HST, Payroll & WSIB Setup", 
        desc: "Setting up your CRA business accounts, including GST/HST numbers, payroll program accounts, and WSIB coverage registration." 
    },
    { 
        title: "Corporate Records & Minute Books", 
        desc: "Preparing and organizing your digital or physical minute book, including bylaws, share certificates, and director resolutions." 
    },
    { 
        title: "Ongoing Compliance Support", 
        desc: "Providing annual return filings and ongoing support to keep your corporation in good standing with government registries." 
    },
    { 
        title: "Customized Solutions for Growth", 
        desc: "Structuring your share classes and corporate setup to facilitate future growth, investors, or tax planning strategies." 
    },
  ];

  return (
    <div className="font-sans text-slate-600 bg-white">
      {/* 1. Header/Hero Section */}
      <section className="bg-white pt-10 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-2xl overflow-hidden h-[400px] w-full shadow-lg group">
                <img 
                    src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" 
                    alt="Incorporation Services" 
                    className="w-full h-full object-cover object-top"
                />
            </div>
        </div>
      </section>

      {/* 2. Main Content & Sidebar */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                
                {/* Left Column: Content */}
                <div className="lg:col-span-2">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0f2a4a] mb-8">
                        Incorporation & Registration
                    </h2>
                    
                    <div className="space-y-6 text-slate-500 leading-relaxed mb-12">
                        <p>
                            Starting a business is an exciting journey—but it also comes with important legal and financial decisions that can impact your long-term success. At Tax Pro 360, we make the process of business incorporation and registration simple, stress-free, and fully compliant with Canadian laws. Whether you’re a first-time entrepreneur or an experienced business owner, our expert team ensures your business is set up on the right foundation from day one.
                        </p>
                        <p>
                           With over 10 years of financial, accounting, and business consulting experience, we understand the unique challenges entrepreneurs face. Our role is to guide you through every step of incorporation and registration so you can focus on growing your business while we handle the complexities.
                        </p>
                    </div>

                    {/* Accordion 1: Our Services Include */}
                    <h3 className="text-2xl font-bold text-[#0f2a4a] mb-6">Our Services Include</h3>
                    
                    <div className="space-y-2 mb-16">
                        {serviceOfferings.map((item, idx) => (
                            <div 
                                key={idx} 
                                className={`transition-all duration-300 border-b border-slate-100 last:border-0 ${openService === idx ? 'pb-4 pt-2' : 'py-3'}`}
                            >
                                <button 
                                    onClick={() => toggleService(idx)}
                                    className="flex gap-4 w-full text-left group focus:outline-none items-start"
                                >
                                    <div className="flex-shrink-0 mt-1.5">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white transition-colors duration-300 ${openService === idx ? 'bg-[#0f2a4a]' : 'bg-[#2fa0d8] group-hover:bg-[#0f2a4a]'}`}>
                                            <ArrowRight size={10} className={`transition-transform duration-300 ${openService === idx ? 'rotate-90' : '-rotate-45'}`} />
                                        </div>
                                    </div>
                                    <div className="flex-grow">
                                        <h4 className={`font-bold text-lg leading-tight transition-colors ${openService === idx ? 'text-[#0f2a4a] mb-2' : 'text-slate-700 group-hover:text-[#0f2a4a]'}`}>
                                            {item.title}
                                        </h4>
                                        
                                        <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${openService === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                            <div className="overflow-hidden">
                                                <p className="text-sm text-slate-500 leading-relaxed pr-4">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between pt-8 border-t border-slate-100">
                        <button 
                            className="flex items-center gap-2 text-[#2fa0d8] font-bold hover:text-[#0f2a4a] transition-colors text-sm"
                            onClick={() => onNavigate('service-business-plans')}
                        >
                            <ArrowLeft size={16} /> Business Plans & Projections
                        </button>
                         <button 
                            className="flex items-center gap-2 text-[#2fa0d8] font-bold hover:text-[#0f2a4a] transition-colors text-sm"
                            onClick={() => onNavigate('service-tax-returns')} 
                        >
                            Corporate & Personal Tax Returns <ArrowRight size={16} />
                        </button>
                    </div>
                </div>

                {/* Right Column: Sidebar */}
                <div className="lg:col-span-1 space-y-8">
                    
                    {/* Services Widget */}
                    <div className="bg-[#f8fafc] rounded-xl p-8 border border-slate-100">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-1 bg-[#0f2a4a] rounded-full"></div>
                            <h3 className="text-xl font-bold text-[#0f2a4a]">Our Services</h3>
                        </div>
                        <ul className="space-y-2">
                            {sidebarLinks.map((link, idx) => (
                                <li key={idx}>
                                    <button 
                                        className={`w-full text-left flex items-center justify-between p-3 rounded-lg transition-all text-sm font-medium ${
                                            link === "Incorporation & Registration" 
                                            ? "bg-white text-[#0f2a4a] shadow-md border-l-4 border-[#0f2a4a]" 
                                            : "text-slate-500 hover:bg-white hover:text-[#0f2a4a] hover:shadow-sm"
                                        }`}
                                        onClick={() => link !== "Incorporation & Registration" && onNavigate('services')}
                                    >
                                        {link}
                                        <ChevronRight size={14} className="opacity-50" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Widget */}
                    <div className="bg-[#f1f5f9] rounded-xl p-8 border border-slate-100">
                         <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-1 bg-[#0f2a4a] rounded-full"></div>
                            <h3 className="text-xl font-bold text-[#0f2a4a]">Contact Us</h3>
                        </div>
                        <p className="text-slate-500 text-sm mb-4">Your Success, Our Commitment</p>
                        <p className="text-[#0f2a4a] font-bold mb-6">Contact Us Today!</p>

                        <div className="space-y-4 mb-6">
                             <div className="flex items-start gap-3">
                                <MapPin size={16} className="text-slate-400 mt-1 flex-shrink-0" />
                                <p className="text-sm text-slate-500 leading-relaxed">204 Queen St S, Mississauga, ON L5M 1L3</p>
                             </div>
                             <div className="flex items-center gap-3">
                                <Phone size={16} className="text-slate-400 flex-shrink-0" />
                                <p className="text-sm text-slate-500">905-370-0360</p>
                             </div>
                             <div className="flex items-center gap-3">
                                <Mail size={16} className="text-slate-400 flex-shrink-0" />
                                <p className="text-sm text-slate-500">info@taxpro360.ca</p>
                             </div>
                        </div>
                    </div>

                    {/* Social Widget */}
                     <div className="bg-[#f8fafc] rounded-xl p-8 border border-slate-100 flex justify-center gap-4">
                        <a href="#" className="w-10 h-10 rounded-full bg-[#0f2a4a] flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                            <Facebook size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-[#0f2a4a] flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                            <Instagram size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-[#0f2a4a] flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                            <Linkedin size={18} />
                        </a>
                     </div>

                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceIncorporation;