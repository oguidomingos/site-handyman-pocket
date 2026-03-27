import { Wrench, Phone, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-brand-700 rounded-lg flex items-center justify-center">
                <Wrench className="w-4 h-4 text-white" />
              </div>
              <div className="leading-tight">
                <span className="font-bold text-white text-sm">Handyman</span>
                <span className="block text-[11px] text-brand-400 font-medium -mt-0.5">
                  in Your Pocket
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Sacramento's trusted handyman for over 20 years. No job too
              small — one call fixes it all.
            </p>
          </div>

          {/* Services quick links */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Gate Repair &amp; Installation</li>
              <li>Sprinkler Systems</li>
              <li>Screen Door &amp; Window Repair</li>
              <li>TV Mounting</li>
              <li>General Home Repairs</li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-500" />
                <a href="tel:+19165988339" className="hover:text-white transition-colors">
                  (916) 598-8339
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-500" />
                Sacramento, CA
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-500" />
                <span>Call or text for inquiries</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Handyman in Your Pocket. All rights reserved. Sacramento, CA.
        </div>
      </div>
    </footer>
  );
}
