# 见字如面 · Love Story

一封写给「茹茹」的、可以亲手拆开的信 —— 专属于两个人的数字爱情纪念馆。

- 视觉方向:高级婚礼视觉 + 电影叙事 + 极简编辑式排版(象牙纸面 / 暖金 / 黑金终章)
- 七个章节,一条连续的故事线:封面 Hero「见字如面」→ 其一 Our Story「起笔」→ 其二 Timeline「年轮」→ 其三 Memories「回忆相册」→ 其四 Our Days「朝夕」→ 其五 Love Letter「信笺」→ 终章 Proposal「求婚」
- 所有文案、日期、照片路径、数据集中在 `src/data/site.ts`;没到位的真实资料统一带可见的「示例」标签;照片缺失时自动降级为金色占位,开箱即完整可读

> 文档索引:[产品需求文档 V2.0](./docs/PRD_V2.md) · [Design System v2.0](./docs/DESIGN_SYSTEM.md) · [两天开发计划](./DEVELOPMENT_PLAN.md) · [模块验收记录](./docs/ACCEPTANCE.md) · [项目状态](./PROJECT_STATUS.md) · [进度记录](./PROGRESS.md)

---

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 框架 | Next.js 16.5.3(App Router,Turbopack)· React 19.3 · TypeScript(严格模式) |
| 样式 | Tailwind CSS 3.4 + `app/globals.css` 中的语义 token 与组件类 |
| 动效 | framer-motion 11 |
| 图标 | lucide-react 1.x |
| 主题 | next-themes(默认跟随系统,可手动切换浅色 / 深色) |
| 字体 | `next/font`:Playfair Display(拉丁衬线) + Noto Serif SC(中文衬线) |
| 检查 | `npm run lint` = `tsc --noEmit`(Next 16 已移除 `next lint`) |

要求:Node 20+ 建议直接用当前机器的 Node 26;包管理 `npm`。

---

## 快速开始

```bash
npm install        # 安装依赖
npm run dev        # 开发预览 http://localhost:3000
npm run lint       # 类型检查(tsc --noEmit)
npm run build      # 生产构建(构建前先停掉 dev)
npm run start      # 预览生产构建 http://localhost:3000
```

**手机真机预览(同一 Wi-Fi)**:电脑运行 `npm run dev` 后,手机浏览器打开 `http://<电脑局域网 IP>:3000`(当前配置示例:`http://192.168.0.102:3000`)。

- Next 16 开发模式默认拦截非 localhost 来源的 `/_next` 资源;`next.config.js` 的 `allowedDevOrigins` 已放行 `192.168.0.*`。若换了网段,把它改成实际网段并**重启 dev**。
- 用电脑浏览器模拟手机时,请用开发者工具的移动设备模式(或 CDP 的 `setDeviceMetricsOverride`),不要只缩小桌面窗口。

---

## 目录结构

```
D:\WEDDING
├─ app/
│  ├─ layout.tsx            根布局:字体、metadata、ThemeProvider、metadataBase
│  ├─ page.tsx              单页入口:Navbar / SectionDots / 七个章节
│  ├─ globals.css           Design System token、组件类、reduced-motion 兜底
│  ├─ icon.svg              站点图标
│  └─ opengraph-image.tsx   微信分享卡(1200×630,构建时生成)
├─ src/
│  ├─ data/site.ts          ★ 全部文案、日期、照片路径、纪念日、音乐、视频配置
│  ├─ lib/
│  │  ├─ dates.ts           纯日期函数(本地日历日):相恋天数、纪念日倒数
│  │  ├─ motion.ts          缓动 / 弹簧 / 入场变体
│  │  └─ utils.ts           cn、seededRandom
│  ├─ hooks/
│  │  ├─ use-dialog-focus.ts     弹层焦点管理(移入、Tab 循环、Esc、还原)
│  │  └─ use-reduced-motion.ts   usePrefersReducedMotion(SSR 安全)
│  └─ components/
│     ├─ layout/            Navbar、SectionDots、SectionShell、ThemeToggle、MusicToggle、ThemeProvider
│     ├─ effects/           Photo(含降级)、Parallax、Reveal、SparkleField、GlowOrb、RingIcon
│     ├─ sections/          Hero、Story、Timeline、Album、Data、Letter、Proposal
│     └─ ui/                Button、Badge、DraftTag
├─ public/
│  ├─ photos/               ★ 放照片(README.txt 有说明)
│  └─ audio/                ★ 放背景音乐(README.txt 有说明)
├─ docs/                    PRD_V2.md、DESIGN_SYSTEM.md、ACCEPTANCE.md
├─ materials/               私人素材(聊天记录、初稿、待整理素材)—— 仅本地,不进仓库、不上线
├─ .claude/skills/          项目级 Skills(三个公开 Skill + wedding-content-pipeline)
├─ development / 状态文档    README.md、PROJECT_STATUS.md、DEVELOPMENT_PLAN.md、PROGRESS.md
└─ next.config.js / tailwind.config.js / postcss.config.js / tsconfig.json
```

