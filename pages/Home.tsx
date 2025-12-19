import React from 'react';
import { ArrowRight, FileText, Building2, PieChart, Home as HomeIcon, ShieldCheck, DollarSign, Users, Briefcase, ChevronDown, ChevronRight, CheckCircle2, Star, Quote, Calendar, Plus } from 'lucide-react';
import { PageView } from '../types';

interface HomeProps {
  onNavigate: (view: PageView) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const services = [
    {
      icon: <FileText size={24} />,
      title: "Corporate & Personal Tax Returns",
      description: "Accurate and timely filing to minimize taxes and maximize your returns.",
      view: 'service-tax-returns' as PageView
    },
    {
      icon: <PieChart size={24} />,
      title: "Incorporation & Registration",
      description: "Helping you set up and register your business the right way from day one.",
      view: 'service-incorporation' as PageView
    },
    {
      icon: <Briefcase size={24} />,
      title: "Business Plans & Projections",
      description: "Strategic planning and forecasting to guide growth and attract investors.",
      view: 'service-business-plans' as PageView
    },
    {
      icon: <HomeIcon size={24} />,
      title: "Rental Property HST Rebates",
      description: "Assistance in claiming eligible HST rebates for rental and investment properties.",
      view: 'service-rental-rebates' as PageView
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "CRA Audits & Appeals",
      description: "Professional support to represent you and resolve issues with the CRA.",
      view: 'service-cra' as PageView
    },
    {
      icon: <DollarSign size={24} />,
      title: "Loans & Mortgages",
      description: "Guidance and connections to secure the right financing for your needs.",
      view: 'service-loans-mortgages' as PageView
    },
    {
      icon: <Plus size={24} />,
      title: "HST, Payroll & WSIB",
      description: "Complete compliance and management of your tax remittances, payroll, and WSIB filings.",
      view: 'service-payroll' as PageView
    },
    {
      icon: <FileText size={24} />,
      title: "Estate Planning",
      description: "Helping you secure your legacy with personalized estate strategies that protect your assets.",
      view: 'service-estate-planning' as PageView
    },
    {
      icon: <PieChart size={24} />,
      title: "Financial & Business Growth Consulting",
      description: "Empowering businesses with strategic financial insights and customized growth plans.",
      view: 'service-financial-growth' as PageView
    }
  ];

  const faqs = [
    "What services does Tax360 Advisors offer?",
    "Who can benefit from your services?",
    "How do I book a consultation?",
    "What industries do you specialize in?",
    "Do you provide tax planning for both individuals and businesses?",
    "How do you ensure accuracy in bookkeeping and accounting?"
  ];

  const blogPosts = [
    {
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Cash Flow Management and Budgeting",
      date: "July 3, 2024"
    },
    {
      image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Corporate Tax Planning and Compliance",
      date: "July 3, 2024"
    },
    {
      image: "https://images.unsplash.com/photo-1664575602276-acd073f104c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Implementing Robust Risk Management Framework",
      date: "July 4, 2024"
    }
  ];

