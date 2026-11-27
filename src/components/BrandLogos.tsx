import React from 'react';
import type { LogoKey } from '../data/portfolioData';

interface BrandLogoProps {
  logoKey: LogoKey;
  className?: string;
}

/**
 * Clean, high-clarity vector brand marks rendered with original proportions
 * for dark/crisp contrast on white backgrounds.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ logoKey, className = 'h-9 w-auto' }) => {
  switch (logoKey) {
    case 'chandigarh-university':
      // Clean architectural emblem & wordmark fallback for Chandigarh University
      return (
        <div
          className={`inline-flex items-center justify-center rounded border border-zinc-200 bg-white px-2.5 py-1.5 ${className}`}
          aria-hidden="true"
        >
          <span className="font-semibold tracking-tight text-sm text-[#B91C1C]">CU</span>
          <span className="mx-1.5 h-3.5 w-px bg-zinc-200" />
          <span className="text-[11px] font-semibold tracking-wider text-zinc-800 uppercase">
            Univ
          </span>
        </div>
      );

    case 'gdg':
      // Official Google Developer Groups bracket mark
      return (
        <svg
          viewBox="0 0 64 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M20.5 7.5L8.2 18L20.5 28.5"
            stroke="#4285F4"
            strokeWidth="4.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 7.5L8.2 18"
            stroke="#EA4335"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          <path
            d="M43.5 7.5L55.8 18L43.5 28.5"
            stroke="#34A853"
            strokeWidth="4.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M43.5 7.5L55.8 18"
            stroke="#FBBC04"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'trailhead':
      // Official Salesforce Trailhead mountain badge silhouette
      return (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M20 4L35 28.5C35.8 29.8 34.9 31.5 33.3 31.5H6.7C5.1 31.5 4.2 29.8 5 28.5L20 4Z"
            fill="#032D60"
          />
          <path
            d="M20 4L26.2 14.2L22.5 16.4L20 13.5L17.5 16.4L13.8 14.2L20 4Z"
            fill="#FFFFFF"
          />
          <path
            d="M11 31.5C15.5 27.2 21 24.5 27.5 24.5L31.5 31.5H11Z"
            fill="#00A1E0"
          />
        </svg>
      );

    case 'github':
      // Official GitHub Octocat mark
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          className={`text-zinc-900 ${className}`}
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );

    case 'vscode':
      // Official Visual Studio Code ribbon mark
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M23.15 2.62L29.18 5.52C29.68 5.76 30 6.27 30 6.83V25.17C30 25.73 29.68 26.24 29.18 26.48L23.15 29.38C22.49 29.7 21.7 29.57 21.18 29.05L11.2 19.95L6.1 23.82C5.64 24.17 5 24.14 4.58 23.75L2.45 21.8C1.96 21.35 1.96 20.58 2.45 20.13L7.02 16L2.45 11.87C1.96 11.42 1.96 10.65 2.45 10.2L4.58 8.25C5 7.86 5.64 7.83 6.1 8.18L11.2 12.05L21.18 2.95C21.7 2.43 22.49 2.3 23.15 2.62ZM22.75 9.15L14.82 16L22.75 22.85V9.15Z"
            fill="#007ACC"
          />
        </svg>
      );

    case 'salesforce':
      // Official Salesforce cloud silhouette
      return (
        <svg
          viewBox="0 0 48 34"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M19.8 6.4C21.5 4.4 24.1 3.1 27 3.1C31.4 3.1 35.1 6.1 36.1 10.2C37.1 9.8 38.2 9.5 39.4 9.5C43.6 9.5 47 12.9 47 17.1C47 21.3 43.6 24.7 39.4 24.7C38.9 24.7 38.4 24.6 37.9 24.5C36.6 27.6 33.5 29.8 29.9 29.8C28.4 29.8 27 29.4 25.8 28.7C24.5 30.2 22.6 31.1 20.5 31.1C17.2 31.1 14.4 28.9 13.6 25.9C12.9 26.1 12.2 26.2 11.4 26.2C6.8 26.2 3 22.4 3 17.8C3 14.3 5.1 11.3 8.1 10C8.2 5.7 11.7 2.2 16.1 2.2C17.5 2.2 18.8 2.6 19.9 3.2"
            fill="#00A1E0"
          />
        </svg>
      );

    case 'leetcode':
      // Official LeetCode mark
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M21.9 22.2L17.9 26.2C16.1 28 13.1 28 11.3 26.2L6.8 21.7C5 19.9 5 16.9 6.8 15.1L14.9 7C16.7 5.2 19.7 5.2 21.5 7L23.5 9"
            stroke="#1F2937"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M14.3 7.6L19.1 2.8"
            stroke="#FFA116"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M15.2 18.4H26.2"
            stroke="#B3B3B3"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'postman':
      // Official Postman orange circle with rocket/orbit icon
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle cx="16" cy="16" r="13.5" fill="#FF6C37" />
          <path
            d="M11.2 20.8L20.8 11.2M20.8 11.2L15.4 12.2M20.8 11.2L19.8 16.6"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="13.2" cy="18.8" r="2" fill="#FFFFFF" />
        </svg>
      );

    case 'mongodb':
      // Official MongoDB leaf mark
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M16 3C16 3 22.8 9.9 22.8 17.6C22.8 23.1 19.1 26.6 16.5 27.7L16 29.5L15.5 27.7C12.9 26.6 9.2 23.1 9.2 17.6C9.2 9.9 16 3 16 3Z"
            fill="#00684A"
          />
          <path
            d="M16 3C16 3 22.8 9.9 22.8 17.6C22.8 23.1 19.1 26.6 16.5 27.7L16 26.5V3Z"
            fill="#13AA52"
          />
        </svg>
      );

    case 'mysql':
      // Clean MySQL mark with dolphin fin silhouette & typography
      return (
        <svg
          viewBox="0 0 56 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M11 22C13 15 19 9 27 8C24.5 11.2 23.8 13.8 24.4 16.5C27.2 14.5 31.2 14.2 34.5 15.8C31.5 16.6 29.8 18.2 29.5 20.5"
            stroke="#00758F"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="28"
            y="28"
            textAnchor="middle"
            fill="#00758F"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Manrope, sans-serif"
          >
            MySQL
          </text>
        </svg>
      );

    case 'vercel':
      // Official Vercel triangle mark
      return (
        <svg
          viewBox="0 0 32 28"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          className={`text-zinc-950 ${className}`}
          aria-hidden="true"
        >
          <path d="M16 2L30 26H2L16 2Z" />
        </svg>
      );

    case 'google-cloud':
      // Official Google Cloud emblem
      return (
        <svg
          viewBox="0 0 40 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M25.6 11.3C24.1 7.6 20.4 5 16.1 5C10.5 5 6 9.5 6 15.1C6 15.5 6 15.9 6.1 16.3"
            stroke="#EA4335"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M25.6 11.3C29.8 11.4 33.2 14.9 33.2 19.1C33.2 23.4 29.7 26.9 25.4 26.9H13.6"
            stroke="#4285F4"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M6.1 16.3C4.8 17.6 4 19.4 4 21.4C4 25.4 7.2 26.9 11.2 26.9H13.6"
            stroke="#FBBC05"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M11.2 26.9H17.5"
            stroke="#34A853"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'autocad':
      // Official AutoCAD crimson geometric 'A' ribbon mark
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path d="M18 4L29.5 30H23.2L18 17.8L12.8 30H6.5L18 4Z" fill="#C4161C" />
          <path d="M13.6 22.5H22.4L24.2 26.8H11.8L13.6 22.5Z" fill="#8C1014" />
        </svg>
      );

    case 'google-colab':
      // Official Google Colab interlocking amber/orange infinity loops
      return (
        <svg
          viewBox="0 0 48 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M17.5 23.5C13.36 23.5 10 20.14 10 16C10 11.86 13.36 8.5 17.5 8.5C19.6 8.5 21.5 9.36 22.85 10.75"
            stroke="#F9AB00"
            strokeWidth="4.4"
            strokeLinecap="round"
          />
          <path
            d="M30.5 8.5C34.64 8.5 38 11.86 38 16C38 20.14 34.64 23.5 30.5 23.5C28.4 23.5 26.5 22.64 25.15 21.25"
            stroke="#E8710A"
            strokeWidth="4.4"
            strokeLinecap="round"
          />
          <circle cx="24" cy="16" r="3.4" fill="#F9AB00" />
        </svg>
      );

    case 'google-ai-studio':
      // Official Google AI Studio four-point Gemini star with clean blue gradient tone
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M18 4C18.5 11.8 24.2 17.5 32 18C24.2 18.5 18.5 24.2 18 32C17.5 24.2 11.8 18.5 4 18C11.8 17.5 17.5 11.8 18 4Z"
            fill="#1A73E8"
          />
          <circle cx="28.5" cy="8.5" r="2.2" fill="#4285F4" />
        </svg>
      );

    case 'github-copilot':
      // Official GitHub Copilot visor/headset silhouette
      return (
        <svg
          viewBox="0 0 36 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M18 5C11.5 5 6.8 9.2 6.5 15.2L5 17.5V21.5C5 22.6 5.9 23.5 7 23.5H9.2C10.8 25.6 14.1 27 18 27C21.9 27 25.2 25.6 26.8 23.5H29C30.1 23.5 31 22.6 31 21.5V17.5L29.5 15.2C29.2 9.2 24.5 5 18 5Z"
            fill="#18181B"
          />
          <rect x="9.5" y="13.5" width="17" height="8" rx="3.5" fill="#FFFFFF" />
          <rect x="13" y="15.8" width="2.6" height="3.6" rx="1.2" fill="#18181B" />
          <rect x="20.4" y="15.8" width="2.6" height="3.6" rx="1.2" fill="#18181B" />
        </svg>
      );

    case 'codechef':
      // Clean CodeChef chef-hat / pot mark
      return (
        <svg
          viewBox="0 0 36 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M10.5 17.5C8.5 17.5 7 15.9 7 14C7 12.2 8.4 10.7 10.2 10.5C11 7.6 13.7 5.5 17 5.5C18.2 5.5 19.3 5.8 20.3 6.3C21.2 5.8 22.2 5.5 23.3 5.5C26.7 5.5 29.4 8.2 29.4 11.5C29.4 12 29.3 12.5 29.1 13C30.3 13.6 31 14.8 31 16.2C31 18.2 29.4 19.8 27.4 19.8H10.5V17.5Z"
            stroke="#5B4638"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <rect x="10.5" y="21.5" width="16.5" height="4.5" rx="1.5" fill="#5B4638" />
        </svg>
      );

    case 'hackerrank':
      // Official HackerRank green hexagon with crisp 'H' & cursor block
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M18 3L30.5 10.2V24.6L18 31.8L5.5 24.6V10.2L18 3Z"
            fill="#00EA64"
          />
          <path
            d="M12.2 12V23.2M20.2 12V23.2M12.2 17.6H20.2"
            stroke="#111827"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect x="22.8" y="19.6" width="3" height="3.6" fill="#111827" />
        </svg>
      );

    default:
      return null;
  }
};
