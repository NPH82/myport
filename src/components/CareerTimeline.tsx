import { experiences } from '@/data/experience';
import { Briefcase } from 'lucide-react';
import { FadeIn } from './motion';
import { DovetailCard } from './DovetailCard';

/* Progressive timeline card styling — from blueprint (early) to built (current) */
function getCardStyle(index: number, total: number) {
  const progress = 1 - index / (total - 1);
  if (progress <= 0.25)
    return {
      border: 'border-dashed border-amber-400/60 dark:border-amber-600/40',
      bg: 'bg-amber-50/50 dark:bg-[#241c14]',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/40',
      badgeText: 'text-amber-800 dark:text-amber-400',
      bullet: 'bg-amber-500',
      node: 'bg-amber-600',
      crosshatch: true,
    };
  if (progress <= 0.5)
    return {
      border: 'border-dashed border-amber-300 dark:border-amber-800',
      bg: 'bg-white/80 dark:bg-[#221a12]/80',
      badgeBg: 'bg-amber-50 dark:bg-amber-950/30',
      badgeText: 'text-amber-700 dark:text-amber-400',
      bullet: 'bg-amber-400',
      node: 'bg-amber-500',
      crosshatch: false,
    };
  if (progress <= 0.75)
    return {
      border: 'border-solid border-amber-200 dark:border-amber-900',
      bg: 'bg-white dark:bg-[#241c14]',
      badgeBg: 'bg-amber-50 dark:bg-amber-950/40',
      badgeText: 'text-amber-700 dark:text-amber-500',
      bullet: 'bg-amber-600',
      node: 'bg-amber-700',
      crosshatch: false,
    };
  return {
    border: 'border-solid border-amber-200 dark:border-amber-900',
    bg: 'bg-white dark:bg-[#241c14]',
    badgeBg: 'bg-amber-100 dark:bg-amber-950/40',
    badgeText: 'text-amber-800 dark:text-amber-400',
    bullet: 'bg-amber-700',
    node: 'bg-amber-800 dark:bg-amber-600',
    crosshatch: false,
  };
}

export function CareerTimeline() {
  return (
    <section
      id="experience"
      className="px-4 py-20 sm:py-24"
      aria-label="Career experience timeline"
    >
      <div className="mx-auto max-w-4xl">
        <FadeIn>
        {/* Carpenter's square heading */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div
            className="w-5 h-7 border-l-2 border-t-2 border-amber-500/40 dark:border-amber-400/30"
            aria-hidden="true"
          />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Career Experience
          </h2>
        </div>
        <p className="text-center text-sm text-[#9a8570] italic mb-16">
          From blueprint to built.
        </p>
        </FadeIn>

        <div className="relative">
          {/* Grain-textured vertical connector */}
          <div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 rounded"
            aria-hidden="true"
            style={{
              background:
                'repeating-linear-gradient(180deg, #b4896c 0px, #a0774f 2px, #c4a882 4px, #b4896c 6px)',
              opacity: 0.35,
            }}
          />

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            const s = getCardStyle(index, experiences.length);

            return (
              <FadeIn key={exp.id} delay={index * 0.1}>
              <div
                className={`relative mb-12 last:mb-0 md:flex ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline node */}
                <div
                  className={`absolute left-4 md:left-1/2 w-8 h-8 -translate-x-1/2 rounded-full ${s.node} flex items-center justify-center z-10 ring-4 ring-[#faf7f2] dark:ring-[#1c1410]`}
                  aria-hidden="true"
                >
                  <Briefcase className="w-4 h-4 text-white" />
                </div>

                {/* Spacer for the other side on desktop */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${
                    isLeft ? 'md:pr-10' : 'md:pl-10'
                  }`}
                >
                  <DovetailCard>
                    <div className={`relative rounded-xl border ${s.border} ${s.bg} p-5 shadow-sm hover:shadow-md transition-shadow overflow-hidden`}>
                      {/* Blueprint crosshatch for earliest cards */}
                      {s.crosshatch && (
                        <div
                          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06] pointer-events-none"
                          style={{
                            backgroundImage:
                              'repeating-linear-gradient(45deg, currentColor 0, currentColor 1px, transparent 0, transparent 50%), repeating-linear-gradient(-45deg, currentColor 0, currentColor 1px, transparent 0, transparent 50%)',
                            backgroundSize: '12px 12px',
                          }}
                        />
                      )}

                      {/* Period badge */}
                      <span className={`inline-block text-xs font-semibold ${s.badgeText} ${s.badgeBg} rounded-full px-3 py-1 mb-3`}>
                        {exp.period}
                      </span>

                      {/* Role */}
                      <h3 className="text-lg font-bold leading-snug">
                        {exp.role}
                      </h3>

                      {/* Company */}
                      {exp.company && (
                        <p className="text-sm text-[#8a7660] mt-0.5">
                          {exp.company}
                          {exp.companyNote && (
                            <span className="ml-1 text-xs italic text-[#a0917c]">
                              ({exp.companyNote})
                            </span>
                          )}
                        </p>
                      )}

                      {/* Highlights */}
                      <ul className="mt-3 space-y-1.5" role="list">
                        {exp.highlights.map((highlight, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-[#5c4a38] dark:text-[#c4b39e]"
                          >
                            <span
                              className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${s.bullet}`}
                              aria-hidden="true"
                            />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </DovetailCard>
                </div>
              </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