  return (
    <div className="flex flex-col font-sans text-slate-600">
      
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center text-white overflow-hidden bg-[#0f2a4a]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Tax and Financial Growth" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f2a4a] via-[#0f2a4a]/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-widest uppercase mb-4 text-blue-400">Tax360 Advisors</p>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8 text-white">
              Guiding You to <br/>Smarter Finances
            </h1>
            <button 
              onClick={() => onNavigate('services')}
              className="group bg-[#2563eb] hover:bg-blue-600 text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider transition-all shadow-lg flex items-center gap-2 w-fit"
            >
              View Services <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-3">Our Expertise</p>
            <h2 className="text-4xl font-bold text-[#0f2a4a]">Our Services Includes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded shadow-sm border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1 duration-300 group">
                <div className="w-12 h-1 bg-slate-100 text-[#0f2a4a] rounded flex items-center justify-center mb-6 group-hover:bg-[#0f2a4a] group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0f2a4a] mb-4 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                <p className="text-slate-500 text-base mb-6 leading-relaxed min-h-[40px]">{service.description}</p>
                <button 
                  onClick={() => onNavigate(service.view)}
                  className="text-slate-500 text-xs font-bold uppercase border border-slate-200 rounded-full px-4 py-2 hover:bg-[#0f2a4a] hover:text-white hover:border-[#0f2a4a] transition-all flex items-center gap-2 w-fit"
                >
                  Read More <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button 
               onClick={() => onNavigate('services')}
               className="bg-[#0f2a4a] text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-blue-900 transition-colors shadow-lg"
            >
              View All Services +
            </button>
          </div>
        </div>
      </section>

      {/* About Section - "Building Your Future with Sound Financials" */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Image Collage */}
            <div className="lg:w-1/2 relative">
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="space-y-4 pt-12">
                    <img src="https://plus.unsplash.com/premium_photo-1661301068549-260aa4c7bb74?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0" alt="Detailed Tax Planning" className="rounded shadow-lg w-full h-48 object-cover" />
                    <img src="https://images.unsplash.com/photo-1709880945165-d2208c6ad2ec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0" alt="Professional Consultation" className="rounded shadow-lg w-full h-48 object-cover" />
                </div>
                <div className="space-y-4">
                    <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=90" alt="Professional Tax Advisor" className="rounded shadow-lg w-full h-64 object-cover object-top" />
                    <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=90" alt="Consulting" className="rounded shadow-lg w-full h-64 object-cover" />
                </div>
              </div>
              <div className="absolute -left-20 top-20 w-full h-full bg-blue-50 rounded-full -z-0 opacity-50 blur-3xl"></div>
            </div>

            {/* Content */}
            <div className="lg:w-1/2">
              <p className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-3">About Us</p>
              <h2 className="text-4xl font-bold text-[#0f2a4a] mb-6 leading-tight">
                Building Your Future <br/>with Sound Financials
              </h2>
              <p className="text-slate-500 mb-6 leading-relaxed text-base">
                At Tax360 Advisors, we specialize in providing professional accounting, tax, and business consulting services tailored to your unique needs. Founded by an expert with over 10 years of experience in financial management, accounting, and business consulting, we are committed to delivering accurate, reliable, and personalized solutions.
              </p>
              
              <ul className="space-y-4 mb-8">
                {['Experience You Can Trust', 'Reliable & Accurate Services', 'Client-Focused Approach'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-700 font-medium text-base">
                    <CheckCircle2 size={18} className="text-[#0ea5e9] fill-blue-50" />
                    {item}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => onNavigate('about')}
                className="bg-[#0f2a4a] text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-blue-900 transition-colors shadow-md"
              >
                Know More +
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Blue Bar */}
      <section className="bg-[#0f2a4a] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center justify-between mb-12">
                <div className="mb-6 lg:mb-0">
                    <p className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-2">Why Us</p>
                    <h2 className="text-3xl font-bold">Why Choose Tax360 Advisors</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full lg:w-auto">
                    <div className="flex flex-col items-center lg:items-start">
                         <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-3">
                            <Users size={24} className="text-blue-400" />
                         </div>
                         <h4 className="text-4xl font-bold">4.9+</h4>
                         <p className="text-sm text-blue-200">Service Rating</p>
                    </div>
                    <div className="flex flex-col items-center lg:items-start">
                         <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-3">
                            <Star size={24} className="text-blue-400" />
                         </div>
                         <h4 className="text-4xl font-bold">100+</h4>
                         <p className="text-sm text-blue-200">Satisfied Clients</p>
                    </div>
                    <div className="flex flex-col items-center lg:items-start">
                         <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-3">
                            <CheckCircle2 size={24} className="text-blue-400" />
                         </div>
                         <h4 className="text-4xl font-bold">100%</h4>
                         <p className="text-sm text-blue-200">Efficiency Focus</p>
                    </div>
                    <div className="flex flex-col items-center lg:items-start">
                         <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-3">
                            <Briefcase size={24} className="text-blue-400" />
                         </div>
                         <h4 className="text-4xl font-bold">80+</h4>
                         <p className="text-sm text-blue-200">Collective Value</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#1e293b] py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
            <Quote size={200} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-12">
            <p className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-2">Testimonials</p>
            <h2 className="text-3xl font-bold">What our clients say?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-[#0f172a] p-8 rounded border border-slate-700 relative">
                <Quote size={32} className="text-blue-500 mb-4 opacity-50" />
                <p className="text-slate-300 mb-6 italic text-base leading-relaxed">
                   "Tax360 Advisors has completely transformed the way I handle my business finances. Their expertise and personalized service are unmatched!"
                </p>
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <span className="text-[#0f2a4a] font-bold text-sm">JD</span>
                    </div>
                    <div>
                        <h4 className="font-bold text-base">John D.</h4>
                        <p className="text-sm text-slate-500">Real Estate Broker</p>
                    </div>
                </div>
             </div>
             <div className="bg-[#0f172a] p-8 rounded border border-slate-700 relative">
                <Quote size={32} className="text-blue-500 mb-4 opacity-50" />
                <p className="text-slate-300 mb-6 italic text-base leading-relaxed">
                   "The team at Tax360 Advisors guided me through tax planning and bookkeeping with ease. Highly professional and reliable."
                </p>
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <span className="text-[#0f2a4a] font-bold text-sm">SM</span>
                    </div>
                    <div>
                        <h4 className="font-bold text-base">Sarah M.</h4>
                        <p className="text-sm text-slate-500">Restaurant Owner</p>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <p className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-2">Frequently Asked</p>
                <h2 className="text-3xl font-bold text-[#0f2a4a]">What You Need to Know</h2>
            </div>
            
            <div className="space-y-4">
                {faqs.map((q, i) => (
                    <div key={i} className="border-b border-slate-100 last:border-0">
                        <button 
                            onClick={() => toggleFaq(i)}
                            className="w-full py-4 flex items-center justify-between text-left focus:outline-none"
                        >
                            <span className={`text-base font-bold ${openFaq === i ? 'text-blue-600' : 'text-[#0f2a4a]'}`}>
                                {openFaq === i ? <span className="mr-2 text-blue-500">▼</span> : <span className="mr-2 text-blue-500">►</span>} 
                                {q}
                            </span>
                        </button>
                        {openFaq === i && (
                            <div className="pb-6 pl-6 pr-4">
                                <p className="text-slate-500 text-base leading-relaxed">
                                    We provide a full range of accounting, tax, bookkeeping, payroll, and business consulting services, including industry-specific solutions for real estate, retail, restaurants, healthcare, IT, construction, and more.
                                </p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-12">
                <p className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-2">Our Blog</p>
                <h2 className="text-3xl font-bold text-[#0f2a4a]">Explore Featured <br/>News and Insights</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {blogPosts.map((post, i) => (
                    <div key={i} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                        <div className="h-48 overflow-hidden">
                            <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                        </div>
                        <div className="p-6">
                            <div className="flex items-center gap-4 mb-3 text-xs uppercase font-bold text-slate-400">
                                <span>Tax360 Advisors</span>
                                <span>•</span>
                                <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                            </div>
                            <h3 className="text-xl font-bold text-[#0f2a4a] mb-4 leading-snug">{post.title}</h3>
                            <button className="text-xs font-bold uppercase border border-slate-200 rounded-full px-4 py-2 hover:bg-[#0f2a4a] hover:text-white transition-colors">
                                Read More
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};

export default Home;