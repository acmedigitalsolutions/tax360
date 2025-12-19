import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, ChevronRight, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { PageView } from '../types';

interface ServiceDetailProps {
  onNavigate: (view: PageView) => void;
}

const ServiceRentalRebates: React.FC<ServiceDetailProps> = ({ onNavigate }) => {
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
        title: "Eligibility Assessment", 
        desc: "Reviewing your property purchase or renovation to determine if you qualify for the rebate. We analyze factors such as the type of property, fair market value, and lease agreements to ensure you meet all CRA requirements." 
    },
    { 
        title: "Application Preparation", 
        desc: "Preparing all necessary CRA forms (such as the GST524) and calculations to ensure your application is complete and error-free. We handle the complex math to claim the maximum provincial and federal rebates available." 
    },
    { 
        title: "Documentation Support", 
        desc: "Assisting with gathering and organizing the required supporting documents, including purchase agreements, closing statements, and lease agreements, to substantiate your claim and prevent delays." 
    },
    { 
        title: "Maximizing Rebates", 
        desc: "Analyzing fair market values and eligible costs to ensure you claim the highest possible rebate amount available. We verify all eligible expenses to maximize your return on investment." 
    },
    { 
        title: "First-Time Investors Guidance", 
        desc: "Helping new investors understand the tax implications of rental properties and how to structure their investments for future tax efficiency. We provide clarity on the rebate process so you can invest with confidence." 
    },
    { 
        title: "Ongoing Compliance", 
        desc: "Advising on rent controls, lease agreements, and future tax obligations to ensure long-term compliance. We help you stay ahead of changing regulations to protect your assets and rental income." 
    },
  ];

  return (
    <div className="font-sans text-slate-600 bg-white">
      {/* 1. Header/Hero Section */}
      <section className="bg-white pt-10 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-2xl overflow-hidden h-[400px] w-full shadow-lg group">
                <img 
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" 
                    alt="Real Estate Investment" 
                    className="w-full h-full object-cover"
                />
                 {/* Overlay Text "RENT" mimicking screenshot style */}
                 <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <h1 className="text-6xl md:text-8xl font-black text-white/20 tracking-widest uppercase select-none">RENT</h1>
                 </div>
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
                        Rental Property HST Rebates
                    </h2>
                    
                    <div className="space-y-6 text-slate-500 leading-relaxed mb-12">
                        <p>
                            If you’ve recently purchased, built, or substantially renovated a new residential rental property, you may be eligible for the GST/HST New Residential Rental Property Rebate (NRRPR). At Tax Pro 360, we help landlords, property investors, and developers maximize their rebate claims and recover thousands of dollars in overpaid taxes.
                        </p>
                        <p>
                            Understanding CRA’s rebate rules can be confusing—especially with complex requirements around eligibility, timelines, and documentation. Our experts simplify the process, ensuring your claim is filed accurately and efficiently so you receive the maximum rebate you are entitled to. With more than 10 years of experience in tax and financial consulting, we have successfully helped property owners recover significant amounts through HST rebates while staying fully compliant with CRA regulations.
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
                            onClick={() => onNavigate('service-cra')}
                        >
                            <ArrowLeft size={16} /> CRA Audits & Appeals
                        </button>
                         <button 
                            className="flex items-center gap-2 text-[#2fa0d8] font-bold hover:text-[#0f2a4a] transition-colors text-sm"
                            onClick={() => onNavigate('service-loans-mortgages')} 
                        >
                            Loans & Mortgages <ArrowRight size={16} />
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
                                            link === "Rental Property HST Rebates" 
                                            ? "bg-white text-[#0f2a4a] shadow-md border-l-4 border-[#0f2a4a]" 
                                            : "text-slate-500 hover:bg-white hover:text-[#0f2a4a] hover:shadow-sm"
                                        }`}
                                        onClick={() => link !== "Rental Property HST Rebates" && onNavigate('services')}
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

export default ServiceRentalRebates;