`.preview/` 是本地 QA 临时目录(截图、日志、无头 Chrome 脚本),已被 `.gitignore` / `.vercelignore` 排除,不属于交付物。

---

## 替换成你们的真实内容

几乎所有改动都只动 `src/data/site.ts` 与 `public/`。

### 1. 照片

把照片放进 `public/photos/`,按文件名自动替换:

| 文件 | 位置 | 建议 |
| --- | --- | --- |
| `photo-1.jpg` | 其一「起笔」的冲印照 + 相册第 1 张 | 竖图,约 1200×1500 |
| `photo-2.jpg` … `photo-6.jpg` | 相册第 2–6 张 | 3:4 / 4:5 / 1:1 均可(网格会裁切;灯箱内完整显示) |

- 放入后,到 `site.ts` 把对应条目的 `placeholder: true` 改为 `false`(或删掉该字段),并把 `alt` 改成真实配文;占位标签会自动消失。
- 没有被引用的照片路径不存在或加载失败时,`Photo` 组件会降级为金色 duotone + 金线稿图标,不会出现裂图。
- **换图后如果 dev 仍显示旧图**:Next 16 会把优化后的图片缓存在 `.next/dev/cache/images/`,停 dev → 删除该目录 → 重启 dev 即可。
- 图片走 `next/image` 优化;`next.config.js` 的 `images.remotePatterns` 当前放行任意 https 域名,如要收紧可在此调整。

### 2. 文案、日期与数据(`src/data/site.ts`)

| 导出 | 内容 |
| --- | --- |
| `site` | `you`(她的昵称)、`me`、`anniversary`(相识日 `2022-10-01`)、`proposalDate`(求婚日 `2027-03-10`) |
| `sections` / `eyebrowOf` | 七个章节的 id、章节序列名(其一…其五 / 终章)、导航短标签;导航、圆点、眉题共用 |
| `hero` | 封面眉题、标题、副标题、称呼、CTA、落款、滚动提示、`postscript`(留空不显示)、`media { photo, video, poster }`(留空不显示主视觉) |
| `story` | 起笔标题、时间跨行(自动派生)、段落(`placeholder`)、引语、冲印照片 |
| `timeline` | 年轮节点:`year` / `date` / `title` / `description` / `icon` / `placeholder` |
| `album` | 相册 6 张:`id` / `src` / `alt` / `fallback` / `placeholder` |
| `loveStats` | 朝夕的四个数字:`value` / `suffix` / `note` / `duration` / `placeholder`(相恋天数不在此处,实时计算) |
| `anniversaries` | 纪念日:`label` / `date` / `recurring`(每年或一次性)/ `note`;页面自动标出「下一个纪念日」与倒数 |
| `letters` | 三封信:`date` / `title` / `salutation` / `content` / `signature` / `placeholder` |
| `proposal` | 终章文案:`accept`(「我愿意」)、`later`(撒娇按钮首句)、`acceptedMessage` 等 |
| `music` | `{ src, title }` —— 填了 `src` 顶栏才出现音乐按钮 |

派生规则:相恋天数、年数(`togetherYears` / `togetherYearsCn`)、落款年月(`proposalMonthText`)、相识纪念日倒数均由 `anniversary` / `proposalDate` 与当前日期实时计算,不要手写。

### 3. 占位标记约定

凡是示例内容、编的数字、未到位的照片,在数据里标 `placeholder: true`,页面会渲染对应标签:

| 标签 | 用途 |
| --- | --- |
| `示例文案 · 待替换` | 起笔段落 |
| `示例 · 待补全` | 年轮占位节点、灯箱图注 |
| `示例数字` | 朝夕里未核实的统计数字 |
| `示例信件` | 三封信正文 |
| `示例配图 · 待替换` | 相册 / 起笔配图 |

换成真实内容时把 `placeholder` 改为 `false`(或删除),标签自动消失。**请勿在未填真实内容时去掉标记。**

### 4. 背景音乐(P1 接口已就绪,等曲目)

1. 把曲目放进 `public/audio/`(如 `our-song.mp3`,建议 2–5 MB,并确认可公开使用);
2. 在 `src/data/site.ts` 填写:

```ts
export const music: Music = { src: "/audio/our-song.mp3", title: "我们的歌" }
```

保存后顶栏右侧(主题切换左边)出现 40×40 音乐按钮:点击播放 / 暂停,循环播放,不自动播放;`aria-label` 随状态在「播放背景音乐 / 暂停背景音乐」间切换。`src` 留空时按钮与 `<audio>` 都不渲染。

### 5. Hero 主视觉视频(等素材)

`hero.media` 支持 `video`(6–10 秒无声循环 mp4)、`poster`、`photo`;全部留空时封面只显示纸面 + 光晕 + 星尘。放入 `public/photos/` 后填路径即可,降级链 video → poster → photo。

