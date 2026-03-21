import { TrendingUp, Globe, Building2, Users } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './motion';
import { DovetailCard } from './DovetailCard';

const impactCards = [
  {
    icon: TrendingUp,
    title: 'Scaled Agile Leadership',
    description:
      'Led program team to 99%+ automation coverage; enabled Business Continuity, Core Services, and Platform teams to reach near 100% test automation.',
  },
  {
    icon: Globe,
    title: 'Global & Cross-Functional Collaboration',
    description:
      'Drove virtual collaboration and Agile transformation across organizational boundaries; facilitated Solution Reviews and weekly escalation reviews with global stakeholders.',
  },
  {
    icon: Building2,
    title: 'Organization-Wide Initiatives',
    description:
      'Created Defect Guidance documentation for enterprise-wide adoption; served as PPDM proxy for integrated products; standardized Program Team Scrum Facilitator role.',
  },
  {
    icon: Users,
    title: 'Mentoring & Coaching',
    description:
      'Coached Scrum Masters across Replication & Cloud and Storage Platforms; facilitated Show and Tell sessions; led GDP Career Pillar for early-career professionals.',
  },
];

export function LeadershipCards() {
  return (
    <section
      className="px-4 py-20 sm:py-24 bg-[#f3ece2] dark:bg-[#1a130d]"
      aria-label="Enterprise leadership and impact"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
        {/* Carpenter's square heading */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div
            className="w-5 h-7 border-l-2 border-t-2 border-amber-500/40 dark:border-amber-400/30"
            aria-hidden="true"
          />
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Enterprise Leadership & Impact
          </h2>
        </div>
        <p className="text-center text-[#8a7660] max-w-2xl mx-auto mb-12">
          Driving Agile transformation and engineering quality at scale across Dell Technologies.
        </p>
        </FadeIn>

        <StaggerContainer className="grid gap-6 sm:grid-cols-2">
          {impactCards.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.title}>
              <DovetailCard>
              <div
                className="rounded-xl border border-amber-200 dark:border-amber-900 bg-white dark:bg-[#241c14] p-6 hover:shadow-md transition-shadow"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/40">
                  <Icon className="h-5 w-5 text-amber-700 dark:text-amber-500" />
                </div>
                <h3 className="text-lg font-bold mb-2">{card.title}</h3>
                <p className="text-sm leading-relaxed text-[#5c4a38] dark:text-[#c4b39e]">
                  {card.description}
                </p>
              </div>
              </DovetailCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
