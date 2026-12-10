import { AdminPage } from './components/admin/AdminPage';
import { ContactPage } from './components/ContactPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { GalleryPage } from './components/GalleryPage';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { AppProvider, useApp } from './contexts/AppContext';

function AppShell() {
  const { route } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <Navbar />
      <div className="flex-1">
        {route === 'home' && <HomePage />}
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
