import { ArrowUpRight, ShieldAlert, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const STATUS_STYLES = {
  live: 'bg-[#557F7B] text-[#FFFDF8]',
  hackathon: 'bg-[var(--accent-coral)] text-[#242522]',
  exploring: 'bg-[#D8C9B5] text-[#242522] dark:bg-[#3A352A] dark:text-[#F3EBDD]',
};

const STATUS_LABELS = {
  LIVE: 'Live',
  'HACKATHON PROJECT': 'Hackathon Project',
  'CURRENTLY EXPLORING': 'Currently Exploring',
};

export default function ProjectCard({ project, index, featuredWide = false }) {
  const {
    number,
    title,
    status,
    statusTone,
    url,
    ctaLabel,
    isLearningActivity,
    learningNote,
    description,
    tags,
    image,
    imageAlt,
  } = project;

  const formattedStatus = STATUS_LABELS[status] || status;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`ink-card ink-card-interactive group flex flex-col overflow-hidden ${
        featuredWide
          ? 'border-dashed bg-[var(--bg-elevated)] lg:col-span-2 lg:grid lg:grid-cols-12'
          : 'h-full'
      }`}
    >
      {/* Prominent Illustrated Thumbnail Frame */}
      <div
        className={`relative overflow-hidden border-b-[1.5px] border-[var(--border-color)] bg-[var(--bg-secondary)] ${
          featuredWide
            ? 'aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[300px] lg:border-b-0 lg:border-r-[1.5px]'
            : 'aspect-[16/10]'
        }`}
      >
        <img
          src={image}
          alt={imageAlt || `${title} preview illustration`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] dark:brightness-95"
        />

        {/* Project Index Badge */}
        <span className="font-mono-tech absolute top-3 left-3 rounded border-[1.5px] border-[var(--border-color)] bg-[var(--bg-surface)]/95 px-2 py-0.5 text-[11px] font-semibold text-[var(--text-primary)] shadow-[2px_2px_0px_#242522] dark:shadow-[2px_2px_0px_#0B0E11]">
          #{number}
        </span>

        {/* Status Pill */}
        <span
          className={`font-mono-tech absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-[var(--border-color)] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide shadow-[2px_2px_0px_#242522] dark:shadow-[2px_2px_0px_#0B0E11] ${
            STATUS_STYLES[statusTone] || STATUS_STYLES.live
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {formattedStatus}
        </span>
      </div>

      {/* Card Body */}
      <div
        className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
          featuredWide ? 'lg:col-span-6 lg:p-7' : ''
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl leading-tight tracking-tight text-[var(--text-primary)] sm:text-[1.75rem]">
              {title}
            </h3>
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${title} website`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border-[1.5px] border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 hover:bg-[var(--accent-coral)] hover:text-[#242522]"
              >
                <ArrowUpRight size={17} strokeWidth={2.2} />
              </a>
            ) : (
              <span
                title="Ongoing security learning practice"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border-[1.5px] border-[var(--border-color)] bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] dark:text-[#8ABEB9]"
              >
                <ShieldAlert size={17} strokeWidth={2.1} />
              </span>
            )}
          </div>

          <p className="mt-3 text-[0.94rem] leading-[1.65] text-[var(--text-secondary)]">
            {description}
          </p>
        </div>

        {/* Tags & CTA Footer */}
        <div className="mt-6 flex flex-wrap items-end justify-between gap-3.5 border-t border-dashed border-[var(--border-subtle)] pt-4">
          <ul className="flex flex-wrap gap-1.5" aria-label={`${title} technologies`}>
            {tags.map((tag) => (
              <li
                key={tag}
                className="font-mono-tech rounded border border-[var(--border-color)]/75 bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
              >
                {tag}
              </li>
            ))}
          </ul>

          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-[var(--border-color)] bg-[var(--accent-coral)] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#242522] shadow-[2px_2px_0px_#242522] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#242522] dark:shadow-[2px_2px_0px_#0B0E11] dark:hover:shadow-[3px_3px_0px_#0B0E11]"
            >
              <span>{ctaLabel || 'Visit Website'}</span>
              <ArrowUpRight size={14} strokeWidth={2.3} />
            </a>
          ) : (
            isLearningActivity && (
              <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border border-dashed border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                <Sparkles size={13} className="text-[var(--accent-coral)]" />
                {learningNote}
              </span>
            )
          )}
        </div>
      </div>
    </motion.article>
  );
}
