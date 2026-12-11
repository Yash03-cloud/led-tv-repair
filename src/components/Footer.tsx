import { Tv, Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Tv className="h-8 w-8 text-orange-500" />
              <div>
                <h3 className="text-xl font-bold">shree Electronic</h3>
                <p className="text-sm text-gray-400">Since 1990</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Shree Electronics (Shri Electronic) — Wardha's most trusted LED TV repair service provider for over 35 years.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-orange-500 transition">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-orange-500 transition">
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/tv.repair.wardha?bqrl=MXF4enBrMjExZWF5Yg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="bg-gray-800 p-2 rounded-lg hover:bg-orange-500 transition"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-orange-500 transition">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-orange-500 transition">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-orange-500 transition">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('testimonials')} className="text-gray-400 hover:text-orange-500 transition">
                  Testimonials
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-orange-500 transition">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Our Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>LED TV Screen Repair</li>
              <li>Motherboard Repair</li>
              <li>Power Supply Fix</li>
              <li>Sound & Display Issues</li>
              <li>Home Service Visits</li>
              <li>General Maintenance</li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <div className="text-gray-400">
                  <a href="tel:+919890791900" className="block hover:text-orange-500 transition">+91 9890791900</a>
                  <a href="tel:+918010449610" className="block hover:text-orange-500 transition">+91 8010449610</a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <a href="mailto:yashshende544@gmail.com" className="text-gray-400 hover:text-orange-500 transition break-all">
                  yashshende544@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                <p className="text-gray-400">
                  front of lokmat office road beside new ingole cycle store, thakre market.<br />
                  Wardha, Maharashtra 442001.
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              &copy; 2024 shree Electronic LED TV Repair Services. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm text-center">
              Design and develop by{' '}
              <a
                href="https://zintech.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-500 hover:underline transition"
              >
                Z INTECH PVT LTD
              </a>
            </p>
            <p className="text-gray-400 text-sm text-center md:text-right">
              Serving Wardha with Excellence Since 1990
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
