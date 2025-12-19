import React, { useState } from 'react';
import { ArrowRight, ChevronRight, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { PageView } from '../types';

interface ServiceDetailProps {
  onNavigate: (view: PageView) => void;
}

const ServiceFinancialGrowth: React.FC<ServiceDetailProps> = ({ onNavigate }) => {
  const [openOffering, setOpenOffering] = useState<number | null>(0);

  const toggleOffering = (index: number) => {
    setOpenOffering(openOffering === index ? null : index);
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

  const offerings = [
    { 
        title: "Strategic Business Planning", 
        desc: "Developing short– and long–term plans to guide your business growth. We help you define clear objectives, analyze market conditions, and create actionable roadmaps to achieve your vision." 
    },
    { 
        title: "Financial Forecasting & Analysis", 
        desc: "Building robust financial models to predict future revenue, expenses, and cash flow. Our analysis helps you anticipate challenges and make informed decisions to ensure financial stability." 
    },
    { 
        title: "Profitability Improvement", 
        desc: "Analyzing your revenue streams and cost structures to identify areas for optimization. We implement strategies to reduce waste, improve margins, and maximize your bottom line." 
    },
    { 
        title: "Business Expansion & Investment Planning", 
        desc: "Assessing new market opportunities and scaling strategies. We assist in structuring investments and securing capital to support sustainable expansion efforts." 
    },
    { 
        title: "Operational Efficiency Consulting", 
        desc: "Streamlining your business processes and workflows. We identify bottlenecks and implement best practices to enhance productivity and reduce operational overhead." 
    },
    { 
        title: "Performance Metrics & Reporting", 
        desc: "Establishing Key Performance Indicators (KPIs) tailored to your business. We provide regular performance reports that offer deep insights into your business health and progress." 
    },
  ];

  return (
    <div className="font-sans text-slate-600 bg-white">
      {/* 1. Header/Hero Section */}
      <section className="bg-white pt-10 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-2xl overflow-hidden h-[400px] w-full shadow-lg group">
                <img 
                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1400&q=80" 
                    alt="Financial Growth Meeting" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/40 to-transparent flex items-center pl-12 md:pl-24">
                     <div className="border-l-4 border-[#0f2a4a] pl-6 py-2">
                        <h1 className="text-4xl md:text-6xl font-thin text-[#0f2a4a] uppercase tracking-tighter">
                            Business <br/><span className="font-bold">Growth</span>
                        </h1>
                        <button className="mt-6 border border-[#0f2a4a] text-[#0f2a4a] px-6 py-2 uppercase text-xs font-bold hover:bg-[#0f2a4a] hover:text-white transition-colors">
                            Contact Us
                        </button>
                     </div>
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
                        Financial & Business Growth Consulting
                    </h2>
                    
                    <div className="space-y-6 text-slate-500 leading-relaxed mb-12">
                        <p>
                            At Tax Pro 360, we go beyond numbers — we help you build, grow, and sustain a successful business. Our Financial & Business Growth Consulting services are designed to empower entrepreneurs and business owners with the strategic insights, tools, and financial expertise they need to achieve sustainable growth.
                        </p>
                        <p>
                            Whether you’re a start-up seeking direction or an established company looking to expand, we provide end-to-end consulting that drives profitability and efficiency. We analyze your business operations, identify growth opportunities, and create tailored financial strategies that align with your goals. From budgeting and forecasting to investment planning and performance tracking, our experts ensure your business stays on the right financial path.
                        </p>
                    </div>

                    <h3 className="text-2xl font-bold text-[#0f2a4a] mb-6">Our Key Offerings:</h3>
                    
                    <div className="space-y-2 mb-16">
                        {offerings.map((item, idx) => (
                            <div 
                                key={idx} 
                                className={`transition-all duration-300 border-b border-slate-100 last:border-0 ${openOffering === idx ? 'pb-4 pt-2' : 'py-3'}`}
                            >
                                <button 
                                    onClick={() => toggleOffering(idx)}
                                    className="flex gap-4 w-full text-left group focus:outline-none items-start"
                                >
                                    <div className="flex-shrink-0 mt-1.5">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white transition-colors duration-300 ${openOffering === idx ? 'bg-[#0f2a4a]' : 'bg-[#2fa0d8] group-hover:bg-[#0f2a4a]'}`}>
                                            <ArrowRight size={10} className={`transition-transform duration-300 ${openOffering === idx ? 'rotate-90' : '-rotate-45'}`} />
                                        </div>
                                    </div>
                                    <div className="flex-grow">
                                        <h4 className={`font-bold text-lg leading-tight transition-colors ${openOffering === idx ? 'text-[#0f2a4a] mb-2' : 'text-slate-700 group-hover:text-[#0f2a4a]'}`}>
                                            {item.title}
                                        </h4>
                                        
                                        <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${openOffering === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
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

                    <div className="flex justify-end pt-8 border-t border-slate-100">
                        <button 
                            className="flex items-center gap-2 text-[#2fa0d8] font-bold hover:text-[#0f2a4a] transition-colors"
                            onClick={() => onNavigate('services')}
                        >
                            HST, Payroll & WSIB <ArrowRight size={16} />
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
                                            link === "Financial & Business Growth Consulting" 
                                            ? "bg-white text-[#0f2a4a] shadow-md border-l-4 border-[#0f2a4a]" 
                                            : "text-slate-500 hover:bg-white hover:text-[#0f2a4a] hover:shadow-sm"
                                        }`}
                                        onClick={() => link !== "Financial & Business Growth Consulting" && onNavigate('services')}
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

export default ServiceFinancialGrowth;