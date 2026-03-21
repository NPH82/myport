import { skillCategories } from '@/data/skills';
import { FadeIn, StaggerContainer, StaggerItem } from './motion';
import { DovetailCard } from './DovetailCard';

export function SkillsGrid() {
  return (
    <section
      className="px-4 py-20 sm:py-24"
      aria-label="Technical skills and expertise"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
        {/* Carpenter's square heading */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <div
            className="w-5 h-7 border-l-2 border-t-2 border-amber-500/40 dark:border-amber-400/30"
            aria-hidden="true"
          />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Skills & Expertise
          </h2>
        </div>
        </FadeIn>

        <StaggerContainer className="grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category) => (
            <StaggerItem key={category.category}>
            <DovetailCard>
            <div
              className="rounded-xl border border-amber-200 dark:border-amber-900 bg-white dark:bg-[#241c14] p-6"
            >
              <h3 className="text-base font-bold mb-4 text-amber-700 dark:text-amber-500">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-block rounded-full bg-amber-50 dark:bg-amber-950/30 px-3 py-1 text-xs font-medium text-amber-900 dark:text-amber-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            </DovetailCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
