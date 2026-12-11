import { AboutPage } from './components/AboutPage';
import { AdminPage } from './components/admin/AdminPage';
import { ContactPage } from './components/ContactPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { GalleryPage } from './components/GalleryPage';
import { HobbiesPage } from './components/HobbiesPage';
import { HomePage } from './components/HomePage';
import { JourneyPage } from './components/JourneyPage';
import { Navbar } from './components/Navbar';
import { WhatIDoPage } from './components/WhatIDoPage';
import { AppProvider, useApp } from './contexts/AppContext';

function AppShell() {
  const { route } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <Navbar />
      <div className="flex-1">
        {route === 'home' && <HomePage />}
        {route === 'about' && <AboutPage />}
        {route === 'what-i-do' && <WhatIDoPage />}
        {route === 'journey' && <JourneyPage />}
        {route === 'hobbies' && <HobbiesPage />}
        {route === 'gallery' && <GalleryPage />}
        {route === 'contact' && <ContactPage />}
        {route === 'admin' && <AdminPage />}
      </div>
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
