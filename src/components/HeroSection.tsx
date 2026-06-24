import React from 'react';
import { ChevronDown } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const { hero } = siteContent;

  const handleScrollDown = () => {
    const portfolioSection = document.querySelector('#portfolio');
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen bg-background relative">
      <div className="grid md:grid-cols-[55fr_45fr] min-h-screen">
        {/* Left Column - Content */}
        <div className="flex flex-col justify-center px-6 md:px-12 lg:px-20 py-32 md:py-0 order-2 md:order-1">
          <div className="max-w-xl">
            {/* Badge */}
            <div className="inline-block border border-accent text-accent px-4 py-1.5 rounded-full font-body text-[13px] uppercase tracking-widest mb-6">
              {hero.badge}
            </div>

            {/* Headline */}
            <h1 className="font-display font-semibold text-primary leading-[1.1] tracking-tight mb-6"
              style={{ 
                fontSize: 'clamp(2.5rem, 7vw, 5.25rem)',
                letterSpacing: '-0.02em'
              }}
            >
              {hero.headline}
            </h1>

            {/* Subtext */}
            <p className="font-body text-[19px] leading-[1.7] text-secondary mb-10 max-w-[520px]">
              {hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.querySelector('#portfolio');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-accent text-white px-8 py-4 rounded-full font-body font-medium text-[16px] tracking-wide hover:bg-accent-dark hover:shadow-xl transition-all duration-300 text-center"
              >
                {hero.primaryCta}
              </a>
              <a
                href="#commissions"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.querySelector('#commissions');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border-2 border-primary text-primary px-8 py-4 rounded-full font-body font-medium text-[16px] tracking-wide hover:bg-primary hover:text-white transition-all duration-300 text-center"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <button
            onClick={handleScrollDown}
            className="absolute bottom-12 left-6 md:left-12 lg:left-20 flex flex-col items-center gap-2 text-text-muted hover:text-accent transition-colors cursor-pointer group"
          >
            <span className="font-body text-[14px] tracking-wide">
              {hero.scrollIndicator}
            </span>
            <ChevronDown 
              size={20} 
              className="animate-bounce group-hover:translate-y-1 transition-transform" 
            />
          </button>
        </div>

        {/* Right Column - Featured Artwork */}
        <div className="relative h-[50vh] md:h-full order-1 md:order-2">
          <img
            src={hero.featuredArtwork.imageUrl}
            alt={hero.featuredArtwork.title}
            className="absolute inset-0 w-full h-full object-cover shadow-2xl"
          />
          
          {/* Image Credit Overlay */}
          <div className="absolute bottom-0 right-0 bg-black/40 backdrop-blur-sm text-white px-4 py-2 rounded-tl-lg">
            <p className="font-body text-[12px]">
              "{hero.featuredArtwork.title}" — {hero.featuredArtwork.dimensions} — {hero.featuredArtwork.medium} — {hero.featuredArtwork.year}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
