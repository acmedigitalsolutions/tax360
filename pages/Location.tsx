import React from 'react';
import { MapPin, Map as MapIcon, Share2, Expand } from 'lucide-react';

const Location = () => {
  const locations = [
    {
      id: "01",
      city: "Mississauga",
      type: "(Head Office)",
      phone: "905-370-0360",
      delay: "delay-0"
    },
    {
      id: "02",
      city: "Caledon",
      type: "(Branch Office)",
      phone: "905-488-0700",
      delay: "delay-100"
    },
    {
      id: "03",
      city: "Brampton",
      type: "(Branch Office)",
      phone: "647-571-2601",
      delay: "delay-200"
    }
  ];

  return (
    <div className="font-sans text-slate-600 bg-white">
      {/* 1. Location Cards Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {locations.map((loc) => (
            <div 
              key={loc.id} 
              className="bg-white border border-slate-100 rounded-3xl p-10 relative overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex flex-col relative z-10 h-full justify-between min-h-[160px]">
                <div className="mb-4">
                   <div className="w-10 h-10 text-[#0ea5e9]">
                     <MapPin size={40} strokeWidth={1.5} />
                   </div>
                </div>
                <div>
                    <h3 className="text-3xl font-bold text-[#0f172a] mb-1">{loc.city}</h3>
                    <p className="text-slate-400 text-lg mb-2">{loc.type}</p>
                    <p className="text-slate-500 text-lg">{loc.phone}</p>
                </div>
              </div>
              
              {/* Large Background Number */}
              <div className="absolute top-2 right-6 text-9xl font-thin text-slate-50 pointer-events-none select-none font-outline-2 transition-transform group-hover:scale-110 duration-500">
                {loc.id}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="bg-[#2c3e50] rounded-t-lg p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
                <div className="border-r border-slate-500 pr-3">
                    <MapIcon size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-sm leading-tight">Tax Pro 360 Locations</h3>
                    <p className="text-[10px] text-blue-200">This map was made with Google My Maps.</p>
                </div>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
                <Share2 size={18} className="hover:text-white cursor-pointer" />
                <Expand size={18} className="hover:text-white cursor-pointer" />
            </div>
        </div>
        
        <div className="w-full h-[500px] bg-slate-100 rounded-b-lg overflow-hidden shadow-lg border border-slate-200 border-t-0 relative">
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2891.7374092451556!2d-79.71537022326756!3d43.58399587110543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b417c8f2b7a9f%3A0x8e5f8f8f8f8f8f8f!2s204%20Queen%20St%20S%2C%20Mississauga%2C%20ON%20L5M%201L3!5e0!3m2!1sen!2sca!4v1709500000000!5m2!1sen!2sca" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Tax Pro 360 Head Office Map"
            ></iframe>
             {/* Note: This is a standard Google Maps embed centered on the head office. 
                 To replicate the exact "My Maps" with multiple pins seen in the screenshot, 
                 one would typically need to create a custom map in Google My Maps and embed that specific ID. 
                 Since that ID is specific to the original owner's account, this standard map serves as the functional placeholder. */}
        </div>
      </section>

       <style>{`
        .font-outline-2 {
            -webkit-text-stroke: 1px #e2e8f0;
            color: transparent;
        }
      `}</style>
    </div>
  );
};

export default Location;