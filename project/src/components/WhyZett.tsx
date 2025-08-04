import React from 'react';
import { Shield, Leaf, Award, Users } from 'lucide-react';

const WhyZett = () => {
  const features = [
    {
      icon: Shield,
      title: '100% Satisfaction Guarantee',
      description: 'We stand behind our work with a complete satisfaction guarantee on every service.',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Leaf,
      title: 'Premium Eco-Friendly Products',
      description: 'Only the finest, environmentally conscious products that are safe for your vehicle and the planet.',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Users,
      title: 'Over 500 Cars Detailed',
      description: 'Trusted by hundreds of satisfied customers across Romania for exceptional results.',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: Award,
      title: 'Certified Ceramic Coating Experts',
      description: 'Professional certification in advanced ceramic coating application and paint protection.',
      color: 'from-orange-400 to-orange-600'
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Why Choose <span className="text-yellow-400">ZETT DETAILING</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're not just another detailing service. We're craftsmen dedicated to perfection, using premium techniques and products to deliver exceptional results.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Video Section - Left Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-[500px] object-cover pointer-events-none"
                style={{ pointerEvents: 'none' }}
              >
                <source src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9a064f3ae35579b2bbdf&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
                {/* Fallback image if video doesn't load */}
                <div className="w-full h-[500px] bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-10 h-10 text-black" />
                    </div>
                    <p className="text-white text-lg">Professional Auto Detailing</p>
                  </div>
                </div>
              </video>
              
              {/* Overlay gradient for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-yellow-400 rounded-full opacity-80"></div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-yellow-400/60 rounded-full opacity-60"></div>
            </div>
          </div>

          {/* Features Section - Right Side */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group bg-gray-900/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/10 transition-all duration-300 hover:transform hover:scale-[1.02]"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-yellow-500 hover:bg-yellow-400 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:shadow-yellow-500/25 transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-black" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300 group-hover:text-gray-200 leading-relaxed text-sm transition-colors">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyZett;