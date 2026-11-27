import React from 'react';
import { skillCategories } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';

export const Skills: React.FC = () => {
  return (
    <FadeInSection
      id="skills"
      className="border-b border-zinc-200/80 bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Technical Skills
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-600">
              Languages, frameworks, databases, and developer tooling I use across academic and personal projects.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-zinc-200 border-y border-zinc-200">
              {skillCategories.map((category) => (
                <div
                  key={category.id}
                  className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <h3 className="text-sm font-semibold text-zinc-900 sm:col-span-4">
                    {category.title}
                  </h3>
                  <ul
                    aria-label={category.title}
                    className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-zinc-700 sm:col-span-8"
                  >
                    {category.skills.map((skill, idx) => (
                      <React.Fragment key={skill}>
                        <li className="font-medium text-zinc-800">{skill}</li>
                        {idx < category.skills.length - 1 && (
                          <li aria-hidden="true" className="text-zinc-300 select-none">
                            ·
                          </li>
                        )}
                      </React.Fragment>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
};
