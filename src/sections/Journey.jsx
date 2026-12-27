import SectionHeading from '../components/SectionHeading';
import TimelineItem from '../components/TimelineItem';
import { JOURNEY_MILESTONES } from '../data/journey';

export default function Journey() {
  return (
    <section
      id="journey"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="LEARNING JOURNEY"
          title="The Learning Journey."
          subtitle="How curiosity evolved from first programs to shipping real products and exploring security."
        />

        <div className="ink-card relative bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10">
          {/* Desktop Horizontal Connecting Line + Arrowhead (Aligned through 44px node center) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[62px] right-14 left-14 hidden h-[1.5px] bg-[var(--border-color)]/45 lg:block"
          >
            <span className="absolute -top-[4.5px] -right-1 h-2.5 w-2.5 rotate-45 border-t-[1.5px] border-r-[1.5px] border-[var(--border-color)]/70" />
          </div>

          <ol className="grid grid-cols-1 gap-1 lg:grid-cols-6 lg:gap-5">
            {JOURNEY_MILESTONES.map((milestone, index) => (
              <TimelineItem
                key={milestone.id}
                milestone={milestone}
                index={index}
                isLast={index === JOURNEY_MILESTONES.length - 1}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
