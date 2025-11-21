import React from 'react';
import { Building2, AppWindow, Sparkles, Warehouse } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      title: "Glass Cleaning",
      description: "Comprehensive cleaning for all types of glass surfaces, ensuring perfect transparency and shine.",
      icon: <AppWindow className="h-8 w-8 text-brand-600" />,
      // Natural clean glass view looking out to garden/nature
      img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Facade Cleaning",
      description: "Specialized exterior cleaning for building facades to remove pollution, dust, and weathering marks.",
      icon: <Building2 className="h-8 w-8 text-brand-600" />,
      // Modern glass facade
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Window Cleaning",
      description: "Interior and exterior window cleaning for residential and commercial properties.",
      icon: <Sparkles className="h-8 w-8 text-brand-600" />,
      // Professional cleaning window
      img: "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Property Services",
      description: "Complete maintenance solutions for corporate and residential building exteriors.",
      icon: <Warehouse className="h-8 w-8 text-brand-600" />,
      // Modern building complex
      img: "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-brand-600 tracking-wide uppercase">What We Do</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Professional Cleaning Solutions
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            From high-rise corporate towers to residential complexes, we have the expertise to handle it all.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="bg-brand-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};