---

## 部署(Vercel)

1. 把项目推到 GitHub 私有仓库(确认 `.gitignore` 生效:`materials/`、`.preview/`、`.next/`、`node_modules/` 不被提交)。
2. Vercel 导入仓库,Framework 选 Next.js,构建命令 `npm run build`,无需修改输出目录。
3. **必须设置环境变量 `NEXT_PUBLIC_SITE_URL`**(例如 `https://your-domain.vercel.app`):`app/layout.tsx` 用它作为 `metadataBase`,否则微信分享卡的 `og:image` 会指向 `http://localhost:3000`。
4. `.vercelignore` 已排除 `materials/`、`.preview/`、`screenshots/`,私人素材不会上传到构建环境。
5. 这是给一个人看的私人链接:请勿公开传播或提交到公开仓库;真实照片、聊天线索、敏感内容上线前请本人确认。

---

## 隐私与内容红线

- `materials/`(微信聊天记录、记忆清单初稿、原始素材)只留在本机,已写入 `.gitignore` 与 `.vercelignore`;聊天截图不上网站。
- 密钥、口令、令牌绝不写入任何项目文件或文档。
- 未获本人确认的聊天线索不进入网站;敏感段落整体排除,永不进入文案。
- 聊天记录导出工具与流程见 `.claude/skills/wedding-content-pipeline/` 与 `materials/`。

---

## 质量检查与本地 QA 脚本

每次改动后的最低检查:

```bash
npm run lint
npm run build          # 先停 dev;构建后再 npm run dev
```

`.preview/` 下有本地无头 Chrome(CDP)与 Node 自测脚本(临时工具,已忽略,不属于交付物):

| 脚本 | 用途 |
| --- | --- |
| `node .preview/test-dates.mjs` | `src/lib/dates.ts` 22 项断言(相恋天数、纪念日、闰年、格式化) |
| `node .preview/contrast.mjs` | 38 组前景/背景对比度断言(浅 / 深 / Noir) |
| `node .preview/interact.mjs [url]` | 相册灯箱与求婚祝贺层 20 项交互:焦点移入、Tab 循环、Esc、焦点还原、按钮文案 |
| `node .preview/music-test.mjs [--expect]` | 音乐按钮未配置态 / 配置态实测(需先按 §4 临时配置曲目) |
| `node .preview/shot.mjs <url> <outDir> [--mobile] [--theme=light|dark] [--reduced] [--full] [--sections=...]` | 截图 + console / 横向溢出 / 章节位置 / `[data-reveal]` 最终态统计 |
| `node .preview/timeline-end.mjs [宽] [高]` | 桌面时间轴滚到结尾,量最后一列是否落在容器内 |

截至 2026-12-20 的实际结果见 [docs/ACCEPTANCE.md](./docs/ACCEPTANCE.md)。

---

## 已踩过的坑(改代码前先看)

1. **dev 图片缓存**:见「替换成你们的真实内容 → 照片」。
2. `prefers-reduced-motion`:不要用 framer 的 `useReducedMotion()`(客户端首帧即读 `matchMedia`,与 SSR 的 false 不一致会导致水合报错),统一用 `src/hooks/use-reduced-motion.ts` 的 `usePrefersReducedMotion()`;`[data-reveal]` 标记与 `globals.css` 里的 reduced 兜底规则不要删。
3. `postcss.config.js` 必须给 autoprefixer 显式传 `overrideBrowserslist: ["defaults", "not dead"]`,否则 Turbopack 构建报 `block.slice is not a function`。
4. `lucide-react` 必须保持 1.x(0.363 不支持 React 19)。
5. `html { scroll-behavior: smooth }` 与 Hero 的 rAF 逐帧滚动冲突 → 滚动期间临时改 `auto`;`html { position: relative }` 用于消除 framer `useScroll({ target })` 警告。
6. 时间轴 SSR 默认渲染移动版纵向列表,挂载后才按断点切换桌面横移;`SparkleField` 随机数取整防 dev 水合警告 —— 勿改回。
7. Tailwind `@apply glass-card` 会把声明内联进 `.card`,移动端性能覆盖要同时写 `.glass-card, .card`,并放在 `.dark .paper-grain` 之后。
8. 导航锚点(`px-3 py-1.5 text-xs`,高 28px)与右侧圆点(`h-6 w-6`,24×24)是触控/指针目标下限,不要缩小;弹层务必走 `useDialogFocus`。
9. `next lint` 已移除;`AGENTS.md` 由 `next dev` 自动写入/维护,不是手写文档。

---

## 许可

本项目为私人项目,未声明开源许可。第三方依赖与 `.claude/skills/` 下各 Skill 的许可见各自目录(UI UX Pro Max · MIT;Frontend Design · Apache-2.0;Addy Osmani Agent Skills · MIT,见 `.claude/skills/ADDY_AGENT_SKILLS_LICENSE.txt`)。
