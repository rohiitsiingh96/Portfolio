import React from 'react';
import { aboutData } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';

export const About: React.FC = () => {
  return (
    <FadeInSection
      id="about"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {aboutData.heading}
            </h2>
            <p className="mt-3 text-sm text-zinc-500">
              Background &amp; engineering interests
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-5 text-[15.5px] leading-[1.75] text-zinc-700">
              {aboutData.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-8 sm:grid-cols-3">
              {aboutData.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium text-zinc-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-zinc-900">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
};
