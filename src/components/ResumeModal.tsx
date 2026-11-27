import React, { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  educationData,
  personalInfo,
  projects,
  skillCategories,
  socialLinks,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTextSummary = () => {
    const resumeText = [
      `${personalInfo.fullName}`,
      `${personalInfo.headline}`,
      `${personalInfo.location} | ${personalInfo.email}`,
      `GitHub: ${socialLinks.github.handle} | LinkedIn: ${socialLinks.linkedin.handle} | LeetCode: ${socialLinks.leetcode.handle} | CodeChef: ${socialLinks.codechef.handle} | HackerRank: ${socialLinks.hackerrank.handle}`,
      '',
      'EDUCATION',
      ...educationData.entries.map(
        (entry) =>
          `${entry.institution} — ${entry.qualification}\n${entry.location} | ${entry.period} | ${entry.scoreLabel}: ${entry.scoreValue}`
      ),
      '',
      'TECHNICAL SKILLS',
      ...skillCategories.map((cat) => `${cat.title}: ${cat.skills.join(', ')}`),
      '',
      'PROJECTS',
      ...projects.map(
        (proj) =>
          `- ${proj.title} (${proj.techStack.join(', ')})\n  ${proj.description}\n  Features: ${proj.features.join('; ')}`
      ),
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Rohit_Raj_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-zinc-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print sticky top-0 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white px-6 py-4">
          <div>
            <h2 id="resume-modal-title" className="text-base font-semibold text-zinc-950">
              Resume Preview
            </h2>
            <p className="text-xs text-zinc-500">
              Set <code className="font-mono">resumeUrl</code> in{' '}
              <code className="font-mono">src/data/portfolioData.ts</code> to link your hosted PDF directly.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2D5A88]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTextSummary}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download TXT</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-10">
          <div className="border-b border-zinc-200 pb-5">
            <h3 className="text-2xl font-bold tracking-tight text-zinc-950">
              {personalInfo.fullName}
            </h3>
            <p className="mt-1 text-sm font-medium text-zinc-700">
              {personalInfo.headline}
            </p>
            <p className="mt-2 text-xs text-zinc-500">
              {personalInfo.location} · {personalInfo.email} · {socialLinks.github.handle} ·{' '}
              {socialLinks.linkedin.handle}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
              Education
            </h4>
            <div className="mt-2 space-y-3">
              {educationData.entries.map((entry) => (
                <div key={entry.id}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <p className="text-sm font-semibold text-zinc-900">
                      {entry.institution} — {entry.qualification}
                    </p>
                    <p className="font-mono text-xs text-zinc-600 tabular-nums">
                      {entry.period}
                    </p>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-600">
                    {entry.location} · {entry.scoreLabel}: {entry.scoreValue}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
              Technical Skills
            </h4>
            <div className="mt-2 space-y-1.5 text-xs text-zinc-700">
              {skillCategories.map((cat) => (
                <p key={cat.id}>
                  <span className="font-semibold text-zinc-900">{cat.title}:</span>{' '}
                  {cat.skills.join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
              Selected Projects
            </h4>
            <div className="mt-3 space-y-4">
              {projects.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-zinc-900">{project.title}</p>
                    <p className="text-xs text-zinc-500">{project.techStack.join(' · ')}</p>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
