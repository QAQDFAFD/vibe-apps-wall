# Vibe Apps Wall

用来展示 JiaJun Li 通过 Vibe Coding 打造的开源小项目墙。采用暗色科技风高密度格子墙设计，首屏可容纳 18 个格子，点击任意项目直达对应的 GitHub 仓库。

## 当前收录

- **Free Mermaid**: [QAQDFAFD/free-mermaid](https://github.com/QAQDFAFD/free-mermaid)
- **TokenBar**: [QAQDFAFD/token-activity-show](https://github.com/QAQDFAFD/token-activity-show)
- **GitSwitcher**: [QAQDFAFD/GitSwitcher](https://github.com/QAQDFAFD/GitSwitcher)

## 本地运行

```bash
pnpm install
pnpm dev
```

构建生产产物：

```bash
pnpm build
```

## 新增项目

在 [src/data/apps.ts](src/data/apps.ts) 的 `VIBE_APPS` 数组里加一条记录即可，不需要每次做封面图：

```ts
{
  id: 'my-tool',
  name: 'My Tool',
  shortDesc: '一句话简述',
  platform: 'Web',
  language: 'TS',
  repoUrl: 'https://github.com/QAQDFAFD/my-tool',
  icon: 'terminal', // 内置兜底图标；有原版图标时可加 iconUrl: '/icons/my-tool.svg' 和 iconFit: 'contain' | 'cover'
}
```

内置图标 key：`flow`、`chart`、`git`、`terminal`、`code`、`globe`、`cpu`、`cube`、`sparkle`、`wrench`、`book`、`layers`。
