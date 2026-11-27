import { useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { CertificationsMarquee } from './components/CertificationsMarquee';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { JourneyMarquee } from './components/JourneyMarquee';
import { Navbar } from './components/Navbar';
import { PlatformsMarquee } from './components/PlatformsMarquee';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { Skills } from './components/Skills';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <JourneyMarquee />
        <PlatformsMarquee />
        <CertificationsMarquee />
        <Skills />
        <Projects />
        <Achievements />
        <Education />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
