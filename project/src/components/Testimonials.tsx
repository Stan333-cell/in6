import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      location: 'Capitol Hill',
      rating: 5,
      text: 'Absolutely incredible service! They came to my office and my car looked brand new when they were done. Worth every penny.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      name: 'James Rodriguez',
      location: 'Ballard',
      rating: 5,
      text: 'I have tried three other detailing services in Seattle, but Innovative is hands down the best. Professional, thorough, and convenient.',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      name: 'Emily Chen',
      location: 'Queen Anne',
      rating: 5,
      text: 'My car interior was a disaster with two kids. They transformed it completely. I cannot believe how clean it is now!',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
  ];

  return (
    <section ref={sectionRef} id="testimonials" className="relative py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className={`text-center mb-16 sm:mb-20 transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full px-6 py-2 mb-6">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-navy font-bold">
              Testimonials
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-navy mb-6 sm:mb-8 leading-tight">
            What Our Clients <span className="text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text">Say</span>
          </h2>

          <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Real reviews from real Seattle drivers who trust us with their vehicles.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl border border-gray-200 hover:border-orange-300 transition-all duration-500 transform hover:-translate-y-2 group ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex mb-4 sm:mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 fill-orange-500" />
                ))}
              </div>

              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center pt-6 sm:pt-8 border-t border-gray-100">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover mr-3 sm:mr-4 border-2 border-gray-200 group-hover:border-orange-300 transition-all duration-300"
                />
                <div>
                  <div className="font-bold text-navy text-sm sm:text-base group-hover:text-orange-500 transition-colors duration-300">{testimonial.name}</div>
                  <div className="text-xs sm:text-sm text-gray-600">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`} style={{ transitionDelay: '450ms' }}>
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 bg-white rounded-2xl px-6 sm:px-8 py-4 sm:py-6 shadow-lg border border-gray-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google"
                className="w-5 h-5 sm:w-6 sm:h-6 mr-2"
              />
              <span className="font-semibold text-navy text-sm sm:text-base">Google Reviews</span>
            </div>
            <div className="hidden sm:block text-gray-300">•</div>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-orange-500 fill-orange-500" />
                ))}
              </div>
              <span className="font-bold text-navy text-sm sm:text-base">5.0</span>
              <span className="text-gray-600 text-xs sm:text-sm">(50+ reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
