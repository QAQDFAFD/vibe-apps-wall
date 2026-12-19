import {
  BookOpen,
  ChartBar,
  Code,
  Cpu,
  Cube,
  FlowArrow,
  GitBranch,
  Globe,
  Sparkle,
  Stack,
  TerminalWindow,
  Wrench,
  type IconProps,
} from '@phosphor-icons/react';
import type { ComponentType } from 'react';
import type { AppIconName } from '../types/app';

const ICON_MAP: Record<AppIconName, ComponentType<IconProps>> = {
  flow: FlowArrow,
  chart: ChartBar,
  git: GitBranch,
  terminal: TerminalWindow,
  code: Code,
  globe: Globe,
  cpu: Cpu,
  cube: Cube,
  sparkle: Sparkle,
  wrench: Wrench,
  book: BookOpen,
  layers: Stack,
};

interface AppIconProps {
  icon: AppIconName;
  iconUrl?: string;
  iconFit?: 'cover' | 'contain';
  name: string;
}

export function AppIcon({ icon, iconUrl, iconFit = 'cover', name }: AppIconProps) {
  if (iconUrl) {
    if (iconFit === 'contain') {
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-200 group-hover:border-sky-400/40 group-hover:bg-sky-400/10">
          <img
            src={iconUrl}
            alt={`${name} 图标`}
            className="h-full w-full object-contain"
          />
        </div>
      );
    }

    return (
      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/[0.1] bg-[#090B10] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-200 group-hover:border-sky-400/40">
        <img
          src={iconUrl}
          alt={`${name} 图标`}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const IconComponent = ICON_MAP[icon] ?? Cube;

  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-gradient-to-b from-white/[0.08] to-white/[0.02] text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-200 group-hover:border-sky-400/40 group-hover:bg-sky-400/10 group-hover:text-sky-400">
      <IconComponent size={22} weight="duotone" aria-hidden="true" />
    </div>
  );
}
