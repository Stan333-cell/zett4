import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyZett from './components/WhyZett';
import Services from './components/Services';
import Packages from './components/Packages';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Header />
      <Hero />
      <WhyZett />
      <Services />
      <Packages />
      <Gallery />
      <Testimonials />
      <CTASection />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;