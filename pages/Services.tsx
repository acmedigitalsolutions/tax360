import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageView } from '../types';

interface ServicesProps {
  onNavigate?: (view: PageView) => void;
}

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const services = [
    {
      id: 1,
      title: "Financial & Business Growth Consulting",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "At Tax Pro 360, we go beyond numbers — we assist in strategic planning to ensure sustainable growth and long-term success for your enterprise. We act as your strategic partners to identify opportunities, optimize performance, and drive expansion.",
      action: () => onNavigate && onNavigate('service-financial-growth')
    },
    {
      id: 2,
      title: "HST, Payroll & WSIB",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Staying compliant with HST, payroll, and WSIB requirements is critical for business continuity. We handle the complex calculations and timely filings so you can focus on your core business without worrying about penalties.",
      action: () => onNavigate && onNavigate('service-payroll')
    },
    {
      id: 3,
      title: "CRA Audits & Appeals",
      image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Dealing with the Canada Revenue Agency (CRA) can be intimidating—especially if you're audited. We provide professional representation to guide you through reviews, resolve disputes, and minimize potential liabilities.",
      action: () => onNavigate && onNavigate('service-cra')
    },
    {
      id: 4,
      title: "Rental Property HST Rebates",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "If you’ve recently purchased, built, or substantially renovated a new residential rental property, you may be eligible for significant HST rebates. We help investors navigate the regulations to claim maximum returns.",
      action: () => onNavigate && onNavigate('service-rental-rebates')
    },
    {
      id: 5,
      title: "Loans & Mortgages",
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Securing the right financing is a critical step in growing your wealth or business. We connect you with top lenders and help prepare the robust financial documentation needed to ensure your loan approval.",
      action: () => onNavigate && onNavigate('service-loans-mortgages')
    },
    {
      id: 6,
      title: "Business Plans & Projections",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "A strong business plan is more than just a document—it’s the roadmap to your success. We create detailed financial projections and strategic plans that help you attract investors and secure bank financing.",
      action: () => onNavigate && onNavigate('service-business-plans')
    },
    {
      id: 7,
      title: "Incorporation & Registration",
      image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Starting a business is an exciting journey—but it also comes with important legal structures. We guide you through the incorporation process to protect your personal assets and optimize your tax position from day one.",
      action: () => onNavigate && onNavigate('service-incorporation')
    },
    {
      id: 8,
      title: "Corporate & Personal Tax Returns",
      image: "https://images.unsplash.com/photo-1611095790444-1dfa35e37b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "At Tax Pro 360, we understand that filing tax returns is about more than compliance. We work diligently to identify all eligible deductions and credits, maximizing your refunds and minimizing your tax burden efficiently.",
      action: () => onNavigate && onNavigate('service-tax-returns')
    },
    {
      id: 9,
      title: "Estate Planning",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "At Tax Pro 360, we understand that estate planning is more than just a will. We help you structure your assets to ensure your legacy is preserved, taxes are minimized, and your wealth is passed on according to your wishes.",
      action: () => onNavigate && onNavigate('service-estate-planning')
    }
  ];

  return (
    <div className="font-sans text-slate-600 bg-slate-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-[#0f2a4a] text-white py-20 relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border-8 border-white"></div>
            <div className="absolute top-1/2 left-10 w-24 h-24 rounded-full bg-blue-500 blur-xl"></div>
         </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <span className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-3 block">What We Do</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Professional Services</h1>
            <p className="text-slate-300 max-w-2xl mx-auto text-xl leading-relaxed">
                Comprehensive financial solutions tailored to your business and personal needs. From tax planning to business growth, we are your partners in success.
            </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service) => (
                    <div 
                      key={service.id} 
                      onClick={() => service.action ? service.action() : {}}
                      className={`bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 flex flex-col group h-full ${service.action ? 'cursor-pointer' : ''}`}
                    >
                        {/* Image Container */}
                        <div className="h-56 overflow-hidden relative">
                            <img 
                                src={service.image} 
                                alt={service.title} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-[#0f2a4a]/0 group-hover:bg-[#0f2a4a]/20 transition-colors duration-300"></div>
                        </div>
                        
                        {/* Content */}
                        <div className="p-8 flex flex-col flex-grow text-center">
                            <h3 className="text-2xl font-bold text-[#0f2a4a] mb-4 group-hover:text-blue-600 transition-colors">
                                {service.title}
                            </h3>
                            <div className="w-12 h-1 bg-blue-500 mx-auto mb-6 rounded-full opacity-50"></div>
                            <p className="text-slate-500 text-base leading-relaxed mb-6 flex-grow">
                                {service.description}
                            </p>
                            
                            {service.action && (
                                <div className="mt-4 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-blue-600 text-sm font-bold uppercase flex items-center gap-2">
                                        Learn More <ArrowRight size={14} />
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-20 text-center">
                <p className="text-slate-500 mb-6 font-medium text-lg">Looking for a custom solution for your business?</p>
                <button className="bg-[#0f2a4a] text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-blue-900 transition-colors shadow-lg flex items-center gap-2 mx-auto">
                    Contact Us Today <ArrowRight size={16} />
                </button>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Services;