import { useRef, useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from './Reveal';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    location: 'Wardha',
    rating: 5,
    text: 'Excellent service! They repaired my Samsung LED TV in just 2 days. The technician was very professional and explained everything clearly. Highly recommended!',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Priya Deshmukh',
    location: 'Wardha',
    rating: 5,
    text: 'Been using their services for over 10 years. Always reliable, affordable, and honest. They fixed my LG TV display issue perfectly. Great experience!',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Suresh Patil',
    location: 'Wardha',
    rating: 5,
    text: 'Very satisfied with the home service. The technician came on time, diagnosed the problem quickly, and fixed it right there. Fair pricing too!',
    image: 'https://tse1.mm.bing.net/th/id/OIP.qFcA88YU9jE3ULnYGWwI9QHaHw?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Anita Sharma',
    location: 'Wardha',
    rating: 5,
    text: 'My Sony TV had a motherboard issue. They repaired it expertly and gave 3 months warranty. Working perfectly for 6 months now. Trustworthy service!',
    image: 'https://tse1.mm.bing.net/th/id/OIP.qFcA88YU9jE3ULnYGWwI9QHaHw?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Vikram Joshi',
    location: 'Wardha',
    rating: 5,
    text: 'Best TV repair shop in Wardha! Fixed my power supply issue at a very reasonable price. The staff is knowledgeable and friendly. Will definitely return!',
    image: 'https://tse1.mm.bing.net/th/id/OIP.qFcA88YU9jE3ULnYGWwI9QHaHw?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Meera Kulkarni',
    location: 'Wardha',
    rating: 5,
    text: 'They have been serving Wardha for 35+ years and it shows! Professional, experienced, and use genuine parts. My go-to place for TV repairs.',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
];

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[number] }) {
  return (
    <div className="h-full bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 transform hover:-translate-y-1 active:scale-[0.98] relative">
      <Quote className="absolute top-6 right-6 h-9 w-9 text-orange-200" />

      <div className="flex items-center mb-5">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover mr-4 ring-2 ring-orange-200"
        />
        <div>
          <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
          <p className="text-xs sm:text-sm text-slate-500">{testimonial.location}</p>
          <div className="flex mt-1">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="h-4 w-4 text-orange-500 fill-current" />
            ))}
          </div>
        </div>
      </div>

      <p className="text-sm sm:text-base text-slate-700 leading-relaxed relative z-10">
        "{testimonial.text}"
      </p>
    </div>
  );
}

export default function Testimonials() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const container = sliderRef.current;
    if (!container) return;
    const cardWidth = container.clientWidth;
    if (cardWidth === 0) return;
    const index = Math.round(container.scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(index, 0), testimonials.length - 1));
  };

  const scrollToSlide = (index: number) => {
    const container = sliderRef.current;
    if (!container) return;
    const clamped = Math.min(Math.max(index, 0), testimonials.length - 1);
    container.scrollTo({
      left: clamped * container.clientWidth,
      behavior: 'smooth',
    });
    setActiveIndex(clamped);
  };

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-3.5 py-1.5 rounded-full mb-3">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            What Our Customers Say
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full mb-4"></div>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </Reveal>

        {/* Mobile Slider View */}
        <div className="md:hidden">
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden -mx-1"
          >
            {testimonials.map((testimonial, index) => (
              <div key={index} className="w-full flex-shrink-0 snap-center px-1">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-5 px-1">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous review"
              className="p-2.5 rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm disabled:opacity-40 active:scale-95 transition"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => scrollToSlide(index)}
                  aria-label={`Go to review ${index + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === index ? 'w-7 bg-orange-500' : 'w-2.5 bg-slate-300'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === testimonials.length - 1}
              aria-label="Next review"
              className="p-2.5 rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm disabled:opacity-40 active:scale-95 transition"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tablet & Desktop Grid View */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Reveal key={index} delay={index * 80}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={150} className="mt-12 sm:mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-blue-700 to-slate-900 rounded-2xl px-8 py-7 sm:p-8 text-white shadow-xl">
            <div className="flex items-center justify-center space-x-2.5 mb-2">
              <Star className="h-7 w-7 sm:h-8 sm:w-8 text-orange-400 fill-current" />
              <span className="text-4xl sm:text-5xl font-extrabold">4.9</span>
              <Star className="h-7 w-7 sm:h-8 sm:w-8 text-orange-400 fill-current" />
            </div>
            <p className="text-sm sm:text-base text-blue-100">Average rating from 500+ happy customers</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
