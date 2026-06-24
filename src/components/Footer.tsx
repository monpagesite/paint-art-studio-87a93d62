import React, { useState } from 'react';
import { Instagram, Mail, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Footer: React.FC = () => {
  const { footer } = siteContent;
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Left Column - Brand & Newsletter */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-3xl font-semibold text-primary mb-4">
              {siteContent.header.logo}
            </h3>
            <p className="font-body text-[16px] text-secondary leading-relaxed mb-8 max-w-md">
              {footer.tagline}
            </p>

            {/* Newsletter Signup */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="font-display text-[20px] font-semibold text-primary mb-2">
                {footer.newsletter.heading}
              </h4>
              <p className="font-body text-[14px] text-text-muted mb-4">
                {footer.newsletter.description}
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={footer.newsletter.placeholder}
                  required
                  className="flex-1 px-4 py-3 border-2 border-border rounded-xl font-body text-[14px] focus:border-accent focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="bg-accent text-white px-4 py-3 rounded-xl hover:bg-accent-dark transition-colors flex-shrink-0"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>

          {/* Right Column - Links */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
            {footer.sections.map((section, index) => (
              <div key={index}>
                <h4 className="font-body text-[14px] uppercase tracking-wide text-text-muted mb-4">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          if (link.href.startsWith('#')) {
                            e.preventDefault();
                            const element = document.querySelector(link.href);
                            if (element) element.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        className="font-body text-[15px] text-secondary hover:text-accent transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Social Links */}
            <div>
              <h4 className="font-body text-[14px] uppercase tracking-wide text-text-muted mb-4">
                Follow
              </h4>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white p-3 rounded-lg shadow-sm hover:shadow-md hover:text-accent transition-all duration-300"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="mailto:hello@paintartstudio.com"
                  className="bg-white p-3 rounded-lg shadow-sm hover:shadow-md hover:text-accent transition-all duration-300"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-[14px] text-text-muted">
              {footer.copyright}
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="font-body text-[14px] text-text-muted hover:text-accent transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="font-body text-[14px] text-text-muted hover:text-accent transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
