import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, ChevronRight, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { PageView } from '../types';

interface ServiceDetailProps {
  onNavigate: (view: PageView) => void;
}

const ServiceCRA: React.FC<ServiceDetailProps> = ({ onNavigate }) => {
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
        title: "Audit Preparation & Representation", 
        desc: "Acting as your authorized representative to manage all CRA communication on your behalf. We prepare and organize all necessary documentation, answer auditor questions, and ensure your rights are protected throughout the process." 
    },
    { 
        title: "Document Review & Organization", 
        desc: "Thoroughly reviewing your financial records to ensure they are complete and accurate before submission to the CRA. This proactive step helps identify potential issues early and minimizes the risk of reassessment." 
    },
    { 
        title: "Tax Reassessments", 
        desc: "Analyzing CRA reassessments to determine their validity. If the CRA has incorrectly assessed your tax liability, we build a strong case to challenge the decision and reduce the amount owing." 
    },
    { 
        title: "Notice of Objection (Appeals)", 
        desc: "Preparing and filing formal Notices of Objection if you disagree with a CRA assessment. We handle the entire appeals process, presenting legal and factual arguments to support your position." 
    },
    { 
        title: "Negotiations with CRA", 
        desc: "Negotiating payment plans and settlements with CRA collections officers. We work to find a manageable solution that allows you to address tax debts without crippling your financial stability." 
    },
    { 
        title: "Voluntary Disclosures", 
        desc: "Guiding you through the Voluntary Disclosures Program (VDP) to correct past errors or omissions. This can often result in reduced penalties and interest if you come forward before the CRA initiates an audit." 
    },
    { 
        title: "Strategic Tax Advice", 
        desc: "Providing ongoing advice to structure your affairs in a tax-efficient manner. We help you stay compliant with changing tax laws to avoid future audits and disputes." 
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
                    alt="CRA Audits" 
                    className="w-full h-full object-cover"
                />
                {/* Overlay Text "AUDIT" mimicking screenshot */}
                 <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <h1 className="text-6xl md:text-8xl font-black text-white/20 tracking-widest uppercase select-none">AUDIT</h1>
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
                        CRA Audits & Appeals
                    </h2>
                    
                    <div className="space-y-6 text-slate-500 leading-relaxed mb-12">
                        <p>
                            Dealing with the Canada Revenue Agency (CRA) can be intimidating—especially if you’ve been selected for an audit or need to challenge a tax decision. At Tax Pro 360, we provide expert guidance and representation to protect your rights, minimize financial risk, and ensure fair treatment during CRA audits and appeals.
                        </p>
                        <p>
                            An audit doesn’t always mean wrongdoing, but it requires careful handling, accurate documentation, and strong communication with CRA officers. With over 10 years of tax and financial consulting experience, our team has successfully supported individuals, businesses, and corporations through audits, reassessments, and appeals. Our approach is proactive and strategic—we analyze your situation, prepare your case thoroughly, and negotiate on your behalf to achieve the best possible outcome.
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
                            onClick={() => onNavigate('service-payroll')}
                        >
                            <ArrowLeft size={16} /> HST, Payroll & WSIB
                        </button>
                         <button 
                            className="flex items-center gap-2 text-[#2fa0d8] font-bold hover:text-[#0f2a4a] transition-colors text-sm"
                            onClick={() => onNavigate('service-rental-rebates')} 
                        >
                            Rental Property HST Rebates <ArrowRight size={16} />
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
                                            link === "CRA Audits & Appeals" 
                                            ? "bg-white text-[#0f2a4a] shadow-md border-l-4 border-[#0f2a4a]" 
                                            : "text-slate-500 hover:bg-white hover:text-[#0f2a4a] hover:shadow-sm"
                                        }`}
                                        onClick={() => link !== "CRA Audits & Appeals" && onNavigate('services')}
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

export default ServiceCRA;