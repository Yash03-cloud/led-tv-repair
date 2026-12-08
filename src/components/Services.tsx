import { Monitor, Cpu, Zap, Volume2, Home, Settings } from 'lucide-react';
import Reveal from './Reveal';

const services = [
  {
    icon: Monitor,
    title: 'LED TV Screen Repair',
    description: 'Expert repair for cracked, damaged, or malfunctioning LED screens. We restore your display to perfect condition.',
  },
  {
    icon: Cpu,
    title: 'Motherboard & Circuit Repair',
    description: 'Advanced diagnostics and repair of motherboard issues, circuit problems, and component-level repairs.',
  },
  {
    icon: Zap,
    title: 'Power Supply Issues',
    description: 'Quick resolution of power-related problems including startup issues, random shutdowns, and power failures.',
  },
  {
    icon: Volume2,
    title: 'Sound & Display Problems',
    description: 'Comprehensive troubleshooting for audio issues, display distortions, color problems, and connectivity.',
  },
  {
    icon: Home,
    title: 'Home Service Visits',
    description: 'Convenient doorstep service for diagnosis and minor repairs. We come to you at your convenience.',
  },
  {
    icon: Settings,
    title: 'General Maintenance',
    description: 'Preventive maintenance, software updates, cleaning services, and performance optimization.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-100 px-3.5 py-1.5 rounded-full mb-3">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">Our Services</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full mb-4"></div>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive LED TV repair solutions for all major brands
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <Reveal key={index} delay={index * 80}>
              <div className="group h-full bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm hover:border-blue-500/60 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 active:scale-[0.98]">
                <div className="bg-blue-50 w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mb-5 sm:mb-6 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-blue-700 transition-all duration-300">
                  <service.icon className="h-7 w-7 sm:h-8 sm:w-8 text-blue-600 group-hover:text-white transition-colors" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2.5 sm:mb-3">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150} className="mt-12 sm:mt-16">
          <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-slate-900 rounded-2xl p-6 sm:p-12 text-center shadow-xl relative overflow-hidden">
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-orange-500/20 rounded-full blur-2xl pointer-events-none"></div>
            <h3 className="text-xl sm:text-3xl font-bold text-white mb-3 sm:mb-4 relative">
              All Major Brands Supported
            </h3>
            <p className="text-sm sm:text-base text-blue-100 mb-6 max-w-2xl mx-auto relative">
              Samsung, LG, Sony, Panasonic, Videocon, Micromax, and more
            </p>
            <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3.5 text-white text-sm sm:text-base font-semibold relative">
              {['Samsung', 'LG', 'Sony', 'Panasonic', 'Videocon', 'Micromax'].map((brand) => (
                <span
                  key={brand}
                  className="bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-xl hover:bg-white/25 transition"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
