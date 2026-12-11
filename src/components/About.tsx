import { Award, Users, CheckCircle, Shield } from 'lucide-react';
import tvRepairPhoto from '../photo/TV-repair-photo.jpg';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-3.5 py-1.5 rounded-full mb-3">
            Our Story
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            About shree Electronic
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full"></div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <Reveal direction="left">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600/20 to-orange-500/20 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition duration-500"></div>
              <img
                src={tvRepairPhoto}
                alt="TV Repair Workshop"
                className="relative rounded-2xl shadow-xl w-full h-64 sm:h-80 lg:h-[420px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-slate-900/90 backdrop-blur-md text-white px-4 py-3 rounded-xl border border-white/15 shadow-lg">
                <p className="text-sm font-bold text-orange-400">35+ Years in Wardha</p>
                <p className="text-xs text-slate-300">Trusted by 6,000+ households</p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <div className="space-y-5 sm:space-y-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                Three Decades of Trust &amp; Excellence
              </h3>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Since <span className="font-semibold text-blue-600">1990</span>, <span className="font-semibold text-slate-800">Shree Electronics (Shree Electronic, Wardha)</span> has been Wardha's premier destination for LED TV repair services. Founded with a commitment to quality and customer satisfaction, we have built our reputation on expertise, honesty, and reliable service.
              </p>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Our skilled technicians bring decades of experience in diagnosing and repairing all major TV brands. We understand that your television is an important part of your home, and we treat every repair with the care and attention it deserves.
              </p>

              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-3.5 sm:gap-4 pt-3">
                <div className="flex items-start space-x-3 bg-slate-50 border border-slate-100 p-4 rounded-xl hover:border-orange-200 hover:shadow-sm transition">
                  <Award className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-slate-900">35+ Years</h4>
                    <p className="text-sm text-slate-600">Industry Experience</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-slate-50 border border-slate-100 p-4 rounded-xl hover:border-orange-200 hover:shadow-sm transition">
                  <Users className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-slate-900">Expert Team</h4>
                    <p className="text-sm text-slate-600">Certified Technicians</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-slate-50 border border-slate-100 p-4 rounded-xl hover:border-orange-200 hover:shadow-sm transition">
                  <CheckCircle className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-slate-900">Quality Parts</h4>
                    <p className="text-sm text-slate-600">Genuine Spares</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-slate-50 border border-slate-100 p-4 rounded-xl hover:border-orange-200 hover:shadow-sm transition">
                  <Shield className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-slate-900">Warranty</h4>
                    <p className="text-sm text-slate-600">Service Guarantee</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
