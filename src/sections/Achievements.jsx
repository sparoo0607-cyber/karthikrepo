import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, Linkedin, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import trophyImg from '../../images/Hackathon Victory Trophy Display.png';
import certificateImg from '../../images/certificate.jpeg';

export default function Achievements({ certificateImageUrl = certificateImg }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <section
      id="achievements"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="ACHIEVEMENTS"
          title="Milestones That Matter."
        />

        {/* Certificate-Inspired Framed Panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="ink-card relative overflow-hidden bg-[var(--bg-surface)] p-5 sm:p-8 lg:p-9"
        >
          {/* Subtle Inner Certificate Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-md border border-dashed border-[var(--border-subtle)]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Trophy Illustration + Award Hierarchy */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              <div className="overflow-hidden rounded-lg border-[1.5px] border-[var(--border-color)] bg-[var(--bg-elevated)] shadow-[var(--shadow-offset-sm)]">
                <img
                  src={trophyImg}
                  alt="First Prize Trophy Display — IGNITE 25-Hour Hackathon 2026 at Raghu Engineering College"
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[16/10] w-full object-cover dark:brightness-95"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-[var(--border-color)] bg-[var(--accent-coral)] px-2.5 py-1 font-mono-tech text-[11px] font-semibold tracking-wider text-[#242522] shadow-[2px_2px_0px_#242522] dark:shadow-[2px_2px_0px_#0B0E11]">
                    <Award size={13} strokeWidth={2.3} />
                    <span>Verified Milestone</span>
                  </div>

                  <h3 className="font-display mt-3.5 text-4xl leading-none tracking-tight text-[var(--text-primary)] sm:text-[2.75rem]">
                    FIRST PRIZE
                  </h3>

                  <p className="mt-2 text-base font-bold text-[var(--accent-teal)] dark:text-[#8ABEB9] sm:text-lg">
                    Advanced Category
                  </p>

                  <p className="font-display mt-1.5 text-xl leading-snug text-[var(--text-primary)] sm:text-2xl">
                    IGNITE 25-Hour Hackathon — 2026
                  </p>

                  <p className="font-mono-tech mt-1.5 text-sm text-[var(--text-secondary)]">
                    Raghu Engineering College
                  </p>
                </div>

                <div>
                  <a
                    href="https://www.linkedin.com/feed/update/urn:li:activity:7541897939565166592/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[var(--border-color)] bg-[var(--accent-teal)] px-4 py-2.5 text-sm font-semibold text-[#FFFDF8] shadow-[var(--shadow-offset-sm)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[var(--shadow-offset-md)] active:translate-x-0.5 active:translate-y-0.5"
                  >
                    <Linkedin size={16} strokeWidth={2.1} />
                    <span>View Hackathon Post on LinkedIn</span>
                    <ArrowUpRight size={15} strokeWidth={2.3} />
                  </a>
                </div>
              </div>
            </div>

            {/* Official Certificate Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-lg border-[1.5px] border-[var(--border-color)] bg-[var(--bg-elevated)] p-3.5 sm:p-4 shadow-[var(--shadow-offset-sm)]">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open full-size certificate preview"
                  className="group relative block w-full overflow-hidden rounded border-[1.5px] border-[var(--border-color)]/60 bg-[#FFFDF8] cursor-zoom-in"
                >
                  <img
                    src={certificateImageUrl}
                    alt="First Prize Certificate — IGNITE 25-Hour Hackathon 2026, Raghu Engineering College"
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[4/3] w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  <span className="font-mono-tech absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-[#242522] bg-[#FFFDF8]/95 px-2.5 py-1 text-[11px] font-semibold text-[#242522] shadow-[2px_2px_0px_#242522]">
                    <Maximize2 size={12} />
                    <span>Expand Certificate</span>
                  </span>
                </button>
                <p className="font-mono-tech mt-3 text-center text-[11px] tracking-wider text-[var(--text-muted)]">
                  Official Achievement Certificate · Click to inspect
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal for Full Certificate Inspection */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label="Certificate full preview"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-xl border-2 border-[var(--border-color)] bg-[#FFFDF8] p-2 shadow-[var(--shadow-offset-lg)]"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border-[1.5px] border-[#242522] bg-[#D98578] text-[#242522] shadow-[2px_2px_0px_#242522] cursor-pointer"
              >
                <X size={20} strokeWidth={2.3} />
              </button>
              <img
                src={certificateImageUrl}
                alt="First Prize Certificate — IGNITE 25-Hour Hackathon 2026"
                className="max-h-[84vh] w-auto rounded object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
