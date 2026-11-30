import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';
import MobileBottomNav from './components/MobileBottomNav';
import { resumeData } from './data/resumeData';
import { Github, Facebook, Mail, ArrowUp, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-minimal-grid relative">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenResume={() => setResumeModalOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main>
        <Hero
          onOpenResume={() => setResumeModalOpen(true)}
          onNotify={showToast}
        />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection
          onOpenResume={() => setResumeModalOpen(true)}
          onNotify={showToast}
        />
      </main>

      {/* Minimal Footer (with bottom padding on mobile for floating dock) */}
      <footer className="pt-10 pb-24 md:py-10 border-t border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 flex items-center justify-center font-mono font-bold text-[10px]">
              JM
            </div>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 text-center sm:text-left">
              {resumeData.personal.name} • {resumeData.personal.location}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <a
              href={resumeData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950 dark:hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={resumeData.personal.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-950 dark:hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <Facebook className="w-3.5 h-3.5" />
              <span>Facebook</span>
            </a>
            <a
              href={`mailto:${resumeData.personal.email}`}
              className="hover:text-zinc-950 dark:hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
            <a
              href="#about"
              className="p-1.5 rounded-lg bg-zinc-200/70 dark:bg-zinc-900 hover:text-zinc-950 dark:hover:text-white border border-zinc-300/60 dark:border-zinc-800 transition-colors"
              title="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Bottom Navigation Dock */}
      <MobileBottomNav activeSection={activeSection} />

      {/* Interactive Resume Viewer Modal (PDF + Mobile Digital Reader) */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      {/* Floating Minimal Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-16 md:bottom-6 right-4 left-4 md:left-auto z-50 flex justify-center md:justify-end pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-mono font-medium shadow-2xl border border-zinc-700 dark:border-zinc-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}
