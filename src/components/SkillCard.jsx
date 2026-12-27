import { Code2, Database, Layers, LayoutTemplate, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const ICONS = {
  code: Code2,
  layout: LayoutTemplate,
  layers: Layers,
  database: Database,
  shield: ShieldCheck,
};

const TONE_BADGE = {
  teal: 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] dark:text-[#8ABEB9]',
  coral: 'bg-[var(--accent-coral-soft)] text-[#9B493D] dark:text-[var(--accent-coral)]',
  amber: 'bg-[#F2E2BE] text-[#7D5517] dark:bg-[#3A301F] dark:text-[#E5B869]',
};

export default function SkillCard({ category, index }) {
  const Icon = ICONS[category.icon] || Code2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.38, delay: index * 0.05 }}
      className="ink-card flex h-full flex-col p-5 sm:p-6"
    >
      <div className="flex items-center gap-3.5">
        <span
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-[var(--border-color)] shadow-[2px_2px_0px_#242522] dark:shadow-[2px_2px_0px_#0B0E11] ${
            TONE_BADGE[category.tone] || TONE_BADGE.teal
          }`}
        >
          <Icon size={19} strokeWidth={2} />
        </span>
        <h3 className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
          {category.title}
        </h3>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-md border-[1.5px] border-[var(--border-color)]/80 bg-[var(--bg-elevated)] px-3 py-1.5 text-[0.84rem] font-medium text-[var(--text-primary)] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-coral)]"
          >
            {skill}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
