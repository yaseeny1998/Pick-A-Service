import React, { useState } from 'react';
import { 
  AppWindow, 
  Bug, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  Users, 
  Calendar, 
  Clock, 
  Building, 
  Home,
  CheckCircle2,
  ArrowRight,
  Building2
} from 'lucide-react';

interface ServiceStep {
  text: string;
}

interface ServiceData {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  steps: ServiceStep[];
  stats: {
    rating: string;
    ratingCount: string;
    providers: string;
    customers: string;
  };
}

const servicesData: ServiceData[] = [
  {
    id: 'glass',
    title: "Glass Cleaning Service",
    icon: <AppWindow className="h-6 w-6" />,
    description: "Professional glass cleaning for pristine visibility.",
    steps: [
      { text: "Professional assessment of glass surfaces to determine the best cleaning approach (rope access vs scaffolding)." },
      { text: "Thorough cleaning using specialized eco-friendly solutions to remove hard water stains and grime." },
      { text: "Final squeegee polish for a streak-free finish, with price confirmed after initial scope inspection." }
    ],
    stats: {
      rating: "4.9/5",
      ratingCount: "4 Ratings",
      providers: "50+",
      customers: "140"
    }
  },
  {
    id: 'facade',
    title: "Facade Cleaning",
    icon: <Building2 className="h-6 w-6" />,
    description: "Restore your building's exterior beauty and integrity.",
    steps: [
      { text: "Detailed inspection of facade material (ACP, Stone, Glazing) to select safe cleaning agents." },
      { text: "Application of specialized soft-wash or pressure washing techniques to remove deep-seated pollution." },
      { text: "Final protective coating application to repel dust and water, extending the facade's lifespan." }
    ],
    stats: {
      rating: "4.8/5",
      ratingCount: "850 Ratings",
      providers: "40+",
      customers: "3200"
    }
  },
  {
    id: 'pest',
    title: "Pest Control Services",
    icon: <Bug className="h-6 w-6" />,
    description: "Complete eradication of pests using safe methods.",
    steps: [
      { text: "Comprehensive inspection to identify nesting areas for cockroaches, bedbugs, termites, and rodents." },
      { text: "Application of government-approved, odorless, and pet-safe gels or sprays by certified professionals." },
      { text: "Transparent pricing provided upfront based on infestation level and property size before service begins." }
    ],
    stats: {
      rating: "4.9/5",
      ratingCount: "3145 Ratings",
      providers: "50+",
      customers: "6197"
    }
  }
];

export const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(servicesData[0].id);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [propertyType, setPropertyType] = useState('residential');

  const activeService = servicesData.find(s => s.id === activeTab) || servicesData[0];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-base font-semibold text-brand-600 tracking-wide uppercase">Our Expertise</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Choose Your Service
          </p>
        </div>

        {/* Service Selection Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {servicesData.map((service) => (
            <button
              key={service.id}
              onClick={() => setActiveTab(service.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === service.id
                  ? 'bg-brand-600 text-white shadow-lg scale-105'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {service.icon}
              {service.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Left Column: Details & How it Works */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* How it Works Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4">
                How it Works?
              </h3>
              
              <div className="space-y-8">
                {activeService.steps.map((step, index) => (
                  <div key={index} className="flex items-start md:items-center gap-4 group">
                    <div className="flex-shrink-0 relative">
                        <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center border border-brand-100 group-hover:bg-brand-600 group-hover:border-brand-600 transition-colors duration-300">
                           <CheckCircle2 className="h-6 w-6 text-brand-600 group-hover:text-white transition-colors duration-300" />
                        </div>
                        {index !== activeService.steps.length - 1 && (
                            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-slate-200 md:hidden"></div>
                        )}
                    </div>
                    <div className="hidden md:block text-slate-300">
                        <ArrowRight className="h-5 w-5" />
                    </div>
                    <div className="flex-1 bg-slate-50 p-4 rounded-xl border border-slate-100 group-hover:border-brand-200 transition-colors">
                      <p className="text-slate-700 font-medium leading-relaxed">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Rating */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-center hover:shadow-md transition-shadow">
                <div className="flex justify-center mb-3">
                  <Star className="h-8 w-8 text-yellow-400 fill-current" />
                </div>
                <div className="text-2xl font-bold text-slate-900">{activeService.stats.rating}</div>
                <div className="text-sm text-slate-500 mt-1">{activeService.stats.ratingCount}</div>
                <div className="text-xs text-brand-600 mt-2 font-medium">Average rating from customers</div>
              </div>

              {/* Providers */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-center hover:shadow-md transition-shadow">
                <div className="flex justify-center mb-3">
                  <ShieldCheck className="h-8 w-8 text-green-500" />
                </div>
                <div className="text-2xl font-bold text-slate-900">{activeService.stats.providers}</div>
                <div className="text-sm text-slate-500 mt-1">Verified Experts</div>
                <div className="text-xs text-brand-600 mt-2 font-medium">Background verified providers</div>
              </div>

              {/* Customers */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-center hover:shadow-md transition-shadow">
                <div className="flex justify-center mb-3">
                  <Users className="h-8 w-8 text-blue-500" />
                </div>
                <div className="text-2xl font-bold text-slate-900">{activeService.stats.customers}</div>
                <div className="text-sm text-slate-500 mt-1">Happy Customers</div>
                <div className="text-xs text-brand-600 mt-2 font-medium">Verified Clients</div>
              </div>
            </div>

          </div>

          {/* Right Column: Booking Block */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden sticky top-24">
              <div className="bg-brand-600 p-6 text-white">
                <h3 className="text-xl font-bold">Book {activeService.title}</h3>
                <p className="text-brand-100 text-sm mt-1">Schedule your expert service now</p>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Property Type */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">Property Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setPropertyType('residential')}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                        propertyType === 'residential' 
                          ? 'border-brand-600 bg-brand-50 text-brand-700' 
                          : 'border-slate-200 hover:border-brand-200 text-slate-600'
                      }`}
                    >
                      <Home className="h-6 w-6 mb-1" />
                      <span className="text-xs font-bold">Residential</span>
                    </button>
                    <button
                      onClick={() => setPropertyType('commercial')}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                        propertyType === 'commercial' 
                          ? 'border-brand-600 bg-brand-50 text-brand-700' 
                          : 'border-slate-200 hover:border-brand-200 text-slate-600'
                      }`}
                    >
                      <Building className="h-6 w-6 mb-1" />
                      <span className="text-xs font-bold">Commercial</span>
                    </button>
                  </div>
                </div>

                {/* Date Selection */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Select Date</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-brand-500 focus:border-brand-500 sm:text-sm text-slate-900"
                    />
                  </div>
                </div>

                {/* Time Selection */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Select Time</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Clock className="h-5 w-5 text-slate-400" />
                    </div>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-brand-500 focus:border-brand-500 sm:text-sm text-slate-900"
                    >
                      <option value="">Select a slot</option>
                      <option value="09:00">09:00 AM - 11:00 AM</option>
                      <option value="11:00">11:00 AM - 01:00 PM</option>
                      <option value="14:00">02:00 PM - 04:00 PM</option>
                      <option value="16:00">04:00 PM - 06:00 PM</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                    <div className="text-xs text-slate-500 mb-4 text-center">
                        Final quote will be provided after inspection.
                    </div>
                    <button className="w-full flex justify-center items-center px-6 py-4 border border-transparent rounded-xl shadow-lg text-base font-bold text-white bg-brand-600 hover:bg-brand-700 transition-all hover:scale-[1.02]">
                        Book Inspection Now
                        <ChevronRight className="ml-2 h-5 w-5" />
                    </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
