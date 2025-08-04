import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Alexandru Popescu',
      location: 'Bucharest, Romania',
      rating: 5,
      text: 'ZETT DETAILING transformed my BMW M3 beyond recognition. The ceramic coating is incredible - water just rolls off like magic. Absolutely worth every penny.',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      verified: true
    },
    {
      name: 'Maria Ionescu',
      location: 'Cluj-Napoca, Romania',
      rating: 5,
      text: 'The attention to detail is unmatched. My Mercedes looks better than the day I bought it. The mobile service was convenient and professional.',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      verified: true
    },
    {
      name: 'Andrei Radu',
      location: 'Timișoara, Romania',
      rating: 5,
      text: 'Paint correction on my vintage Porsche was flawless. These guys are true artists. I trust no one else with my collection.',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      verified: true
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Client <span className="text-yellow-400">Testimonials</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients say about our work.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="group bg-gray-900/80 backdrop-blur-sm p-8 rounded-3xl border border-gray-800 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300 relative hover:transform hover:scale-[1.02]"
            >
              {/* Profile Section */}
              <div className="flex items-center mb-6">
                <div className="relative">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-gray-700"
                  />
                  {testimonial.verified && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-black rounded-full flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="ml-4">
                  <h4 className="text-white group-hover:text-yellow-400 font-bold text-lg transition-colors duration-300">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.location}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current group-hover:text-yellow-300 transition-colors duration-300" />
                ))}
              </div>

              {/* Testimonial Text */}
              <div className="relative">
                <p className="text-gray-300 group-hover:text-gray-200 leading-relaxed italic transition-colors duration-300">
                  "{testimonial.text}"
                </p>
                {/* Decorative quote marks */}
                <div className="absolute -bottom-2 -right-2 text-6xl text-gray-800 group-hover:text-yellow-500/20 font-serif leading-none select-none pointer-events-none transition-colors duration-300">
                  "
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews Section */}
        <div className="text-center">
          <div className="inline-flex items-center bg-gray-900/80 backdrop-blur-sm px-8 py-4 rounded-2xl border border-gray-800 hover:border-yellow-500/30 transition-all duration-300">
            <div className="flex items-center space-x-4">
              {/* Google Logo */}
              <div className="flex items-center space-x-2">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" 
                  alt="Google"
                  className="w-8 h-8"
                />
                <span className="text-white font-semibold">Google Reviews</span>
              </div>
              
              {/* Rating */}
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-white font-bold text-xl">5.0</span>
                <span className="text-gray-400">(150+ reviews)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;