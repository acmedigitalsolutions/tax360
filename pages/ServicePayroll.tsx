import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, ChevronRight, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { PageView } from '../types';

interface ServiceDetailProps {
  onNavigate: (view: PageView) => void;
}

const ServicePayroll: React.FC<ServiceDetailProps> = ({ onNavigate }) => {
  const [openService, setOpenService] = useState<number | null>(0);
  const [openWhy, setOpenWhy] = useState<number | null>(0);

  const toggleService = (index: number) => {
    setOpenService(openService === index ? null : index);
  };
  
  const toggleWhy = (index: number) => {
    setOpenWhy(openWhy === index ? null : index);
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
        title: "HST/GST Registration & Filing", 
        desc: "Ensuring timely registration, calculation, and remittance of HST/GST to the CRA. We ensure your business claims all eligible Input Tax Credits (ITCs) to maximize your refunds and maintain compliance with federal standards." 
    },
    { 
        title: "Payroll Management", 
        desc: "Complete payroll solutions including calculating wages, withholding taxes, issuing pay stubs, and preparing T4/T4A slips. We handle the administrative burden so your employees are paid on time and accurately." 
    },
    { 
        title: "WSIB Compliance", 
        desc: "Managing your Workplace Safety and Insurance Board (WSIB) accounts, including registration, premium reporting, and clearance certificate acquisition. We ensure you are covered and compliant with provincial safety regulations." 
    },
    { 
        title: "Tax & Contribution Reporting", 
        desc: "Accurate reporting of source deductions such as CPP (Canada Pension Plan) and EI (Employment Insurance). We ensure all employer contributions are calculated correctly and remitted on schedule to avoid penalties." 
    },
    { 
        title: "Integration with Accounting Systems", 
        desc: "Seamlessly integrating your payroll and tax data with your general ledger and accounting software. This ensures real-time financial visibility and simplifies year-end reporting." 
    },
    { 
        title: "Year-Round Support", 
        desc: "Providing ongoing support for any payroll or tax-related questions that arise throughout the year. We act as your dedicated payroll department, ready to assist with hiring, terminations, and ROEs." 
    },
    { 
        title: "Audit Preparation & Support", 
        desc: "Organizing and maintaining meticulous records to prepare for potential CRA or WSIB audits. If an audit occurs, we provide professional support to navigate the process smoothly." 
    },
  ];

  const whyWorkWithUs = [
    { 
        title: "Accuracy & Efficiency", 
        desc: "Minimizing errors and ensuring deadlines are always met. Our rigorous review processes guarantee that your filings are precise, protecting your business from costly interest and penalties." 
    },
    { 
        title: "Expertise You Can Rely On", 
        desc: "Our team stays up-to-date with the latest tax laws and labor regulations. We leverage our deep industry knowledge to provide advice that keeps your business compliant and financially optimized." 
    },
    { 
        title: "Stress-Free Process", 
        desc: "We take the complexity out of compliance. By outsourcing your HST, payroll, and WSIB obligations to us, you gain peace of mind and more time to focus on growing your core business operations." 
    },
  ];

  return (
    <div className="font-sans text-slate-600 bg-white">
      {/* 1. Header/Hero Section */}
      <section className="bg-white pt-10 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-2xl overflow-hidden h-[400px] w-full shadow-lg group">
                <img 
                    src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" 
                    alt="Payroll and Finance" 
                    className="w-full h-full object-cover"
                />
                 {/* Blue overlay on left similar to Financial page design language, but respecting the layout of new screenshot where title is below */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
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
                        HST, Payroll & WSIB
                    </h2>
                    
                    <div className="space-y-6 text-slate-500 leading-relaxed mb-12">
                        <p>
                            Staying compliant with HST, payroll, and WSIB requirements is critical for businesses of all sizes. At Tax Pro 360, we provide comprehensive services that ensure your financial obligations are met accurately and on time, reducing the risk of penalties and allowing you to focus on growing your business.
                        </p>
                        <p>
                            With over 10 years of experience in accounting, taxation, and business consulting, our team helps businesses navigate the complexities of tax remittances, employee payroll management, and workers' compensation contributions. We combine industry expertise with modern tools to streamline processes and maintain full compliance.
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

                    {/* Accordion 2: Why Work With Us? */}
                    <h3 className="text-2xl font-bold text-[#0f2a4a] mb-6">Why Work With Us?</h3>
                    
                    <div className="space-y-2 mb-16">
                        {whyWorkWithUs.map((item, idx) => (
                            <div 
                                key={idx} 
                                className={`transition-all duration-300 border-b border-slate-100 last:border-0 ${openWhy === idx ? 'pb-4 pt-2' : 'py-3'}`}
                            >
                                <button 
                                    onClick={() => toggleWhy(idx)}
                                    className="flex gap-4 w-full text-left group focus:outline-none items-start"
                                >
                                    <div className="flex-shrink-0 mt-1.5">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white transition-colors duration-300 ${openWhy === idx ? 'bg-green-600' : 'bg-[#2fa0d8] group-hover:bg-green-600'}`}>
                                            <ArrowRight size={10} className={`transition-transform duration-300 ${openWhy === idx ? 'rotate-90' : '-rotate-45'}`} />
                                        </div>
                                    </div>
                                    <div className="flex-grow">
                                        <h4 className={`font-bold text-lg leading-tight transition-colors ${openWhy === idx ? 'text-green-700 mb-2' : 'text-slate-700 group-hover:text-green-700'}`}>
                                            {item.title}
                                        </h4>
                                        
                                        <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${openWhy === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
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
                            onClick={() => onNavigate('service-financial-growth')}
                        >
                            <ArrowLeft size={16} /> Financial & Business Growth Consulting
                        </button>
                         <button 
                            className="flex items-center gap-2 text-[#2fa0d8] font-bold hover:text-[#0f2a4a] transition-colors text-sm"
                            onClick={() => onNavigate('service-cra')} 
                        >
                            CRA Audits & Appeals <ArrowRight size={16} />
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
                                            link === "HST, Payroll & WSIB" 
                                            ? "bg-white text-[#0f2a4a] shadow-md border-l-4 border-[#0f2a4a]" 
                                            : "text-slate-500 hover:bg-white hover:text-[#0f2a4a] hover:shadow-sm"
                                        }`}
                                        onClick={() => link !== "HST, Payroll & WSIB" && onNavigate('services')}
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

export default ServicePayroll;