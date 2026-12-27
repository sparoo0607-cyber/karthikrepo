import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b-[1.5px] border-[var(--border-color)] bg-[var(--bg-primary)]/95 backdrop-blur-sm'
          : 'border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/95 backdrop-blur-xs'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Logo + Divider */}
        <a
          href="#home"
          className="group flex items-center gap-3.5 text-[var(--text-primary)] no-underline"
        >
          <span className="font-display text-[1.7rem] leading-none tracking-tight transition-transform duration-150 group-hover:-rotate-3">
            KR.
          </span>
          <span
            aria-hidden="true"
            className="hidden h-5 w-[1.5px] bg-[var(--border-subtle)] sm:inline-block"
          />
          <span className="font-mono-tech hidden text-[11px] tracking-[0.16em] text-[var(--text-muted)] lg:inline-block">
            Portfolio
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative isolate inline-block rounded-md px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#242522]'
                      : 'text-[var(--text-primary)] hover:text-[var(--accent-coral)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 z-0 rounded-md border-[1.5px] border-[var(--border-color)] bg-[var(--accent-coral)] shadow-[2px_2px_0px_#242522] dark:shadow-[2px_2px_0px_#0B0E11]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-[1.5px] border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-offset-sm)] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t-[1.5px] border-[var(--border-color)] bg-[var(--bg-surface)] md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1.5 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={handleLinkClick}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-center justify-between rounded-lg border-[1.5px] px-4 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'border-[var(--border-color)] bg-[var(--accent-coral)] text-[#242522] shadow-[var(--shadow-offset-sm)]'
                          : 'border-transparent text-[var(--text-primary)] hover:border-[var(--border-subtle)] hover:bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-tech text-xs opacity-70">#{item.id}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
