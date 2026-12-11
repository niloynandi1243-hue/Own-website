import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { AboutPage } from './components/AboutPage';
import { AdminPage } from './components/admin/AdminPage';
import { BirdCompanion } from './components/BirdCompanion';
import { ContactPage } from './components/ContactPage';
import { DynamicPageBackground } from './components/DynamicPageBackground';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { GalleryPage } from './components/GalleryPage';
import { HobbiesPage } from './components/HobbiesPage';
import { HomePage } from './components/HomePage';
import { JourneyPage } from './components/JourneyPage';
import { Navbar } from './components/Navbar';
import { WelcomeBirdGate } from './components/WelcomeBirdGate';
import { WhatIDoPage } from './components/WhatIDoPage';
import { AppProvider, useApp } from './contexts/AppContext';
import type { RouteView } from './types/portfolio';

const PROGRESS_BAR_GRADIENTS: Record<RouteView, string> = {
  home: 'from-[#e7763e] via-[#e59c30] to-[#2d8f61] dark:from-[#f3c26b] dark:to-emerald-400',
  about: 'from-[#ee854f] to-[#d9622a] dark:from-[#f6cc7f] dark:to-[#e19f35]',
  'what-i-do': 'from-[#3c8ed1] to-[#246eab] dark:from-sky-400 dark:to-blue-500',
  journey: 'from-[#2d8f61] to-[#1d6f49] dark:from-emerald-400 dark:to-teal-500',
  hobbies: 'from-[#d85a86] to-[#b53d68] dark:from-rose-400 dark:to-pink-500',
  gallery: 'from-[#e59c30] to-[#c87b16] dark:from-amber-300 dark:to-amber-500',
  contact: 'from-[#4b65b8] to-[#344a96] dark:from-indigo-400 dark:to-indigo-500',
  admin: 'from-[#2d8f61] to-[#1d6f49] dark:from-emerald-400 dark:to-teal-500',
};

function ReadingProgressBar({ route }: { route: RouteView }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`fixed top-0 left-0 right-0 h-[3px] origin-left z-50 pointer-events-none bg-gradient-to-r ${PROGRESS_BAR_GRADIENTS[route]}`}
    />
  );
}

function AppShell() {
  const { route } = useApp();

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <DynamicPageBackground />
      <ReadingProgressBar route={route} />
      <WelcomeBirdGate />
      <BirdCompanion />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div
          key={route}
          initial={{ opacity: 0, y: 12, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.99 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="relative z-10 flex-1"
        >
          {route === 'home' && <HomePage />}
          {route === 'about' && <AboutPage />}
          {route === 'what-i-do' && <WhatIDoPage />}
          {route === 'journey' && <JourneyPage />}
          {route === 'hobbies' && <HobbiesPage />}
          {route === 'gallery' && <GalleryPage />}
          {route === 'contact' && <ContactPage />}
          {route === 'admin' && <AdminPage />}
        </motion.div>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
