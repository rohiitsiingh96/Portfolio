import React from 'react';
import { ArrowDownRight, Code2, Download, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { getDirectResumeDownloadUrl, personalInfo, socialLinks } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const directResumeUrl = getDirectResumeDownloadUrl(personalInfo.resumeUrl);

  return (
    <section
      id="home"
      className="border-b border-zinc-200/80 bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium tracking-wide text-[#2D5A88]">
            {personalInfo.availability}
          </p>

          <h1
            className="mt-5 text-[clamp(2.35rem,4.5vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-zinc-950"
            style={{ textWrap: 'balance' }}
          >
            Hi, I&apos;m {personalInfo.fullName}.
          </h1>

          <p className="mt-4 text-lg font-medium text-zinc-700 sm:text-xl">
            {personalInfo.headline}
          </p>

          <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.7] text-zinc-600 sm:text-base">
            {personalInfo.heroIntro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2D5A88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
            >
              <span>View My Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {directResumeUrl ? (
              <a
                href={directResumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Rohit_Raj_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
              >
                <Download className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
              >
                <Download className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            )}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-zinc-200/80 pt-7">
            <a
              href={socialLinks.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-zinc-600 transition-colors duration-150 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A88]"
            >
              <Github className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>{socialLinks.github.label}</span>
            </a>

            <a
              href={socialLinks.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-zinc-600 transition-colors duration-150 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A88]"
            >
              <Linkedin className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>{socialLinks.linkedin.label}</span>
            </a>

            <a
              href={socialLinks.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-zinc-600 transition-colors duration-150 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A88]"
            >
              <Code2 className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>{socialLinks.leetcode.label}</span>
            </a>

            <a
              href={socialLinks.codechef.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-zinc-600 transition-colors duration-150 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A88]"
            >
              <Terminal className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>{socialLinks.codechef.label}</span>
            </a>

            <a
              href={socialLinks.hackerrank.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-zinc-600 transition-colors duration-150 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A88]"
            >
              <Code2 className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>{socialLinks.hackerrank.label}</span>
            </a>

            <a
              href={socialLinks.email.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-zinc-600 transition-colors duration-150 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A88]"
            >
              <Mail className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>{socialLinks.email.label}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
