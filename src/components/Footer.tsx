import { ArrowUpRight } from '@phosphor-icons/react';
import { AUTHOR_PROFILE } from '../data/apps';

export function Footer() {
  return (
    <footer className="mt-12 border-t border-white/[0.06] py-6">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400">
          <span className="font-medium text-zinc-200">Vibe Apps Wall</span>
          <span aria-hidden="true" className="text-zinc-700">
            /
          </span>
          <a
            href={AUTHOR_PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-sky-400"
          >
            <span>{AUTHOR_PROFILE.name}</span>
            <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
          </a>
        </div>
        <p className="font-mono text-xs text-zinc-500">src/data/apps.ts</p>
      </div>
    </footer>
  );
}
