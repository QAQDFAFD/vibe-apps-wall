import type { AuthorProfile, VibeApp } from '../types/app';

export const AUTHOR_PROFILE: AuthorProfile = {
  name: 'JiaJun Li',
  handle: 'QAQDFAFD',
  githubUrl: 'https://github.com/QAQDFAFD',
};

/**
 * 新增项目只需在 VIBE_APPS 追加一条记录：
 * - icon 可选内置图标：flow | chart | git | terminal | code | globe | cpu | cube | sparkle | wrench | book | layers
 * - 如有项目原版图标，放入 public/icons/ 并传入 iconUrl；透明矢量图标建议设 iconFit: 'contain'，满版应用图标设 iconFit: 'cover'
 */
export const VIBE_APPS: VibeApp[] = [
  {
    id: 'free-mermaid',
    name: 'Free Mermaid',
    shortDesc: 'Mermaid 流程图编辑器',
    platform: 'Web',
    language: 'TS',
    repoUrl: 'https://github.com/QAQDFAFD/free-mermaid',
    icon: 'flow',
    iconUrl: '/icons/free-mermaid.svg',
    iconFit: 'contain',
  },
  {
    id: 'token-activity-show',
    name: 'TokenBar',
    shortDesc: 'AI 订阅额度菜单栏监控',
    platform: 'macOS',
    language: 'Swift',
    repoUrl: 'https://github.com/QAQDFAFD/token-activity-show',
    icon: 'chart',
  },
  {
    id: 'git-switcher',
    name: 'GitSwitcher',
    shortDesc: 'Git 多账号与密钥切换',
    platform: 'macOS',
    language: 'Swift',
    repoUrl: 'https://github.com/QAQDFAFD/GitSwitcher',
    icon: 'git',
    iconUrl: '/icons/gitswitcher.png',
    iconFit: 'cover',
  },
];
