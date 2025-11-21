import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section className="py-20 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative mb-12 lg:mb-0">
             <div className="absolute -inset-4 bg-brand-100 rounded-2xl transform rotate-2"></div>
             <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80" 
                alt="Pristine glass building interior" 
                loading="lazy"
                className="relative rounded-2xl shadow-2xl w-full h-full object-cover"
             />
          </div>
          
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">
              Cleaning Services For Glass Building
            </h2>
            <div className="prose prose-lg text-slate-600 mb-8">
              <p className="mb-4">
                Cleaning services for glass buildings specialize in the meticulous maintenance and care of glass facades, 
                ensuring that these structures remain pristine and visually appealing.
              </p>
              <p className="mb-4">
                These services utilize advanced techniques and eco-friendly products to safely remove dirt, grime, 
                and streaks from glass surfaces, enhancing visibility and aesthetics.
              </p>
              <p>
                Trained professionals are equipped to handle high-rise buildings, utilizing specialized equipment 
                such as ropes, lifts, and scaffolding to access hard-to-reach areas. Regular cleaning not only 
                improves the building's appearance but also extends the lifespan of the glass, preventing damage 
                and maintaining energy efficiency.
              </p>
            </div>

            <ul className="space-y-4">
              {[
                "Meticulous maintenance and care",
                "Advanced techniques & Eco-friendly products",
                "Specialized equipment (Ropes, Lifts, Scaffolding)",
                "Extends lifespan of glass & Energy efficiency"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-brand-600 mr-3 flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};