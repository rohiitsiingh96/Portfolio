import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail } from 'lucide-react';
import { getDirectResumeDownloadUrl, personalInfo, socialLinks } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);
  const directResumeUrl = getDirectResumeDownloadUrl(personalInfo.resumeUrl);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(socialLinks.email.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <FadeInSection id="contact" className="bg-[#FAFAFA] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <h2
            className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Have an opportunity or an interesting idea?
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-zinc-600">
            I&apos;m always interested in connecting with developers, learning from new experiences, and exploring opportunities to build meaningful software.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={socialLinks.email.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2D5A88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{personalInfo.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#2D5A88]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            {directResumeUrl ? (
              <a
                href={directResumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Rohit_Raj_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
              >
                <Download className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88]"
              >
                <Download className="h-4 w-4 text-zinc-600" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-zinc-200/80 pt-7 text-sm font-medium">
            <a
              href={socialLinks.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A88]"
            >
              <Linkedin className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            </a>

            <a
              href={socialLinks.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A88]"
            >
              <Github className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            </a>

            <a
              href={socialLinks.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A88]"
            >
              <span>LeetCode</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            </a>

            <a
              href={socialLinks.codechef.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A88]"
            >
              <span>CodeChef</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            </a>

            <a
              href={socialLinks.hackerrank.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-zinc-600 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D5A88]"
            >
              <span>HackerRank</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
};
