import { Calendar, MapPin, Sparkles, Phone } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Phone,
      number: '01',
      title: 'Contact Us',
      description: 'Call or book online. Tell us what your vehicle needs and we will find the perfect solution.',
    },
    {
      icon: Calendar,
      number: '02',
      title: 'Pick Your Time & Place',
      description: 'Choose when and where—we come to your home, office, or anywhere in Seattle.',
    },
    {
      icon: MapPin,
      number: '03',
      title: 'We Come to You',
      description: 'Relax and handle your day while our team transforms your vehicle on-site.',
    },
    {
      icon: Sparkles,
      number: '04',
      title: 'Enjoy the Results',
      description: 'Your car shines like new! Impeccable quality and guaranteed satisfaction.',
    },
  ];

  return (
    <section id="how-it-works" className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full px-6 py-2 mb-6">
            <p className="text-xs sm:text-sm uppercase tracking-widest text-slate-800 font-bold">
              How It Works
            </p>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-8 leading-tight">
            Simple. Fast. <span className="text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text">Professional.</span>
          </h2>

          <p className="text-slate-600 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
            A simple and transparent process. In 4 easy steps, your car will look impeccable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-white p-8 rounded-xl border border-slate-200 hover:border-orange-500/50 transition-all duration-700 hover:transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-orange-500/15 group"
            >
              <div className="absolute -top-2 -right-0 text-7xl font-bold text-gray-200 group-hover:text-yellow-400/20 transition-colors duration-300">
                {step.number}
              </div>

              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none" />

              <div className="relative z-10">
                <div className="text-orange-500 mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <step.icon size={48} />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-orange-500 transition-colors duration-300">
                  {step.title}
                </h3>

                <p className="text-slate-600 leading-relaxed group-hover:text-slate-900 transition-colors duration-300">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform translate-x-1/2 -translate-y-1/2">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-orange-500/20 to-transparent" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <div className="inline-block bg-slate-100 border border-slate-300 rounded-xl px-12 py-10 hover:shadow-2xl hover:shadow-orange-500/15 transition-all duration-300 hover:-translate-y-1">
            <p className="text-slate-800 text-xl leading-relaxed">
              <span className="text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text font-bold">Skip the drive and the wait</span>, we come to you!{' '}
              <span className="text-slate-900 font-semibold">Fast, convenient, and stress-free.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
