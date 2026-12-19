import { ArrowUpRight, GithubLogo, SquaresFour } from '@phosphor-icons/react';
import { AUTHOR_PROFILE } from '../data/apps';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 h-14 w-full border-b border-white/[0.06] bg-[#06070A]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex shrink-0 items-center gap-2.5 rounded-lg text-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 text-sky-400">
            <SquaresFour size={16} weight="bold" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap text-sm font-semibold tracking-tight">
            Vibe Apps Wall
          </span>
        </a>

        <a
          href={AUTHOR_PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-200 transition-all hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50"
          aria-label={`访问 ${AUTHOR_PROFILE.handle} 的 GitHub 主页`}
        >
          <GithubLogo size={15} weight="regular" aria-hidden="true" />
          <span className="font-mono">@{AUTHOR_PROFILE.handle}</span>
          <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
