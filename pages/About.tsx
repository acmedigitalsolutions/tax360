import React from 'react';
import { ArrowRight, CheckCircle2, Quote } from 'lucide-react';

const About = () => {
  return (
    <div className="font-sans text-slate-600">
      {/* 1. Header Section with Wave */}
      <section className="relative bg-white pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-10">
           <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-auto text-blue-900" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,197.3C1248,213,1344,203,1392,197.3L1440,192" />
           </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between">
          <div className="max-w-3xl">
            <span className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-4 block">About Us</span>
            <h1 className="text-5xl md:text-6xl font-bold text-[#0f2a4a] leading-tight mb-2">
              Welcome to Tax Pro 360
            </h1>
            <h2 className="text-4xl md:text-5xl font-light text-blue-400 mb-8 leading-tight">
              Expert Solutions for Every Industry
            </h2>
          </div>
          <div className="mt-8 md:mt-0">
             <button className="bg-[#0f2a4a] text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-blue-900 transition-colors shadow-lg flex items-center gap-2">
                Contact Us <ArrowRight size={18} />
             </button>
          </div>
        </div>
      </section>

      {/* 2. Your Trusted Partner Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
             <div className="lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-b-8 border-blue-400">
                  {/* UPDATED: Definitive high-quality partner-style professional image */}
                  <img 
                    src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=90" 
                    alt="Trusted Financial Partner" 
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/90 p-6 rounded-lg backdrop-blur-sm shadow-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full border-2 border-[#0f2a4a] flex items-center justify-center text-[#0f2a4a] font-bold">TP</div>
                        <span className="font-bold text-[#0f2a4a] text-xl">TAX<span className="text-blue-500">PRO</span>360</span>
                      </div>
                  </div>
                </div>
             </div>
             <div className="lg:w-1/2">
                <span className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-2 block">Tax Pro 360</span>
                <h2 className="text-4xl font-bold text-[#0f2a4a] mb-6 leading-tight">
                  Your Trusted Partner in Accounting and Business Consulting
                </h2>
                <p className="text-slate-500 mb-6 leading-relaxed text-base">
                  At Tax Pro 360, we believe that every individual and business deserves financial clarity, strategic guidance, and peace of mind. Founded by a seasoned professional with over 10 years of experience in accounting, tax, and business consulting, we are dedicated to providing services that are reliable, accurate, and personalized.
                </p>
                <p className="text-slate-500 leading-relaxed text-base">
                  Our mission is to simplify the complex world of finance, so you can focus on what matters most – growing your business and achieving your personal financial goals. Over the years, we have helped businesses across various industries navigate accounting challenges, optimize taxes, and make informed business decisions.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* 3. Who We Are Section - Dark Blue */}
      <section className="py-20 bg-[#2e4079] text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 w-1/2 h-full bg-[#364a8a] skew-x-12 transform translate-x-20 opacity-50 pointer-events-none"></div>

         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
               <div className="lg:w-1/2 order-2 lg:order-1">
                  <div className="relative border-8 border-white/10 rounded-lg overflow-hidden h-[500px]">
                      <img 
                        src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                        alt="Tax Professional Team" 
                        className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                      />
                  </div>
               </div>
               <div className="lg:w-1/2 order-1 lg:order-2">
                  <span className="text-blue-300 font-bold uppercase tracking-widest text-sm mb-2 block">About Us</span>
                  <h2 className="text-4xl font-bold mb-6">Who We Are</h2>
                  <p className="text-blue-100 mb-6 leading-relaxed text-base">
                    We are a team of dedicated accounting and business consulting professionals, each specializing in specific industries to ensure our clients receive the most relevant and effective guidance. From real estate professionals to restaurants, retail stores, trucking companies, doctors, IT professionals, rental property owners, and construction businesses, we tailor our services to the unique needs of every client.
                  </p>
                  <p className="text-blue-100 mb-8 leading-relaxed text-base">
                     At Tax Pro 360, we combine industry expertise, advanced technology, and a client-focused approach to deliver services that are both efficient and accurate. Our team is committed to understanding your business, your goals, and your challenges.
                  </p>
                  <button className="border border-white text-white px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-[#2e4079] transition-colors flex items-center gap-2 w-fit">
                    Contact Us <ArrowRight size={18} />
                  </button>
               </div>
            </div>
         </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="py-24 bg-slate-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-16">
               <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded shadow-sm border-l-4 border-blue-500 hover:shadow-lg transition-all">
                     <h3 className="font-bold text-[#0f2a4a] text-lg mb-2">Industry-Specific Expertise</h3>
                     <p className="text-base text-slate-500 leading-relaxed">Our professionals bring specialized knowledge to each sector, ensuring advice that is precise and relevant.</p>
                  </div>
                  <div className="bg-white p-6 rounded shadow-sm border-l-4 border-blue-500 hover:shadow-lg transition-all">
                     <h3 className="font-bold text-[#0f2a4a] text-lg mb-2">Client-Centric Approach</h3>
                     <p className="text-base text-slate-500 leading-relaxed">Your success is our top priority. We work closely with you, offering guidance and support every step of the way.</p>
                  </div>
                  <div className="bg-white p-6 rounded shadow-sm border-l-4 border-blue-500 hover:shadow-lg transition-all">
                     <h3 className="font-bold text-[#0f2a4a] text-lg mb-2">Customized Solutions</h3>
                     <p className="text-base text-slate-500 leading-relaxed">No two clients are the same. We provide tailored solutions to meet your specific financial and business needs.</p>
                  </div>
                  <div className="bg-white p-6 rounded shadow-sm border-l-4 border-blue-500 hover:shadow-lg transition-all">
                     <h3 className="font-bold text-[#0f2a4a] text-lg mb-2">Proven Track Record</h3>
                     <p className="text-base text-slate-500 leading-relaxed">With a decade of experience, we have consistently delivered results that help our clients save money and reduce risk.</p>
                  </div>
               </div>

               <div className="lg:w-1/2">
                  <span className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-2 block">Our Goals</span>
                  <h2 className="text-4xl font-bold text-[#0f2a4a] mb-8">Why Choose Tax Pro 360</h2>
                  
                  <div className="space-y-6">
                     {[
                        "To simplify accounting and financial management, making it easy for clients to understand and take control of their finances.",
                        "To optimize tax outcomes by maximizing efficiency and minimizing liabilities for both individuals and businesses.",
                        "To provide strategic business consulting that enables clients to grow, compete, and thrive in their industries.",
                        "To combine advanced technology with professional knowledge, ensuring accuracy, reliability, and efficiency in every service we deliver.",
                        "To establish long-term client relationships built on trust, transparency, and measurable results."
                     ].map((goal, i) => (
                        <div key={i} className="flex items-start gap-4">
                           <CheckCircle2 className="text-[#0f2a4a] flex-shrink-0 mt-1.5" size={24} />
                           <p className="text-slate-600 text-base leading-relaxed">{goal}</p>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* 5. Client Stories - Blue Gradient */}
      <section className="py-24 bg-gradient-to-r from-[#2e4079] to-[#1e3a8a] text-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 border-b border-white/20 pb-8 flex justify-between items-end">
               <div>
                 <span className="text-blue-300 font-bold uppercase tracking-widest text-sm mb-2 block">Client Stories</span>
                 <h2 className="text-4xl font-bold">What our clients say?</h2>
               </div>
               <div className="flex gap-2">
                  <div className="w-12 h-1 bg-white opacity-100 rounded-full"></div>
                  <div className="w-12 h-1 bg-white opacity-30 rounded-full"></div>
                  <div className="w-12 h-1 bg-white opacity-30 rounded-full"></div>
               </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-12">
               <div className="w-24 h-24 rounded-full bg-white p-1 flex-shrink-0">
                   <div className="w-full h-full rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" alt="Client" className="w-full h-full object-cover" />
                   </div>
               </div>
               <div className="relative flex-grow">
                  <Quote className="text-blue-400 absolute -top-6 -left-4 opacity-30" size={60} />
                  <p className="text-xl md:text-2xl italic font-light mb-6 leading-relaxed relative z-10">
                    "Tax Pro 360 has completely transformed the way I handle my business finances. Their expertise and personalized service are unmatched! I can finally focus on my core business knowing my accounting is in safe hands."
                  </p>
                  <div>
                     <h4 className="font-bold text-lg">John D.</h4>
                     <p className="text-blue-300 text-base">Real Estate Broker</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* 6. CTA Section */}
      <section className="py-24 bg-[#f8fafc]">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
               <span className="text-blue-500 font-bold uppercase tracking-widest text-sm mb-2 block">Book a Consultation Now!</span>
               <h2 className="text-4xl font-bold text-[#0f2a4a] leading-tight">
                  Guiding Your Finances, <br/>Growing Your Business
               </h2>
            </div>
            <div>
               <button className="bg-[#0f2a4a] text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-blue-900 transition-colors shadow-xl flex items-center gap-2">
                  Contact Us <ArrowRight size={20} />
               </button>
            </div>
         </div>
      </section>
    </div>
  );
};

export default About;