import { useCallback, useEffect, useState } from 'react';
import AboutUs from './components/AboutUs';
import ContactSection from './components/ContactSection';
import Header from './components/Header';
import MenuSection from './components/MenuSection';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const nextPath = normalizePath(href);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setCurrentPath(nextPath);

    if (nextPath === '/about-us/') {
      document.getElementById('about-us')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (nextPath === '/menu/') {
      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (nextPath === '/contact/') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (nextPath === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-canvas">
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <AboutUs onNavigate={handleNavigate} />
        <MenuSection />
        <ContactSection />
      </main>
    </div>
  );
}
