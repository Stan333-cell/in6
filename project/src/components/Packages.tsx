import { Check } from 'lucide-react';

export default function Packages() {
  const packages = [
    {
      name: 'Express Detail',
      price: '$99',
      popular: false,
      features: [
        'Exterior hand wash',
        'Wheel & tire cleaning',
        'Interior vacuum',
        'Window cleaning',
        'Air freshener',
      ],
    },
    {
      name: 'Premium Detail',
      price: '$199',
      popular: true,
      features: [
        'Everything in Express',
        'Clay bar treatment',
        'Premium wax application',
        'Deep interior clean',
        'Leather conditioning',
        'Engine bay cleaning',
      ],
    },
    {
      name: 'Ultimate Detail',
      price: '$349',
      popular: false,
      features: [
        'Everything in Premium',
        'Paint correction',
        'Ceramic coating application',
        'Headlight restoration',
        'Pet hair removal',
        'Odor elimination treatment',
        '6-month warranty',
      ],
    },
  ];

  const handleContactClick = () => {
    const contact = document.querySelector('#contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="packages" className="relative py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full px-6 py-2 mb-6">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-navy font-bold">
              Our Packages
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-navy mb-6 sm:mb-8 leading-tight">
            Solutions For <span className="text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text">Every Vehicle</span>
          </h2>

          <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Transparent pricing with no hidden fees. Choose the package that fits your vehicle's needs and budget.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-6 sm:p-8 lg:p-10 transition-all duration-500 group ${
                pkg.popular
                  ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-orange-300 shadow-2xl lg:scale-105 hover:shadow-2xl'
                  : 'bg-white border border-gray-200 shadow-lg hover:shadow-2xl hover:border-orange-300'
              } hover:-translate-y-2`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 sm:px-6 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-navy font-bold rounded-full text-xs sm:text-sm uppercase tracking-wider shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-8 sm:mb-10">
                <h3 className="text-xl sm:text-2xl font-bold text-navy mb-3 sm:mb-4">{pkg.name}</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-4xl sm:text-5xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text">
                    {pkg.price}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm sm:text-base">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleContactClick}
                className={`w-full py-4 sm:py-5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-navy hover:shadow-xl hover:scale-105'
                    : 'bg-navy text-white hover:bg-navy/90 hover:scale-105'
                }`}
              >
                Book Now
              </button>
            </div>
          ))}
        </div>

        <div className="text-center max-w-3xl mx-auto px-4">
          <p className="text-base sm:text-lg text-gray-700 mb-6 sm:mb-8 leading-relaxed">
            Every vehicle is unique. We offer fully customized care plans tailored to your specific needs and budget.
          </p>
          <button
            onClick={handleContactClick}
            className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-navy px-8 sm:px-12 py-4 sm:py-5 rounded-xl font-bold text-sm sm:text-base hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
