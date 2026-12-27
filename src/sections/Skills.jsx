import SectionHeading from '../components/SectionHeading';
import SkillCard from '../components/SkillCard';
import { SKILL_CATEGORIES } from '../data/skills';

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="SKILLS & TECHNOLOGIES"
          title="My Technical Toolkit."
          subtitle="Languages, frameworks, foundational computer science concepts, and tools I use to build and explore."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const spanClass =
              idx < 3
                ? 'lg:col-span-2'
                : 'lg:col-span-3';
            return (
              <div key={category.id} className={spanClass}>
                <SkillCard category={category} index={idx} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
