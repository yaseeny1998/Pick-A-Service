import React from 'react';
import { ShieldCheck, Repeat, Star, Zap, Sparkles, Building2, Gem, Briefcase, Landmark } from 'lucide-react';

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-brand-700 text-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Types */}
            <div className="bg-brand-800/50 backdrop-blur-sm p-8 rounded-2xl border border-brand-600">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <ShieldCheck className="h-6 w-6 text-brand-300" />
                    Service Types
                </h3>
                <ul className="space-y-4">
                    <li className="flex items-center justify-between border-b border-brand-600 pb-2">
                        <span>Glass Cleaning</span>
                        <span className="bg-brand-600 text-xs px-2 py-1 rounded">Specialized</span>
                    </li>
                    <li className="flex items-center justify-between border-b border-brand-600 pb-2">
                        <span>Pressure Washing</span>
                        <span className="bg-brand-600 text-xs px-2 py-1 rounded">Heavy Duty</span>
                    </li>
                    <li className="flex items-center justify-between pt-2">
                        <span>Facade Maintenance</span>
                        <span className="bg-brand-600 text-xs px-2 py-1 rounded">Exterior</span>
                    </li>
                </ul>
            </div>

            {/* Frequency */}
            <div className="bg-brand-800/50 backdrop-blur-sm p-8 rounded-2xl border border-brand-600">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <Repeat className="h-6 w-6 text-brand-300" />
                    Frequency
                </h3>
                <div className="space-y-4">
                    <div className="flex flex-col">
                        <span className="font-semibold text-lg">Monthly Service</span>
                        <span className="text-brand-200 text-sm">Ideal for commercial properties with high traffic.</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-semibold text-lg">Quarterly Service</span>
                        <span className="text-brand-200 text-sm">Recommended for residential high-rises.</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-semibold text-lg">On-Demand</span>
                        <span className="text-brand-200 text-sm">Post-construction or special event cleaning.</span>
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="bg-brand-800/50 backdrop-blur-sm p-8 rounded-2xl border border-brand-600">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <Star className="h-6 w-6 text-brand-300" />
                    Key Features
                </h3>
                <div className="grid grid-cols-1 gap-6">
                    <div className="flex items-start gap-4">
                        <Zap className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-1" />
                        <div>
                            <h4 className="font-bold">Streak-Free Finish</h4>
                            <p className="text-sm text-brand-200 mt-1">Our specialized squeegee techniques ensure zero streaks.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Sparkles className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-1" />
                        <div>
                            <h4 className="font-bold">Shine Restoration</h4>
                            <p className="text-sm text-brand-200 mt-1">We remove hard water stains to restore original glass shine.</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        {/* Client Logos Section */}
        <div className="mt-24 pt-10 border-t border-brand-600/50">
            <p className="text-center text-brand-300 font-medium mb-10 text-sm tracking-widest uppercase">
              Trusted by Top Establishments in Hyderabad
            </p>
            <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60">
               {/* Mock Logo 1 */}
               <div className="flex items-center gap-3 group hover:opacity-100 transition-opacity duration-300 cursor-default">
                  <Building2 className="h-10 w-10 text-white" />
                  <span className="text-2xl font-bold tracking-tighter text-white">InnoTowers</span>
               </div>
               {/* Mock Logo 2 */}
               <div className="flex items-center gap-3 group hover:opacity-100 transition-opacity duration-300 cursor-default">
                  <Gem className="h-10 w-10 text-white" />
                  <span className="text-2xl font-bold tracking-tighter text-white">CrystalPlaza</span>
               </div>
               {/* Mock Logo 3 */}
               <div className="flex items-center gap-3 group hover:opacity-100 transition-opacity duration-300 cursor-default">
                  <Briefcase className="h-10 w-10 text-white" />
                  <span className="text-2xl font-bold tracking-tighter text-white">CorpHub</span>
               </div>
               {/* Mock Logo 4 */}
               <div className="flex items-center gap-3 group hover:opacity-100 transition-opacity duration-300 cursor-default">
                  <Landmark className="h-10 w-10 text-white" />
                  <span className="text-2xl font-bold tracking-tighter text-white">GrandEstate</span>
               </div>
            </div>
        </div>

      </div>
    </section>
  );
};