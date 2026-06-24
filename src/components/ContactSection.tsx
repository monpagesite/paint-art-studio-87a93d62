import React, { useState } from 'react';
import { MessageCircle, Send, MapPin, Mail, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
  const { contact } = siteContent;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission would be handled here
    alert('Thank you for your inquiry! We will get back to you soon.');
    setFormData({ name: '', email: '', interest: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="bg-surface py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-body text-[14px] uppercase tracking-widest text-accent mb-3">
            {contact.overline}
          </p>
          <h2
            className="font-display font-semibold text-primary mb-4"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
              letterSpacing: '-0.015em',
            }}
          >
            {contact.heading}
          </h2>
          <p className="font-body text-[18px] text-secondary mt-4 max-w-2xl mx-auto">
            {contact.subtext}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Preferred Contact */}
          <div className="space-y-8">
            {/* WhatsApp CTA */}
            <div className="bg-accent/5 border-2 border-accent rounded-2xl p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-accent text-white p-3 rounded-xl">
                  <MessageCircle size={28} />
                </div>
                <div>
                  <h3 className="font-display text-[24px] font-semibold text-primary">
                    {contact.preferredContact.method}
                  </h3>
                  <p className="font-body text-[14px] text-text-muted">
                    Fastest response time
                  </p>
                </div>
              </div>
              <p className="font-body text-[16px] text-secondary leading-relaxed mb-6">
                {contact.preferredContact.description}
              </p>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-body font-medium text-[16px] tracking-wide hover:bg-accent-dark hover:shadow-xl transition-all duration-300"
              >
                <MessageCircle size={20} />
                {contact.preferredContact.label}
              </a>
            </div>

            {/* Studio Info */}
            <div className="bg-white rounded-2xl p-8 shadow-sm space-y-6">
              <h3 className="font-display text-[20px] font-semibold text-primary mb-6">
                Studio Information
              </h3>
              
              <div className="flex items-start gap-4">
                <div className="bg-surface p-3 rounded-lg">
                  <MapPin className="text-accent" size={20} />
                </div>
                <div>
                  <p className="font-body text-[14px] uppercase tracking-wide text-text-muted mb-1">
                    Location
                  </p>
                  <p className="font-body text-[16px] text-secondary">
                    {contact.studioInfo.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-surface p-3 rounded-lg">
                  <Mail className="text-accent" size={20} />
                </div>
                <div>
                  <p className="font-body text-[14px] uppercase tracking-wide text-text-muted mb-1">
                    Email
                  </p>
                  <a
                    href={`mailto:${contact.studioInfo.email}`}
                    className="font-body text-[16px] text-secondary hover:text-accent transition-colors"
                  >
                    {contact.studioInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-surface p-3 rounded-lg">
                  <Clock className="text-accent" size={20} />
                </div>
                <div>
                  <p className="font-body text-[14px] uppercase tracking-wide text-text-muted mb-1">
                    Visits
                  </p>
                  <p className="font-body text-[16px] text-secondary">
                    {contact.studioInfo.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-lg">
            <h3 className="font-display text-[24px] font-semibold text-primary mb-2">
              {contact.alternativeContact.label}
            </h3>
            <p className="font-body text-[15px] text-text-muted mb-8">
              Fill out the form below and I'll respond within 48 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {contact.alternativeContact.fields.map((field) => {
                if (field.type === 'textarea') {
                  return (
                    <div key={field.name}>
                      <label
                        htmlFor={field.name}
                        className="block font-body text-[14px] font-medium text-primary mb-2"
                      >
                        {field.label}
                        {field.required && <span className="text-accent ml-1">*</span>}
                      </label>
                      <textarea
                        id={field.name}
                        name={field.name}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleChange}
                        required={field.required}
                        rows={5}
                        className="w-full px-4 py-3 border-2 border-border rounded-xl font-body text-[15px] focus:border-accent focus:outline-none transition-colors resize-none"
                      />
                    </div>
                  );
                }

                if (field.type === 'select' && field.options) {
                  return (
                    <div key={field.name}>
                      <label
                        htmlFor={field.name}
                        className="block font-body text-[14px] font-medium text-primary mb-2"
                      >
                        {field.label}
                        {field.required && <span className="text-accent ml-1">*</span>}
                      </label>
                      <select
                        id={field.name}
                        name={field.name}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleChange}
                        required={field.required}
                        className="w-full px-4 py-3 border-2 border-border rounded-xl font-body text-[15px] focus:border-accent focus:outline-none transition-colors bg-white"
                      >
                        <option value="">Select an option</option>
                        {field.options.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }

                return (
                  <div key={field.name}>
                    <label
                      htmlFor={field.name}
                      className="block font-body text-[14px] font-medium text-primary mb-2"
                    >
                      {field.label}
                      {field.required && <span className="text-accent ml-1">*</span>}
                    </label>
                    <input
                      type={field.type}
                      id={field.name}
                      name={field.name}
                      value={formData[field.name as keyof typeof formData]}
                      onChange={handleChange}
                      required={field.required}
                      className="w-full px-4 py-3 border-2 border-border rounded-xl font-body text-[15px] focus:border-accent focus:outline-none transition-colors"
                    />
                  </div>
                );
              })}

              <button
                type="submit"
                className="w-full bg-accent text-white px-8 py-4 rounded-full font-body font-medium text-[16px] tracking-wide hover:bg-accent-dark hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                {contact.alternativeContact.submitLabel}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
