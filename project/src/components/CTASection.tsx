import React from 'react';
import { ArrowRight, Phone, Calendar } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Large visible side orb */}
        <div className="absolute top-1/2 -translate-y-1/2 -right-32 w-80 h-80 bg-gradient-to-l from-yellow-400/15 via-yellow-500/8 to-transparent rounded-full blur-2xl animate-pulse"></div>
        
        {/* Large animated orbs */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-1/4 right-20 w-48 h-48 bg-yellow-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-yellow-400/8 rounded-full blur-3xl animate-pulse delay-500"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-yellow-300/6 rounded-full blur-2xl animate-pulse delay-700"></div>
        
        {/* Medium orbs */}
        <div className="absolute top-1/3 left-1/2 w-24 h-24 bg-gray-400/5 rounded-full blur-xl animate-pulse delay-300"></div>
        <div className="absolute bottom-1/3 right-1/3 w-28 h-28 bg-yellow-400/7 rounded-full blur-xl animate-pulse delay-1200"></div>
        <div className="absolute top-2/3 left-1/3 w-20 h-20 bg-gray-300/4 rounded-full blur-lg animate-pulse delay-800"></div>
        
        {/* Small floating orbs */}
        <div className="absolute top-16 right-1/4 w-3 h-3 bg-yellow-400/40 rounded-full animate-pulse delay-200"></div>
        <div className="absolute top-1/2 left-16 w-2 h-2 bg-yellow-300/50 rounded-full animate-pulse delay-600"></div>
        <div className="absolute bottom-1/4 left-1/2 w-4 h-4 bg-yellow-500/30 rounded-full animate-pulse delay-900"></div>
        <div className="absolute bottom-16 right-16 w-2 h-2 bg-gray-400/40 rounded-full animate-pulse delay-400"></div>
        <div className="absolute top-1/3 right-1/2 w-3 h-3 bg-yellow-400/35 rounded-full animate-pulse delay-1100"></div>
        
        {/* Tiny scattered dots */}
        <div className="absolute top-24 left-1/3 w-1 h-1 bg-yellow-400/60 rounded-full animate-pulse delay-100"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-gray-300/50 rounded-full animate-pulse delay-1300"></div>
        <div className="absolute bottom-32 left-2/3 w-1 h-1 bg-yellow-300/70 rounded-full animate-pulse delay-500"></div>
        <div className="absolute top-40 right-1/3 w-1 h-1 bg-yellow-500/50 rounded-full animate-pulse delay-800"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to Transform
              <span className="block text-yellow-400">Your Vehicle?</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join hundreds of satisfied customers who trust ZETT DETAILING for premium auto care.
            </p>
            <p className="text-gray-400 max-w-xl mx-auto mb-12">
              Book your appointment today and experience the difference that professional detailing makes.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button className="group bg-yellow-500 hover:bg-yellow-400 text-black px-10 py-5 rounded-lg font-bold text-xl transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/25 hover:scale-105 flex items-center space-x-3">
              <Calendar className="w-6 h-6" />
              <span>Book Appointment</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black px-10 py-5 rounded-lg font-bold text-xl transition-all duration-300 flex items-center space-x-3">
              <Phone className="w-6 h-6" />
              <span>Call Now</span>
            </button>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-8 pt-12 border-t border-gray-800">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Call Us</h3>
              <p className="text-gray-400">+40 123 456 789</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Working Hours</h3>
              <p className="text-gray-400">Mon-Sat: 8:00 - 18:00</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Quick Response</h3>
              <p className="text-gray-400">24h booking confirmation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;