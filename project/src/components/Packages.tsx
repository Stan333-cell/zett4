import React from 'react';
import { Check, Star } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      name: 'Bronze',
      price: '150',
      duration: '2-3 hours',
      description: 'Essential detailing for regular maintenance',
      features: [
        'Exterior hand wash',
        'Interior vacuum',
        'Window cleaning',
        'Tire shine',
        'Basic wax protection'
      ],
      popular: false
    },
    {
      name: 'Silver',
      price: '280',
      duration: '4-5 hours',
      description: 'Comprehensive detailing for enhanced protection',
      features: [
        'Everything in Bronze',
        'Clay bar treatment',
        'Paint polishing',
        'Interior deep clean',
        'Leather conditioning',
        'Engine bay cleaning'
      ],
      popular: false
    },
    {
      name: 'Gold',
      price: '450',
      duration: '6-8 hours',
      description: 'Premium detailing with maximum protection',
      features: [
        'Everything in Silver',
        'Paint correction',
        'Ceramic coating application',
        'Headlight restoration',
        'Fabric protection',
        '6-month warranty'
      ],
      popular: true
    }
  ];

  return (
    <section id="packages" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Choose Your <span className="text-yellow-400">Package</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Select the perfect detailing package for your vehicle. All packages include our satisfaction guarantee and premium products.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div 
              key={index}
              className={`relative bg-black/50 backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 hover:transform hover:scale-105 ${
                pkg.popular 
                  ? 'border-yellow-500 shadow-2xl shadow-yellow-500/20' 
                  : 'border-gray-800 hover:border-yellow-500/50'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-yellow-500 text-black px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className={`text-2xl font-bold mb-2 ${pkg.popular ? 'text-yellow-400' : 'text-white'}`}>
                  {pkg.name}
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">{pkg.price}</span>
                  <span className="text-gray-400 ml-1">RON</span>
                </div>
                <p className="text-gray-400 text-sm mb-2">{pkg.duration}</p>
                <p className="text-gray-300">{pkg.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="w-5 h-5 text-yellow-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
                pkg.popular
                  ? 'bg-yellow-500 hover:bg-yellow-400 text-black hover:shadow-lg hover:shadow-yellow-500/25'
                  : 'border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black'
              }`}>
                Choose {pkg.name}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">Need a custom package?</p>
          <button className="text-yellow-400 hover:text-yellow-300 font-semibold underline transition-colors">
            Contact us for a personalized quote
          </button>
        </div>
      </div>
    </section>
  );
};

export default Packages;