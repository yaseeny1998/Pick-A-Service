import React, { useState } from 'react';
import { Menu, X, Droplets, ChevronDown } from 'lucide-react';

interface NavLink {
  name: string;
  href: string;
  dropdown?: { name: string; href: string }[];
}

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks: NavLink[] = [
    { name: 'Home', href: '#home' },
    { 
      name: 'Services', 
      href: '#services',
      dropdown: [
        { name: 'Glass Cleaning', href: '#services' },
        { name: 'Facade Cleaning', href: '#services' },
        { name: 'Maintenance', href: '#services' }
      ]
    },
    { 
      name: 'Features', 
      href: '#features',
      dropdown: [
        { name: 'Streak-Free Finish', href: '#features' },
        { name: 'Safety Protocols', href: '#features' },
        { name: 'Eco-Friendly Tech', href: '#features' },
        { name: 'Certified Team', href: '#features' }
      ]
    },
    { 
      name: 'Consultation', 
      href: '#consultation',
      dropdown: [
        { name: 'AI Expert Advice', href: '#consultation' },
        { name: 'Book Inspection', href: '#consultation' },
        { name: 'Request Quote', href: '#consultation' }
      ]
    },
    { 
      name: 'Testimonials', 
      href: '#testimonials',
      dropdown: [
        { name: 'Client Stories', href: '#testimonials' },
        { name: 'Success Cases', href: '#testimonials' },
        { name: 'Video Reviews', href: '#testimonials' }
      ]
    },
    { 
      name: 'Contact', 
      href: '#contact',
      dropdown: [
        { name: '+91 90004 93321', href: 'tel:+919000493321' },
        { name: 'info@pickaservice.com', href: 'mailto:info@pickaservice.com' },
        { name: 'MIG 321, Kukatpally', href: '#contact' }
      ]
    },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-sm fixed w-full z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <Droplets className="h-8 w-8 text-brand-600" />
              <span className="font-bold text-xl text-slate-800 tracking-tight">Pick A Service</span>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group h-full flex items-center">
                <a
                  href={link.href}
                  className="text-slate-600 hover:text-brand-600 font-medium transition-colors flex items-center gap-1 py-2"
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className="h-4 w-4 mt-0.5" />}
                </a>
                
                {/* CSS-only Dropdown */}
                {link.dropdown && (
                  <div className="absolute top-[80%] left-0 w-56 bg-white border border-slate-100 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <div className="py-2">
                      {link.dropdown.map((subItem) => (
                        <a
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-4 py-3 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                        >
                          {subItem.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <a href="#contact" className="bg-brand-600 text-white px-5 py-2 rounded-full font-medium hover:bg-brand-700 transition-colors shadow-md hover:shadow-lg ml-4">
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 max-h-[80vh] overflow-y-auto">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <div key={link.name}>
                <a
                  href={link.href}
                  onClick={() => !link.dropdown && setIsOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50"
                >
                  {link.name}
                </a>
                {/* Mobile Submenu (Always visible for simplicity in mobile view) */}
                {link.dropdown && (
                  <div className="pl-6 space-y-1 bg-slate-50/50 rounded-md">
                    {link.dropdown.map((subItem) => (
                      <a
                        key={subItem.name}
                        href={subItem.href}
                        onClick={() => setIsOpen(false)}
                        className="block px-3 py-2 text-sm text-slate-600 hover:text-brand-600"
                      >
                        {subItem.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};