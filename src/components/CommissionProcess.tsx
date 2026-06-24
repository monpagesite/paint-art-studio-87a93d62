import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const CommissionProcess: React.FC = () => {
  const { commissions } = siteContent;
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const sectionHeight = rect.height;
      const viewportHeight = window.innerHeight;
      
      if (rect.top <= viewportHeight / 3 && rect.bottom >= viewportHeight / 3) {
        const scrollProgress = (viewportHeight / 3 - rect.top) / (sectionHeight - viewportHeight / 1.5);
        const stepIndex = Math.min(
          Math.floor(scrollProgress * commissions.steps.length),
          commissions.steps.length - 1
        );
        setActiveStep(Math.max(0, stepIndex));
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [commissions.steps.length]);

  return (
    <section id="commissions" ref={sectionRef} className="bg-background py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <p className="font-body text-[14px] uppercase tracking-widest text-accent mb-3">
            {commissions.overline}
          </p>
          <h2
            className="font-display font-semibold text-primary mb-4"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
              letterSpacing: '-0.015em',
            }}
          >
            {commissions.heading}
          </h2>
          <p className="font-body text-[18px] text-secondary mt-4 max-w-2xl mx-auto">
            {commissions.subtext}
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-20">
          {/* Left Column - Steps (Sticky on Desktop) */}
          <div className="lg:sticky lg:top-32 lg:self-start space-y-12">
            {commissions.steps.map((step, index) => (
              <div
                key={index}
                className={`transition-all duration-500 ${
                  index === activeStep ? 'opacity-100' : 'opacity-40'
                }`}
              >
                <div className="flex items-start gap-6">
                  {/* Number Badge */}
                  <div
                    className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center font-display text-xl font-semibold transition-all duration-500 ${
                      index <= activeStep
                        ? 'bg-accent text-white shadow-lg'
                        : 'bg-surface text-text-muted'
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <h3 className="font-display text-[28px] font-medium text-primary mb-3">
                      {step.title}
                    </h3>
                    <p className="font-body text-[17px] text-secondary leading-relaxed mb-6">
                      {step.description}
                    </p>

                    {/* Details List */}
                    <ul className="space-y-3">
                      {step.details.map((detail, detailIndex) => (
                        <li
                          key={detailIndex}
                          className="flex items-start gap-3 font-body text-[15px] text-secondary"
                        >
                          <Check size={20} className="flex-shrink-0 text-accent mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column - Case Study */}
          <div className="lg:min-h-screen flex items-center">
            {commissions.steps[activeStep].caseStudy && (
              <div className="bg-surface rounded-2xl p-8 md:p-12 shadow-lg">
                <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full font-body text-[13px] uppercase tracking-wide mb-6">
                  Case Study
                </div>
                
                <h4 className="font-display text-[24px] font-semibold text-primary mb-6">
                  {commissions.steps[activeStep].caseStudy!.clientType}
                </h4>

                <div className="space-y-6">
                  <div>
                    <p className="font-body text-[14px] uppercase tracking-wide text-text-muted mb-2">
                      Challenge
                    </p>
                    <p className="font-body text-[16px] text-secondary leading-relaxed">
                      {commissions.steps[activeStep].caseStudy!.challenge}
                    </p>
                  </div>

                  <div>
                    <p className="font-body text-[14px] uppercase tracking-wide text-text-muted mb-2">
                      Solution
                    </p>
                    <p className="font-body text-[16px] text-secondary leading-relaxed">
                      {commissions.steps[activeStep].caseStudy!.solution}
                    </p>
                  </div>

                  <div>
                    <p className="font-body text-[14px] uppercase tracking-wide text-text-muted mb-2">
                      Result
                    </p>
                    <p className="font-body text-[16px] text-secondary leading-relaxed">
                      {commissions.steps[activeStep].caseStudy!.result}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-block bg-accent text-white px-10 py-4 rounded-full font-body font-medium text-[17px] tracking-wide hover:bg-accent-dark hover:shadow-xl transition-all duration-300"
          >
            {commissions.cta}
          </a>
        </div>
      </div>
    </section>
  );
};
