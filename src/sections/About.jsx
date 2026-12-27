import { BookOpen, Box, Rocket, ShieldCheck, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';

const INTERESTS = [
  {
    title: 'Product Building',
    caption: 'Turning raw concepts into usable digital tools',
    icon: Box,
  },
  {
    title: 'Continuous Learning',
    caption: 'Going deeper than textbooks through hands-on experimentation',
    icon: BookOpen,
  },
  {
    title: 'Problem Solving',
    caption: 'Breaking down real-world friction into clear solutions',
    icon: Target,
  },
  {
    title: 'Cybersecurity Exploration',
    caption: 'Understanding how systems break so we can build them stronger',
    icon: ShieldCheck,
  },
  {
    title: 'Entrepreneurship',
    caption: 'Thinking like an owner about value, users, and execution',
    icon: Rocket,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label="ABOUT ME" />

        {/* Editorial Two-Column Statement & Quote */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42 }}
            className="lg:col-span-6"
          >
            <h2 className="font-display text-3xl leading-[1.15] text-[var(--text-primary)] sm:text-[2.35rem]">
              A builder who doesn&apos;t just learn technology — he uses it to{' '}
              <span className="relative inline-block italic text-[var(--accent-coral)]">
                create things.
                <svg
                  viewBox="0 0 180 12"
                  className="mt-0.5 h-2.5 w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8 C48 2 128 2 178 7"
                    stroke="var(--accent-coral)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.06 }}
            className="space-y-6 lg:col-span-6"
          >
            <p className="text-base leading-[1.7] text-[var(--text-secondary)] sm:text-[1.06rem]">
              I&apos;m a Computer Science engineering student who loves exploring technology beyond
              the classroom. From developing web applications to experimenting with cybersecurity,
              I&apos;m interested in understanding how things work and building things that matter.
            </p>

            {/* Editorial Philosophy Quote Panel */}
            <blockquote className="ink-card relative border-l-4 border-l-[var(--accent-coral)] bg-[var(--bg-quote)] p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="font-display shrink-0 text-4xl leading-none text-[var(--accent-coral)] select-none"
                >
                  &ldquo;
                </span>
                <p className="font-display pt-0.5 text-xl leading-snug italic text-[var(--text-primary)] sm:text-2xl">
                  I believe learning should lead to{' '}
                  <span className="text-[var(--accent-coral)]">creation.</span>
                </p>
              </div>
            </blockquote>
          </motion.div>
        </div>

        {/* Five Interests Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {INTERESTS.map((interest, idx) => {
            const Icon = interest.icon;
            return (
              <motion.div
                key={interest.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, delay: idx * 0.05 }}
                className="ink-card flex h-full flex-col justify-between p-5 transition-transform duration-150 hover:-translate-y-1"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-[1.5px] border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--accent-teal)] shadow-[2px_2px_0px_#242522] dark:text-[#7BB4AF] dark:shadow-[2px_2px_0px_#0B0E11]">
                    <Icon size={19} strokeWidth={2} />
                  </span>
                  <h3 className="mt-4 text-[0.98rem] font-bold leading-snug text-[var(--text-primary)]">
                    {interest.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-[0.84rem] leading-relaxed text-[var(--text-secondary)]">
                  {interest.caption}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
