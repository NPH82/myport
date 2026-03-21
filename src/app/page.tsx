import { Hero } from '@/components/Hero';
import { CareerTimeline } from '@/components/CareerTimeline';
import { LeadershipCards } from '@/components/LeadershipCards';
import { SkillsGrid } from '@/components/SkillsGrid';
import { Education } from '@/components/Education';

export default function Home() {
  return (
    <>
      <Hero />
      <CareerTimeline />
      <LeadershipCards />
      <SkillsGrid />
      <Education />
    </>
  );
}
