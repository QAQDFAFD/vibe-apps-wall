export type AppIconName =
  | 'flow'
  | 'chart'
  | 'git'
  | 'terminal'
  | 'code'
  | 'globe'
  | 'cpu'
  | 'cube'
  | 'sparkle'
  | 'wrench'
  | 'book'
  | 'layers';

export interface VibeApp {
  id: string;
  name: string;
  shortDesc: string;
  platform: string;
  language: string;
  repoUrl: string;
  icon: AppIconName;
  iconUrl?: string;
  iconFit?: 'cover' | 'contain';
}

export interface AuthorProfile {
  name: string;
  handle: string;
  githubUrl: string;
}
