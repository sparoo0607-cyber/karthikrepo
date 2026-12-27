import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Achievements from './sections/Achievements';
import Journey from './sections/Journey';
import Contact from './sections/Contact';

const OBSERVED_SECTIONS = ['home', 'about', 'projects', 'skills', 'journey', 'contact'];

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('kr-portfolio-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  });
  const [activeSection, setActiveSection] = useState('home');

  // Sync theme class with document root and persist selection
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('kr-portfolio-theme', theme);
  }, [theme]);

  // Track active section in viewport for Navbar indicator
  useEffect(() => {
    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      const triggerY = window.scrollY + Math.min(window.innerHeight * 0.32, 260);
      let current = OBSERVED_SECTIONS[0];

      for (const id of OBSERVED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= triggerY) {
          current = id;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const handleScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        {/* Warm Paper Grain Texture Overlay */}
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none fixed inset-0 z-40"
        />

        {/* Skip to Content Link for Keyboard Accessibility */}
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-md focus:border-[1.5px] focus:border-[var(--border-color)] focus:bg-[var(--accent-coral)] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#242522]"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Achievements />
          <Journey />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
