import { ExternalLink } from 'lucide-react';
import type { Repo } from '@/data/repos';
import { StaggerItem } from './motion';
import { DovetailCard } from './DovetailCard';

export default function RepoCard({ repo }: { repo: Repo }) {
  return (
    <StaggerItem>
    <DovetailCard>
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-2xl border border-amber-200 dark:border-amber-900 bg-white dark:bg-[#241c14] p-6 transition-shadow hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold group-hover:text-amber-700 dark:group-hover:text-amber-400">
          {repo.name}
        </h3>
        <ExternalLink className="h-5 w-5 shrink-0 text-[#9a8570] transition-colors group-hover:text-amber-700 dark:group-hover:text-amber-400" />
      </div>

      <p className="mt-3 text-[#5c4a38] dark:text-[#c4b39e]">
        {repo.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {repo.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-amber-50 dark:bg-amber-950/30 px-3 py-1 text-xs font-medium text-amber-800 dark:text-amber-400"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
    </DovetailCard>
    </StaggerItem>
  );
}
