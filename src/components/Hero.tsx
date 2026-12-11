import { Phone, ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 min-h-[100svh] flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 scale-105"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/5582860/pexels-photo-5582860.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      ></div>
      <div className="absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 bg-orange-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <div className="space-y-6 sm:space-y-8">
          <div
            className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 text-orange-300 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide animate-fade-up"
            style={{ animationDelay: '50ms' }}
          >
            <Sparkles className="h-4 w-4 text-orange-400" />
            <span>Trusted in Wardha Since 1990</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight animate-fade-up"
            style={{ animationDelay: '150ms' }}
          >
            Wardha's Trusted LED TV
            <br />
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent">
              Repair Experts
            </span>
          </h1>

          <p
            className="text-base sm:text-xl lg:text-2xl text-slate-200 max-w-2xl mx-auto leading-relaxed animate-fade-up"
            style={{ animationDelay: '250ms' }}
          >
            Shree Electronics (Shri Electronic) — 35+ Years of Excellence in LED, Smart &amp; Android TV Repair in Wardha with Genuine Spare Parts
          </p>

          <div
            className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 justify-center items-stretch sm:items-center pt-2 max-w-md sm:max-w-none mx-auto animate-fade-up"
            style={{ animationDelay: '350ms' }}
          >
            <button
              onClick={scrollToContact}
              className="group bg-gradient-to-r from-orange-500 to-amber-500 text-white px-7 py-4 rounded-xl text-base sm:text-lg font-semibold shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition transform hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center space-x-2"
            >
              <span>Book Your Repair Today</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="tel:+919890791900"
              className="bg-white/95 text-slate-900 px-7 py-4 rounded-xl text-base sm:text-lg font-semibold shadow-lg hover:bg-white transition transform hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center space-x-2"
            >
              <Phone className="h-5 w-5 text-blue-700" />
              <span>Call Now</span>
            </a>
          </div>

          <div
            className="grid grid-cols-3 gap-3 sm:gap-6 pt-4 sm:pt-8 max-w-3xl mx-auto animate-fade-up"
            style={{ animationDelay: '450ms' }}
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-6 hover:bg-white/15 transition animate-float-slow">
              <div className="text-2xl sm:text-4xl font-extrabold text-orange-400">35+</div>
              <div className="text-xs sm:text-sm text-slate-200 mt-1 sm:mt-2 font-medium">Years Experience</div>
            </div>
            <div
              className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-6 hover:bg-white/15 transition animate-float-slow"
              style={{ animationDelay: '0.6s' }}
            >
              <div className="text-2xl sm:text-4xl font-extrabold text-orange-400">6000+</div>
              <div className="text-xs sm:text-sm text-slate-200 mt-1 sm:mt-2 font-medium">TVs Repaired</div>
            </div>
            <div
              className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-6 hover:bg-white/15 transition animate-float-slow"
              style={{ animationDelay: '1.2s' }}
            >
              <div className="text-2xl sm:text-4xl font-extrabold text-orange-400">96%</div>
              <div className="text-xs sm:text-sm text-slate-200 mt-1 sm:mt-2 font-medium">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
