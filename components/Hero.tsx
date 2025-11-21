import React from 'react';
import { MapPin, Phone } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div id="home" className="relative bg-slate-900 pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://picsum.photos/1920/1080"
          alt="High rise building glass cleaning"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/30 mix-blend-multiply" />
      </div>

      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 flex flex-col justify-center min-h-[80vh]">
        <div className="md:w-2/3 lg:w-1/2">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight opacity-0 animate-fade-in-up">
            Crystal Clear Views <br />
            <span className="text-brand-500">Meticulous Care</span>
          </h1>
          <p className="mt-4 text-xl text-slate-300 mb-8 max-w-2xl opacity-0 animate-fade-in-up [animation-delay:200ms]">
            Professional glass and facade cleaning services in Hyderabad. 
            We specialize in high-rise maintenance using advanced techniques 
            and eco-friendly products for a streak-free shine.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12 opacity-0 animate-fade-in-scale [animation-delay:400ms]">
            <a 
              href="#consultation" 
              className="inline-flex justify-center items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-600 hover:bg-brand-700 md:text-lg transition-all shadow-lg hover:shadow-brand-500/30 animate-pulse-glow"
            >
              Get Free Consultation
            </a>
            <a 
              href="#services" 
              className="inline-flex justify-center items-center px-8 py-3 border border-slate-300 text-base font-medium rounded-md text-slate-200 bg-transparent hover:bg-white/10 md:text-lg transition-all backdrop-blur-sm"
            >
              Our Services
            </a>
          </div>

          <div className="border-t border-slate-700 pt-8 flex flex-col sm:flex-row gap-6 text-slate-400 opacity-0 animate-fade-in-up [animation-delay:600ms]">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-brand-500" />
              <span className="text-sm">Kukatpally, Hyderabad</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-brand-500" />
              <span className="text-sm">+91 90004 93321</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};