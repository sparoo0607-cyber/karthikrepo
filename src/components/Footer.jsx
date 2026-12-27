import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="border-t-[1.5px] border-[var(--border-color)] bg-[var(--bg-elevated)]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl tracking-tight text-[var(--text-primary)]">
              KR.
            </span>
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Karthik Reddy © 2026.
            </span>
          </div>
          <p className="font-display mt-1 text-base italic text-[var(--text-secondary)]">
            &ldquo;Designed with curiosity. Built with purpose.&rdquo;
          </p>
        </div>

        <SocialLinks showEmail size="sm" />
      </div>
    </footer>
  );
}
