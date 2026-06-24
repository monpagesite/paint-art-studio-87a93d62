import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const FeaturedShop: React.FC = () => {
  const { shop } = siteContent;
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="shop" className="bg-background py-20 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <p className="font-body text-[14px] uppercase tracking-widest text-accent mb-3">
              {shop.overline}
            </p>
            <h2
              className="font-display font-semibold text-primary mb-4"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                letterSpacing: '-0.015em',
              }}
            >
              {shop.heading}
            </h2>
            <p className="font-body text-[18px] text-secondary max-w-xl">
              {shop.subtext}
            </p>
          </div>

          {/* Scroll Controls */}
          <div className="flex gap-3 mt-6 md:mt-0">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full border-2 border-border hover:border-accent hover:text-accent transition-all duration-300"
              aria-label="Scroll left"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full border-2 border-border hover:border-accent hover:text-accent transition-all duration-300"
              aria-label="Scroll right"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto pb-6 px-6 md:px-12 scroll-smooth no-scrollbar"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {shop.featuredWorks.map((work, index) => (
          <div
            key={work.id}
            className="flex-shrink-0 w-[320px] md:w-[380px] group"
            style={{
              animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
            }}
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/5]">
                <img
                  src={work.imageUrl}
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {work.available && (
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-body font-medium uppercase tracking-wide shadow-lg">
                    Available
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-display text-[22px] font-medium text-primary mb-2">
                  {work.title}
                </h3>
                <p className="font-body text-[14px] text-text-muted mb-4">
                  {work.dimensions} · {work.medium}
                </p>
                <div className="flex items-center justify-between">
                  <p className="font-body text-[20px] font-semibold text-accent">
                    {work.price}
                  </p>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector('#contact');
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="font-body text-[14px] font-medium text-primary hover:text-accent transition-colors underline"
                  >
                    Inquire
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All CTA */}
      <div className="text-center mt-12">
        <a
          href="#portfolio"
          onClick={(e) => {
            e.preventDefault();
            const element = document.querySelector('#portfolio');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-block border-2 border-primary text-primary px-8 py-3 rounded-full font-body font-medium text-[16px] tracking-wide hover:bg-primary hover:text-white transition-all duration-300"
        >
          {shop.viewAllCta}
        </a>
      </div>
    </section>
  );
};
