import React from 'react';
import { Award } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const AboutSection: React.FC = () => {
  const { about } = siteContent;

  return (
    <section id="about" className="bg-surface py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Studio Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img
                src={about.imageUrl}
                alt="Artist in studio"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-2xl max-w-xs hidden md:block">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg">
                    <Award className="text-accent" size={24} />
                  </div>
                  <div>
                    <p className="font-body text-[13px] uppercase tracking-wide text-text-muted mb-1">
                      Recognition
                    </p>
                    <p className="font-body text-[14px] text-secondary leading-snug">
                      Featured in Architectural Digest's "Collector Homes"
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="order-1 lg:order-2">
            <p className="font-body text-[14px] uppercase tracking-widest text-accent mb-3">
              {about.overline}
            </p>
            <h2
              className="font-display font-semibold text-primary mb-8"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                letterSpacing: '-0.015em',
              }}
            >
              {about.heading}
            </h2>

            {/* Paragraphs */}
            <div className="space-y-6 mb-10">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-body text-[17px] text-secondary leading-[1.7]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Credentials */}
            <div className="border-t border-border pt-8">
              <p className="font-body text-[14px] uppercase tracking-wide text-text-muted mb-4">
                Background
              </p>
              <ul className="space-y-3">
                {about.credentials.map((credential, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 font-body text-[16px] text-secondary"
                  >
                    <span className="text-accent mt-1">•</span>
                    {credential}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.querySelector('#contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-block border-2 border-primary text-primary px-8 py-3 rounded-full font-body font-medium text-[16px] tracking-wide hover:bg-primary hover:text-white transition-all duration-300"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
