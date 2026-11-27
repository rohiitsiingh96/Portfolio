import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';

export const Achievements: React.FC = () => {
  return (
    <FadeInSection
      id="achievements"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <h2
            className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            {achievementsData.heading}
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-600">
            {achievementsData.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {achievementsData.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between border-t border-zinc-200 pt-5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-semibold text-zinc-950">
                    {item.title}
                  </h3>
                </div>

                {item.metric && (
                  <p className="mt-1.5 font-mono text-sm font-medium text-[#2D5A88] tabular-nums">
                    {item.metric}
                  </p>
                )}

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                  {item.description}
                </p>
              </div>

              {item.linkLabel && item.linkUrl && (
                <div className="mt-4">
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-800 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-[#2D5A88] hover:decoration-[#2D5A88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </FadeInSection>
  );
};
