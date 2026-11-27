import React from 'react';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="no-print border-t border-zinc-200/80 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-8">
        <p>
          &copy; {personalInfo.copyrightYear} {personalInfo.fullName}. All rights reserved.
        </p>
        <p>{personalInfo.location}</p>
      </div>
    </footer>
  );
};
