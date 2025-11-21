import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Pick A Service</h3>
            <p className="text-slate-400 mb-6">
              Your trusted partner for pristine glass facades and building maintenance in Hyderabad. 
              We bring the shine back to your property.
            </p>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-6 w-6 text-brand-500 mr-3 mt-1 flex-shrink-0" />
                <span>
                  MIG 321, Near Manjeer Trinity Corporates,<br/>
                  Kphb Colony, Kukatpally,<br/>
                  Hyderabad-500072, Telangana
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-brand-500 mr-3" />
                <span>+91 90004 93321</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-brand-500 mr-3" />
                <span>info@pickaservice.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Working Hours</h3>
            <ul className="space-y-2">
              <li className="flex items-center justify-between">
                <span>Monday - Friday</span>
                <span className="text-white font-medium">8:00 AM - 6:00 PM</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Saturday</span>
                <span className="text-white font-medium">9:00 AM - 4:00 PM</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Sunday</span>
                <span className="text-brand-500 font-medium">Closed</span>
              </li>
            </ul>
            <div className="mt-6 flex items-center gap-2 text-sm bg-slate-800 p-3 rounded-lg">
                <Clock className="h-4 w-4 text-brand-400" />
                <span>Emergency services available 24/7</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Pick A Service. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};