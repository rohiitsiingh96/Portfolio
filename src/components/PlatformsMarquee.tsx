import React from 'react';
import { platforms } from '../data/portfolioData';
import { BrandLogo } from './BrandLogos';
import { FadeInSection } from './FadeInSection';
import { MarqueeTrack } from './MarqueeTrack';

export const PlatformsMarquee: React.FC = () => {
  return (
    <FadeInSection
      id="platforms"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <h2
            className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Platforms I&apos;ve Worked With
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-600">
            Tools, platforms, and technologies that have supported my development journey.
          </p>
        </div>

        <div className="mt-12 rounded-lg border border-zinc-200/80 bg-white py-8">
          <MarqueeTrack
            items={platforms}
            repeatInGroup={2}
            durationSeconds={60}
            ariaLabel="Platforms and developer tools marquee"
            renderItem={(platform, key) => (
              <div
                key={key}
                className="flex w-36 shrink-0 flex-col items-center justify-center px-4 text-center sm:w-44 sm:px-6"
              >
                <div className="flex h-11 items-center justify-center">
                  <BrandLogo
                    logoKey={platform.logoKey}
                    className="h-8 w-auto max-w-[90px] object-contain"
                  />
                </div>
                <span className="mt-3 text-[13px] font-medium text-zinc-800 whitespace-nowrap">
                  {platform.name}
                </span>
              </div>
            )}
          />
        </div>
      </div>
    </FadeInSection>
  );
};
