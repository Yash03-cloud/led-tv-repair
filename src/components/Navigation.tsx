import { useState, useEffect } from 'react';
import { Menu, X, Tv, Phone } from 'lucide-react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-md border-b border-slate-200/70'
          : 'bg-white/85 backdrop-blur-md border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center space-x-2.5 text-left group"
          >
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-2 rounded-xl shadow-sm group-hover:scale-105 transition-transform">
              <Tv className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">
                Shri Electronic
              </h1>
              <p className="text-[11px] font-medium text-orange-600 tracking-wide uppercase">
                Since 1990
              </p>
            </div>
          </button>

          <div className="hidden md:flex items-center space-x-7">
            <button onClick={() => scrollToSection('home')} className="text-sm font-medium text-slate-700 hover:text-blue-600 transition">Home</button>
            <button onClick={() => scrollToSection('about')} className="text-sm font-medium text-slate-700 hover:text-blue-600 transition">About</button>
            <button onClick={() => scrollToSection('services')} className="text-sm font-medium text-slate-700 hover:text-blue-600 transition">Services</button>
            <button onClick={() => scrollToSection('testimonials')} className="text-sm font-medium text-slate-700 hover:text-blue-600 transition">Testimonials</button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md hover:brightness-105 active:scale-95 transition"
            >
              Contact Us
            </button>
          </div>

          <div className="flex items-center space-x-2 md:hidden">
            <a
              href="tel:+919890791900"
              aria-label="Call Shri Electronic"
              className="p-2.5 rounded-xl bg-blue-50 text-blue-700 active:scale-95 transition"
            >
              <Phone className="h-5 w-5" />
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 active:scale-95 transition"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-slate-100 shadow-lg animate-slide-down">
          <div className="px-4 pt-3 pb-5 space-y-1.5">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-3 rounded-xl text-slate-700 font-medium hover:bg-blue-50 hover:text-blue-600 active:bg-blue-100 transition">Home</button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-3 rounded-xl text-slate-700 font-medium hover:bg-blue-50 hover:text-blue-600 active:bg-blue-100 transition">About</button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left px-3 py-3 rounded-xl text-slate-700 font-medium hover:bg-blue-50 hover:text-blue-600 active:bg-blue-100 transition">Services</button>
            <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left px-3 py-3 rounded-xl text-slate-700 font-medium hover:bg-blue-50 hover:text-blue-600 active:bg-blue-100 transition">Testimonials</button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-center py-3 mt-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl shadow-sm active:scale-[0.98] transition"
            >
              Book a Repair / Contact Us
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
