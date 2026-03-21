import { Github } from 'lucide-react';
import { repos } from '@/data/repos';
import RepoCard from '@/components/RepoCard';
import { FadeIn, StaggerContainer } from '@/components/motion';

export const metadata = {
  title: 'GitHub Repositories | Nicolas Hoey',
};

export default function GitHubPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <FadeIn>
      <div className="text-center">
        {/* Carpenter's square heading */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div
            className="w-5 h-7 border-l-2 border-t-2 border-amber-500/40 dark:border-amber-400/30"
            aria-hidden="true"
          />
          <h1 className="text-4xl font-bold">
            GitHub Repositories
          </h1>
        </div>
        <p className="mt-4 text-lg text-[#6b5a47] dark:text-[#b8a48d]">
          A selection of projects I&apos;ve built and contributed to.
        </p>
      </div>
      </FadeIn>

      <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2">
        {repos.map((repo) => (
          <RepoCard key={repo.name} repo={repo} />
        ))}
      </StaggerContainer>

      <FadeIn delay={0.3}>
      <div className="mt-16 text-center">
        <a
          href="https://github.com/NPH82"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-amber-700 px-6 py-3 font-medium text-white transition-colors hover:bg-amber-800"
        >
          <Github className="h-5 w-5" />
          View All Repositories
        </a>
      </div>
      </FadeIn>
    </section>
  );
}
