import React from 'react';
import { organizations } from '../data/portfolioData';
import { BrandLogo } from './BrandLogos';
import { FadeInSection } from './FadeInSection';
import { MarqueeTrack } from './MarqueeTrack';

export const JourneyMarquee: React.FC = () => {
  return (
    <FadeInSection
      id="journey"
      className="border-b border-zinc-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <h2
            className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Organizations &amp; Communities
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-600">
            Organizations and communities that have been part of my learning journey.
          </p>
        </div>

        <div className="mt-12 border-y border-zinc-200/80 bg-white py-8">
          <MarqueeTrack
            items={organizations}
            repeatInGroup={4}
            durationSeconds={42}
            ariaLabel="Organizations and communities marquee"
            renderItem={(org, key) => (
              <div
                key={key}
                className="flex w-56 shrink-0 flex-col items-center justify-center px-6 text-center sm:w-64 sm:px-8"
              >
                <div className="flex h-12 items-center justify-center">
                  <BrandLogo logoKey={org.logoKey} className="h-9 w-auto object-contain" />
                </div>
                <span className="mt-3.5 text-sm font-medium text-zinc-900 whitespace-nowrap">
                  {org.name}
                </span>
                <span className="mt-0.5 text-xs text-zinc-500 whitespace-nowrap">
                  {org.context}
                </span>
              </div>
            )}
          />
        </div>
      </div>
    </FadeInSection>
  );
};
