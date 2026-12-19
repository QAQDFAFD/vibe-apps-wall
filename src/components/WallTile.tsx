import type { MouseEvent } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import type { VibeApp } from '../types/app';
import { AppIcon } from './AppIcon';

interface WallTileProps {
  app: VibeApp;
  index: number;
}

export function WallTile({ app, index }: WallTileProps) {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const spotlightBg = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.16), transparent 70%)`;

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-200);
    mouseY.set(-200);
  };

  return (
    <motion.a
      href={app.repoUrl}
      target="_blank"
      rel="noreferrer"
      title={`${app.name} - ${app.shortDesc} (${app.repoUrl})`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.035, 0.25), ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex min-h-[156px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0C0E14] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{ background: spotlightBg }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <AppIcon icon={app.icon} iconUrl={app.iconUrl} iconFit={app.iconFit} name={app.name} />
          <ArrowUpRight
            size={15}
            weight="bold"
            aria-hidden="true"
            className="shrink-0 text-zinc-600 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-400"
          />
        </div>

        <div className="mt-4">
          <h2 className="truncate text-[15px] font-semibold tracking-tight text-zinc-100 group-hover:text-white">
            {app.name}
          </h2>
          <p className="mt-1 truncate text-xs text-zinc-400">{app.shortDesc}</p>
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
          <span className="font-mono text-[11px] text-zinc-500">{app.platform}</span>
          <span className="font-mono text-[11px] text-sky-400/85">{app.language}</span>
        </div>
      </div>
    </motion.a>
  );
}
