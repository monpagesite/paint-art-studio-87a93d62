import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioGallery } from './components/PortfolioGallery';
import { CommissionProcess } from './components/CommissionProcess';
import { AboutSection } from './components/AboutSection';
import { FeaturedShop } from './components/FeaturedShop';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <PortfolioGallery />
        <CommissionProcess />
        <AboutSection />
        <FeaturedShop />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
