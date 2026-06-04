import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureCards from './components/FeatureCards';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="w-full bg-white text-[#111111] antialiased">
      {/* Navigation Header */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Work / Staggered Showcase Section */}
      <FeatureCards />

      {/* Services Listing Section */}
      <Services />

      {/* Client Testimonials Section */}
      <Testimonials />

      {/* Newsletter Block Section */}
      <Newsletter />

      {/* Footer Column Sections */}
      <Footer />
    </div>
  );
}
