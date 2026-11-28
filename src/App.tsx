import React, { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageRoute } from './data/fdrData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsMediaPage } from './pages/ProjectsMediaPage';
import { ContactPage } from './pages/ContactPage';

function resolveRouteFromLocation(): PageRoute {
  const path = window.location.pathname.toLowerCase();
  if (path.startsWith('/services')) return 'services';
  if (path.startsWith('/projects') || path.startsWith('/videos')) return 'projects';
  if (path.startsWith('/contact')) return 'contact';
  return 'home';
}

function getPathForPage(page: PageRoute, hash?: string): string {
  const base =
    page === 'home'
      ? '/'
      : page === 'services'
      ? '/services'
      : page === 'projects'
      ? '/projects'
      : '/contact';
  return hash ? `${base}#${hash}` : base;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => resolveRouteFromLocation());

  const handleNavigate = useCallback((page: PageRoute, hash?: string) => {
    const nextUrl = getPathForPage(page, hash);
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({ page, hash }, '', nextUrl);
    }
    setCurrentPage(page);

    window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (hash) {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }, 120);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(resolveRouteFromLocation());
      window.setTimeout(() => ScrollTrigger.refresh(), 60);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFAF7] text-[#293943] overflow-x-clip">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'projects' && <ProjectsMediaPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage />}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
