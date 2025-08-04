import React from 'react';
import { Car, Sparkles, Shield, Wrench, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Car,
      title: 'Exterior Detailing',
      description: 'Complete exterior wash, clay bar treatment, polishing, and protective wax application for a showroom finish.',
      features: ['Hand wash & dry', 'Clay bar treatment', 'Paint polishing', 'Protective wax'],
      image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Sparkles,
      title: 'Interior Detailing',
      description: 'Deep cleaning and conditioning of all interior surfaces, including leather, fabric, and plastic components.',
      features: ['Vacuum & steam clean', 'Leather conditioning', 'Dashboard treatment', 'Odor elimination'],
      image: 'https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Shield,
      title: 'Ceramic Coating',
      description: 'Advanced nano-ceramic protection that bonds to your paint, providing long-lasting shine and protection.',
      features: ['9H hardness protection', '2-5 year warranty', 'Hydrophobic properties', 'UV protection'],
      image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Wrench,
      title: 'Paint Correction',
      description: 'Professional paint correction to remove swirl marks, scratches, and imperfections for a flawless finish.',
      features: ['Swirl mark removal', 'Scratch elimination', 'Paint restoration', 'Multi-stage polishing'],
      image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <section id="services" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-yellow-400">Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From basic maintenance to complete transformations, we offer comprehensive detailing services tailored to your vehicle's needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-gray-900/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Image Section */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Content Section */}
              <div className="p-6">
                {/* Icon */}
                <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-black" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-300 group-hover:text-gray-200 text-sm leading-relaxed mb-6 transition-colors">
                  {service.description}
                </p>
                
                {/* Read More Button */}
                <button className="group/btn bg-yellow-500 hover:bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-300 hover:shadow-lg flex items-center space-x-2 w-full justify-center">
                  <span>READ MORE</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;