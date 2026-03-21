import { GraduationCap } from 'lucide-react';
import { FadeIn } from './motion';
import { DovetailCard } from './DovetailCard';

export function Education() {
  return (
    <section
      className="px-4 py-20 sm:py-24 bg-[#f3ece2] dark:bg-[#1a130d]"
      aria-label="Education"
    >
      <div className="mx-auto max-w-4xl">
        <FadeIn>
        {/* Carpenter's square heading */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <div
            className="w-5 h-7 border-l-2 border-t-2 border-amber-500/40 dark:border-amber-400/30"
            aria-hidden="true"
          />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Education
          </h2>
        </div>
        </FadeIn>

        <FadeIn delay={0.15}>
        <DovetailCard>
        <div className="rounded-xl border border-amber-200 dark:border-amber-900 bg-white dark:bg-[#241c14] p-6 flex items-start gap-4">
          <div className="flex-shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/40">
            <GraduationCap className="h-5 w-5 text-amber-700 dark:text-amber-500" />
          </div>
          <div>
            <h3 className="text-lg font-bold">
              University of Massachusetts, Amherst
            </h3>
            <p className="text-sm text-amber-700 dark:text-amber-500 font-semibold mt-0.5">
              UMASS Coding Program &middot; 2017
            </p>
            <p className="mt-2 text-sm text-[#5c4a38] dark:text-[#c4b39e] leading-relaxed">
              Intensive 26-week program emphasizing design and development of web
              applications, covering full-stack JavaScript technologies and modern
              development practices.
            </p>
          </div>
        </div>
        </DovetailCard>
        </FadeIn>
      </div>
    </section>
  );
}
