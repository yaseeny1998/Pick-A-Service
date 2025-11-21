import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Facility Manager",
    company: "TechSolutions Hyderabad",
    quote: "Pick A Service transformed the look of our corporate headquarters. The glass facade is spotless! Highly recommend their professional team for high-rise maintenance.",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 2,
    name: "Priya Reddy",
    role: "Association President",
    company: "Manjeer Trinity Residents",
    quote: "Professional team, extremely safety conscious, and excellent results for our high-rise apartment complex. The difference is night and day.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 3,
    name: "Ahmed Khan",
    role: "Property Manager",
    company: "KPHB Commercial Complex",
    quote: "Reliable monthly service. They are always on time and do a thorough job. Their team is courteous and efficient with the scheduling.",
    image: "https://randomuser.me/api/portraits/men/67.jpg"
  },
  {
    id: 4,
    name: "Sneha Gupta",
    role: "Operations Head",
    company: "Cyber Towers IT Park",
    quote: "We've tried several services, but Pick A Service stands out for their attention to detail and safety standards on the higher floors.",
    image: "https://randomuser.me/api/portraits/women/22.jpg"
  }
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        next();
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  return (
    <section id="testimonials" className="py-20 bg-white overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#f0f9ff_1px,transparent_1px)] [background-size:20px_20px] opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-brand-600 tracking-wide uppercase">Happy Clients</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            What People Say About Us
          </p>
        </div>

        <div className="max-w-4xl mx-auto" onMouseEnter={() => setIsAutoPlaying(false)} onMouseLeave={() => setIsAutoPlaying(true)}>
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-slate-100 relative">
            <Quote className="h-16 w-16 text-brand-100 absolute top-6 left-6 transform -scale-x-100" />
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 mb-6 rounded-full p-1 bg-gradient-to-tr from-brand-300 to-brand-600">
                <img 
                  src={testimonials[currentIndex].image} 
                  alt={testimonials[currentIndex].name}
                  className="w-full h-full rounded-full object-cover border-4 border-white"
                />
              </div>

              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <blockquote className="text-xl md:text-2xl font-medium text-slate-700 mb-8 italic leading-relaxed">
                "{testimonials[currentIndex].quote}"
              </blockquote>
              
              <div>
                <div className="font-bold text-slate-900 text-lg">{testimonials[currentIndex].name}</div>
                <div className="text-brand-600 font-medium text-sm">
                  {testimonials[currentIndex].role} • {testimonials[currentIndex].company}
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button 
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white border border-slate-200 text-slate-400 hover:text-brand-600 hover:border-brand-200 hover:shadow-lg transition-all hidden md:block"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button 
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white border border-slate-200 text-slate-400 hover:text-brand-600 hover:border-brand-200 hover:shadow-lg transition-all hidden md:block"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
          
          {/* Mobile Controls & Dots */}
          <div className="mt-8 flex flex-col items-center gap-6">
             <div className="flex md:hidden gap-4">
                <button onClick={prev} className="p-2 rounded-full bg-white border border-slate-200 shadow-sm"><ChevronLeft className="h-5 w-5 text-slate-600" /></button>
                <button onClick={next} className="p-2 rounded-full bg-white border border-slate-200 shadow-sm"><ChevronRight className="h-5 w-5 text-slate-600" /></button>
             </div>

             <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                            idx === currentIndex ? 'bg-brand-600 w-8' : 'bg-slate-300 w-2'
                        }`}
                        aria-label={`Go to testimonial ${idx + 1}`}
                    />
                ))}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};