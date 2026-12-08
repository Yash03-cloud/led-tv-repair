import { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import Reveal from './Reveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    tvBrand: '',
    issue: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        tvBrand: '',
        issue: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-100 px-3.5 py-1.5 rounded-full mb-3">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full mb-4"></div>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Ready to get your TV repaired? Contact us today for fast and reliable service
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <Reveal direction="left">
            <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-6 sm:p-8 text-white h-full shadow-xl">
              <h3 className="text-2xl font-bold mb-6 sm:mb-8">Contact Information</h3>

              <div className="space-y-5 sm:space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-white/10 border border-white/15 p-3 rounded-xl flex-shrink-0">
                    <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-orange-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Phone</h4>
                    <a href="tel:+918010449610" className="block text-slate-300 hover:text-orange-400 transition">
                      +91 8010449610
                    </a>
                    <a href="tel:+919890791900" className="block text-slate-300 hover:text-orange-400 transition">
                      +91 9890791900
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white/10 border border-white/15 p-3 rounded-xl flex-shrink-0">
                    <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-orange-400" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold mb-1">Email</h4>
                    <a href="mailto:yashshende544@gmail.com" className="text-slate-300 hover:text-orange-400 transition break-all">
                      yashshende544@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white/10 border border-white/15 p-3 rounded-xl flex-shrink-0">
                    <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-orange-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Address</h4>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      front of lokmat office road beside new ingole cycle store, thakre market<br />
                      Wardha, Maharashtra 442001
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 sm:pt-8 border-t border-white/15">
                <h4 className="font-semibold mb-4">Find Us on Map</h4>
                <div className="bg-white/10 rounded-xl p-2 sm:p-3 overflow-hidden h-52 sm:h-64 flex items-center justify-center">
                  <iframe
                    title="Shri Electronic Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d466.3987040069856!2d78.60051912229632!3d20.7431066463253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd47fb969e93147%3A0xefe3bb124cbf0f01!2sShree%20electronics%20LED%20tv%20repair%20and%20services!5e0!3m2!1sen!2sin!4v1775217553670!5m2!1sen!2sin"
                    className="w-full h-full rounded-lg"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <form onSubmit={handleSubmit} className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-xl h-full">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Request a Quote</h3>

              {isSubmitted && (
                <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl animate-fade-up">
                  Thank you! We'll contact you shortly.
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="Your name"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      TV Brand *
                    </label>
                    <select
                      name="tvBrand"
                      value={formData.tvBrand}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    >
                      <option value="">Select brand</option>
                      <option value="Samsung">Samsung</option>
                      <option value="LG">LG</option>
                      <option value="Sony">Sony</option>
                      <option value="Panasonic">Panasonic</option>
                      <option value="Videocon">Videocon</option>
                      <option value="Micromax">Micromax</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Issue Type *
                    </label>
                    <select
                      name="issue"
                      value={formData.issue}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    >
                      <option value="">Select issue</option>
                      <option value="Screen Problem">Screen Problem</option>
                      <option value="Power Issue">Power Issue</option>
                      <option value="Sound Problem">Sound Problem</option>
                      <option value="Display Issue">Display Issue</option>
                      <option value="Circuit Problem">Circuit Problem</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Additional Details
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="Describe the issue with your TV..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-4 rounded-xl font-semibold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/35 hover:brightness-105 active:scale-[0.98] transition flex items-center justify-center space-x-2"
                >
                  <span>Submit Request</span>
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
