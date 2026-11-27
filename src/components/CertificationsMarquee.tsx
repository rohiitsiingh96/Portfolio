import React, { useEffect, useState } from 'react';
import { Award, ExternalLink, X } from 'lucide-react';
import { certifications, type CertificationItem } from '../data/portfolioData';
import { FadeInSection } from './FadeInSection';
import { MarqueeTrack } from './MarqueeTrack';

export const CertificationsMarquee: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCert(null);
      }
    };

    if (selectedCert) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedCert]);

  return (
    <FadeInSection
      id="certifications"
      className="border-b border-zinc-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <h2
            className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Certifications
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-600">
            Verified credentials, technical courses, and platform certifications completed along my learning path.
          </p>
        </div>

        <div className="mt-12 rounded-lg border border-zinc-200/80 bg-white py-8">
          <MarqueeTrack
            items={certifications}
            repeatInGroup={2}
            durationSeconds={54}
            ariaLabel="Certifications marquee"
            renderItem={(cert, key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="group flex w-60 shrink-0 cursor-pointer flex-col items-center px-3 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D5A88] sm:w-68 sm:px-4"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded border border-zinc-200 bg-[#F8F9FA] transition-colors duration-150 group-hover:border-zinc-300">
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-3.5 text-left">
                      <div className="flex items-center justify-between border-b border-zinc-200/80 pb-2">
                        <span className="text-[10px] font-medium tracking-wide text-zinc-400 uppercase">
                          Certificate
                        </span>
                        <Award
                          className="h-3.5 w-3.5 text-[#2D5A88]"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="my-auto py-1">
                        <p className="line-clamp-2 text-xs font-semibold text-zinc-800">
                          {cert.title}
                        </p>
                        <p className="mt-1 truncate text-[10.5px] text-zinc-500">
                          {cert.issuer}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-zinc-200/70 pt-1.5 text-[10px] text-zinc-400">
                        <span>Template Preview</span>
                        <span className="font-mono tabular-nums">{cert.year}</span>
                      </div>
                    </div>
                  )}
                </div>

                <span className="mt-3 max-w-full truncate text-sm font-medium text-zinc-900">
                  {cert.title}
                </span>
                <span className="mt-0.5 max-w-full truncate text-xs text-zinc-500">
                  {cert.issuer}
                </span>
              </button>
            )}
          />
        </div>
      </div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-zinc-200 bg-white p-6 shadow-lg sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-zinc-500">
                  {selectedCert.issuer} · {selectedCert.year}
                </p>
                <h3
                  id="cert-modal-title"
                  className="mt-1 text-xl font-semibold tracking-tight text-zinc-950"
                >
                  {selectedCert.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-md border border-zinc-200 bg-[#F8F9FA]">
              {selectedCert.imageUrl ? (
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <Award className="h-8 w-8 text-[#2D5A88]" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-zinc-900">
                    {selectedCert.title}
                  </p>
                  <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-zinc-500">
                    Certificate image placeholder. Add your image path to{' '}
                    <code className="font-mono text-zinc-700">imageUrl</code> inside{' '}
                    <code className="font-mono text-zinc-700">src/data/portfolioData.ts</code>{' '}
                    to display your certificate here.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-zinc-200 pt-5">
              {selectedCert.credentialUrl ? (
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D5A88] hover:text-[#1E4068]"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-xs text-zinc-500">
                  Editable template entry in <code className="font-mono">portfolioData.ts</code>
                </span>
              )}

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="cursor-pointer rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </FadeInSection>
  );
};
