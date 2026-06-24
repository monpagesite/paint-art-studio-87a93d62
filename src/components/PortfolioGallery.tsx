import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import type { ArtworkItem } from '../lib/siteContent';

export const PortfolioGallery: React.FC = () => {
  const { portfolio } = siteContent;
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxImage, setLightboxImage] = useState<ArtworkItem | null>(null);

  const filteredArtworks = portfolio.artworks.filter((artwork) => {
    if (activeFilter === 'All') return true;
    const filterMap: Record<string, string> = {
      'Originals': 'original',
      'Prints': 'print',
      'Commissions': 'commission',
    };
    return artwork.category === filterMap[activeFilter];
  });

  return (
    <>
      <section id="portfolio" className="bg-surface py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="font-body text-[14px] uppercase tracking-widest text-accent mb-3">
              {portfolio.overline}
            </p>
            <h2
              className="font-display font-semibold text-primary mb-4"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                letterSpacing: '-0.015em',
              }}
            >
              {portfolio.heading}
            </h2>
            <p className="font-body text-[18px] text-secondary mt-4 max-w-2xl mx-auto">
              {portfolio.subtext}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {portfolio.filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`font-body text-[16px] font-medium px-6 py-3 rounded-full transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-accent text-white border border-accent shadow-md'
                    : 'bg-white text-secondary border border-border hover:border-accent hover:text-accent'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Masonry Gallery Grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8">
            {filteredArtworks.map((artwork, index) => (
              <div
                key={artwork.id}
                className="inline-block w-full mb-8 group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  {/* Image Container */}
                  <div className="relative overflow-hidden cursor-pointer"
                    onClick={() => setLightboxImage(artwork)}
                  >
                    <img
                      src={artwork.imageUrl}
                      alt={artwork.title}
                      className="w-full h-auto object-cover"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2 text-white">
                        <Eye size={32} />
                        <span className="font-body text-sm font-medium tracking-wide">
                          View Details
                        </span>
                      </div>
                    </div>
                    {/* Sold Badge */}
                    {artwork.sold && (
                      <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-body font-medium uppercase tracking-wide">
                        Sold
                      </div>
                    )}
                  </div>

                  {/* Card Info */}
                  <div className="p-6">
                    <h3 className="font-display text-[24px] font-medium text-primary mb-2">
                      {artwork.title}
                    </h3>
                    <p className="font-body text-[14px] text-text-muted mb-3">
                      {artwork.dimensions} · {artwork.medium} · {artwork.year}
                    </p>
                    <p className="font-body text-[15px] text-secondary leading-relaxed mb-4">
                      {artwork.description}
                    </p>
                    {artwork.price && !artwork.sold && (
                      <p className="font-body text-[18px] font-semibold text-accent">
                        {artwork.price}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 text-white hover:text-accent transition-colors p-2"
            aria-label="Close lightbox"
          >
            <X size={32} />
          </button>
          <div
            className="max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative">
                <img
                  src={lightboxImage.imageUrl}
                  alt={lightboxImage.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h3 className="font-display text-4xl font-semibold text-primary mb-4">
                  {lightboxImage.title}
                </h3>
                <p className="font-body text-[16px] text-text-muted mb-6">
                  {lightboxImage.dimensions} · {lightboxImage.medium} · {lightboxImage.year}
                </p>
                <p className="font-body text-[17px] text-secondary leading-relaxed mb-6">
                  {lightboxImage.description}
                </p>
                {lightboxImage.price && !lightboxImage.sold ? (
                  <>
                    <p className="font-body text-[28px] font-semibold text-accent mb-6">
                      {lightboxImage.price}
                    </p>
                    <a
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        setLightboxImage(null);
                        const element = document.querySelector('#contact');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-accent text-white px-6 py-3 rounded-full font-body font-medium text-center hover:bg-accent-dark transition-colors"
                    >
                      Inquire About This Piece
                    </a>
                  </>
                ) : lightboxImage.sold ? (
                  <div className="bg-surface px-4 py-2 rounded-lg inline-block">
                    <p className="font-body text-sm text-text-muted uppercase tracking-wide">
                      This piece has been sold
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
