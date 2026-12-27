import { Code2, Compass, Layers, Network, Shield, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

const ICONS = {
  terminal: Terminal,
  network: Network,
  code: Code2,
  layers: Layers,
  compass: Compass,
  shield: Shield,
};

export default function TimelineItem({ milestone, index, isLast }) {
  const Icon = ICONS[milestone.icon] || Code2;

  return (
    <motion.li
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.38, delay: index * 0.05 }}
      className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
    >
      {/* Mobile & Tablet Vertical Connector */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute top-12 left-[21px] h-[calc(100%-24px)] w-[1.5px] bg-[var(--border-color)]/45 lg:hidden"
        />
      )}

      {/* Node Icon Circle */}
      <div className="relative z-10 flex shrink-0 flex-col items-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--accent-teal)] shadow-[var(--shadow-offset-sm)] transition-colors hover:bg-[var(--accent-coral)] hover:text-[#242522] dark:text-[#8ABEB9] dark:hover:text-[#242522]">
          <Icon size={18} strokeWidth={2.1} />
        </div>
        <span className="font-mono-tech mt-2.5 rounded border border-[var(--border-color)]/60 bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
          {milestone.step}
        </span>
      </div>

      {/* Content */}
      <div className="pb-8 lg:mt-4 lg:pb-0">
        <h3 className="text-[0.98rem] font-bold leading-snug text-[var(--text-primary)]">
          {milestone.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {milestone.summary}
        </p>
      </div>
    </motion.li>
  );
}
