import { ArrowUpRight } from 'lucide-react';

export default function ContactLink({
  icon: Icon,
  label,
  value,
  href,
  external = false,
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="ink-card ink-card-interactive group flex items-center justify-between gap-3.5 p-4 sm:p-5 no-underline"
    >
      <div className="flex min-w-0 items-center gap-3.5">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-[var(--border-color)] bg-[var(--accent-coral-soft)] text-[var(--text-primary)] shadow-[2px_2px_0px_#242522] transition-colors group-hover:bg-[var(--accent-coral)] group-hover:text-[#242522] dark:shadow-[2px_2px_0px_#0B0E11]">
          <Icon size={19} strokeWidth={2.1} />
        </span>
        <div className="min-w-0">
          <span className="font-mono-tech block text-[11px] font-semibold tracking-wider text-[var(--text-muted)]">
            {label}
          </span>
          <span className="mt-0.5 block truncate text-sm font-semibold text-[var(--text-primary)] sm:text-[0.95rem]">
            {value}
          </span>
        </div>
      </div>

      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-[1.5px] border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight size={16} strokeWidth={2.2} />
      </span>
    </a>
  );
}
