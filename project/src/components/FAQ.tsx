import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Do I need to be present during the detailing?',
      answer: "No, you do not need to be present. Many clients leave their keys with our team and go about their day. We will text you when we are done.",
    },
    {
      question: 'How long does a typical detail take?',
      answer: 'Express details take 1-2 hours, Premium takes 3-4 hours, and Ultimate takes 5-6 hours. We will provide an accurate estimate when you book.',
    },
    {
      question: 'What areas do you service?',
      answer: 'We service all of Seattle and surrounding areas including Bellevue, Redmond, Kirkland, and Renton. Contact us if you are outside these areas.',
    },
    {
      question: 'Do you provide water and electricity?',
      answer: 'We bring our own water tanks. We may need access to a standard electrical outlet for certain services, but we can discuss alternatives if that is not available.',
    },
    {
      question: 'What if I am not satisfied with the service?',
      answer: 'We offer a 100% satisfaction guarantee. If you are not happy with any aspect of our service, we will come back and make it right—or provide a full refund.',
    },
    {
      question: 'Can you remove pet hair and odors?',
      answer: 'Absolutely! Pet hair removal and odor elimination are included in our Premium and Ultimate packages. We use professional-grade tools and treatments.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted">
            Everything you need to know about our mobile detailing service
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-card-bg rounded-lg border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-navy text-lg pr-4">{faq.question}</span>
                <ChevronDown
                  size={24}
                  className={`text-orange-500 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
