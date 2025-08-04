import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How long does a full detail take?',
      answer: 'The duration depends on the package selected and your vehicle\'s condition. Bronze packages typically take 2-3 hours, Silver packages 4-5 hours, and our Gold package with ceramic coating can take 6-8 hours. We never rush the process to ensure perfect results.'
    },
    {
      question: 'Do you offer mobile services?',
      answer: 'Yes! We offer mobile detailing services for your convenience. Our fully equipped mobile unit can come to your home or office. Mobile services are available for most packages, though some specialized services like ceramic coating may require our facility for optimal results.'
    },
    {
      question: 'Are your products safe for all vehicles?',
      answer: 'Absolutely. We use only premium, pH-balanced products that are safe for all paint types, clear coats, and interior materials. Our products are eco-friendly and won\'t harm your vehicle\'s finish or the environment. We also test products on inconspicuous areas when necessary.'
    },
    {
      question: 'Do you do paint correction?',
      answer: 'Yes, we specialize in paint correction services. Our multi-stage polishing process can remove swirl marks, light scratches, oxidation, and other paint imperfections. We use professional-grade polishing compounds and machines to restore your paint to like-new condition.'
    },
    {
      question: 'What is ceramic coating and how long does it last?',
      answer: 'Ceramic coating is a liquid polymer that chemically bonds with your vehicle\'s paint, creating a protective layer with 9H hardness. It provides superior protection against UV rays, chemicals, and environmental contaminants while making your car easier to clean. Our ceramic coatings come with 2-5 year warranties depending on the product selected.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Frequently Asked <span className="text-yellow-400">Questions</span>
            </h2>
            <p className="text-xl text-gray-300">
              Get answers to the most common questions about our detailing services and processes.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-black/50 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden hover:border-yellow-500/50 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-800/30 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-white pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-8 pb-6">
                    <div className="border-t border-gray-800 pt-6">
                      <p className="text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 mb-4">Still have questions?</p>
            <button className="text-yellow-400 hover:text-yellow-300 font-semibold underline transition-colors">
              Contact us directly for personalized answers
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;