import { motion } from 'framer-motion';

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = 'left',
  rightSlot = null,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-9 sm:mb-11 ${align === 'center' ? 'text-center' : ''}`}
    >
      <div
        className={`flex flex-wrap items-center gap-4 ${
          align === 'center' ? 'justify-center' : 'justify-between'
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="editorial-tag">
            <span>{label}</span>
          </div>
          <span
            aria-hidden="true"
            className="hidden h-[1.5px] w-14 bg-[var(--border-subtle)] sm:inline-block"
          />
        </div>
        {rightSlot}
      </div>

      {title && (
        <h2 className="font-display mt-4 text-3xl leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem]">
          {title}
        </h2>
      )}

      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.06rem]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
