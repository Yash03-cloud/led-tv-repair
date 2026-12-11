import { Award, Clock, Shield, ThumbsUp, Wrench, TrendingUp } from 'lucide-react';
import Reveal from './Reveal';

const reasons = [
  {
    icon: Award,
    title: '35+ Years of Experience',
    description: 'Three decades of trusted service in Wardha, serving thousands of satisfied customers.',
  },
  {
    icon: Wrench,
    title: 'Skilled Technicians',
    description: 'Certified and experienced professionals who stay updated with the latest TV technologies.',
  },
  {
    icon: Shield,
    title: 'Genuine Spare Parts',
    description: 'We use only authentic, high-quality spare parts to ensure lasting repairs.',
  },
  {
    icon: Clock,
    title: 'Quick Turnaround Time',
    description: 'Fast and efficient service to get your TV back to you as quickly as possible.',
  },
  {
    icon: ThumbsUp,
    title: 'Customer-First Approach',
    description: 'Your satisfaction is our priority. Transparent pricing and honest recommendations.',
  },
  {
    icon: TrendingUp,
    title: 'Service Warranty',
    description: 'Warranty on all repairs giving you peace of mind and confidence in our work.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-16 sm:py-24 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-500/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-orange-300 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full mb-3">
            Why Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Why Choose shree Electronic?</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full mb-4"></div>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            The trusted choice for LED TV repairs in Wardha
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {reasons.map((reason, index) => (
            <Reveal key={index} delay={index * 80}>
              <div className="h-full bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 sm:p-8 hover:bg-white/15 hover:border-orange-400/40 transition-all duration-300 transform hover:-translate-y-1 active:scale-[0.98]">
                <div className="bg-gradient-to-br from-orange-500 to-amber-500 w-13 h-13 sm:w-14 sm:h-14 p-3 rounded-xl flex items-center justify-center mb-5 sm:mb-6 shadow-lg shadow-orange-500/20">
                  <reason.icon className="h-7 w-7 text-white" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold mb-2.5 sm:mb-3">
                  {reason.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150} className="mt-12 sm:mt-16 text-center">
          <div className="inline-block bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 sm:p-8 max-w-3xl shadow-xl">
            <p className="text-lg sm:text-2xl font-semibold text-white mb-3">
              "Quality repairs, honest service, and customer satisfaction since 1990"
            </p>
            <p className="text-sm sm:text-base text-slate-300">
              Join thousands of happy customers who trust shree Electronic for all their TV repair needs
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
