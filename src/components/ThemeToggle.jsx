import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      className="relative inline-flex h-9 w-[68px] items-center justify-between rounded-full border-[1.5px] border-[var(--border-color)] bg-[var(--bg-surface)] px-2 shadow-[var(--shadow-offset-sm)] transition-colors hover:bg-[var(--bg-elevated)] cursor-pointer"
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
        className={`absolute top-[3px] h-[26px] w-[28px] rounded-full border-[1.5px] border-[var(--border-color)] bg-[var(--accent-coral)] ${
          isDark ? 'left-[3px]' : 'right-[3px]'
        }`}
      />
      <Moon
        size={14}
        strokeWidth={2.2}
        className={`relative z-10 transition-colors ${
          isDark ? 'text-[#242522]' : 'text-[var(--text-primary)]'
        }`}
      />
      <Sun
        size={14}
        strokeWidth={2.2}
        className={`relative z-10 transition-colors ${
          !isDark ? 'text-[#242522]' : 'text-[var(--text-primary)]'
        }`}
      />
    </button>
  );
}
