import React from 'react';
import { educationData } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';

export const Education: React.FC = () => {
  return (
    <FadeInSection
      id="education"
      className="border-b border-zinc-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {educationData.heading}
            </h2>
            <p className="mt-2.5 text-[15px] text-zinc-600">
              Academic background &amp; schooling
            </p>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {educationData.entries.map((entry) => (
              <div
                key={entry.id}
                className="rounded-lg border border-zinc-200 bg-white p-6 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-zinc-950">
                      {entry.institution}
                    </h3>
                    <p className="mt-1 text-[15px] font-medium text-zinc-700">
                      {entry.qualification}
                    </p>
                    <p className="mt-1 text-sm text-zinc-500">
                      {entry.location}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="font-mono text-xs font-medium text-zinc-700 tabular-nums">
                      {entry.period}
                    </p>
                    <p className="mt-1 font-mono text-xs font-medium text-[#2D5A88] tabular-nums">
                      {entry.scoreLabel}: {entry.scoreValue}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </FadeInSection>
  );
};
