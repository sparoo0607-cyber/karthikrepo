import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  href,
  external = false,
  className = '',
  onClick,
  ...props
}) {
  const variants = {
    primary:
      'bg-[var(--accent-coral)] text-[#1D1E1B] hover:bg-[#E19387]',
    secondary:
      'bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]',
    teal:
      'bg-[var(--accent-teal)] text-[#FFFDF8] hover:brightness-105',
  };

  const baseClasses =
    'inline-flex items-center justify-center gap-2.5 rounded-lg border-2 border-[var(--ink)] px-5 py-3 text-sm sm:text-base font-semibold tracking-wide transition-all duration-150 shadow-[var(--shadow-offset-sm)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[var(--shadow-offset-md)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_var(--ink)] cursor-pointer select-none';

  const combined = `${baseClasses} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={combined}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={combined}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
