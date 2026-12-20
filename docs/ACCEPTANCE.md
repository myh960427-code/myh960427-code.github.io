# Love Story 模块验收记录

> 2026-12-20 · 由 QA 实测、Code Reviewer 复核 · 需求依据 [PRD_V2.md](./PRD_V2.md) · 规范依据 [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) · 计划依据 [DEVELOPMENT_PLAN.md](../DEVELOPMENT_PLAN.md)
> 原则:本文只记录**实际执行过**的命令与结果;未执行的写「未执行」,不写「预计通过」。

---

## 0. 验收环境与方法

| 项 | 说明 |
| --- | --- |
| 运行环境 | Windows 11 · Node 26.15 · `D:\WEDDING`(非 git 仓库) |
| 被测版本 | 2026-12-20 工作区最终状态(含 Code Review 修复;见 §5) |
| 类型检查 | `npm run lint`(`tsc --noEmit`) |
| 生产构建 | `npm run build`(Next.js 16.5.3 Turbopack),构建前先停 dev,构建后 `npm run start` 复验再重启 dev |
| 浏览器实测 | 无头 Chrome + CDP 脚本(位于 `.preview/`,已被 `.gitignore` / `.vercelignore` 排除,**不属于交付物**);`--theme=light|dark` 显式模拟配色,`--reduced` 模拟 `prefers-reduced-motion: reduce`,移动端用 `Emulation.setDeviceMetricsOverride { mobile: true }` + iPhone UA |
| 纯函数自测 | `node .preview/test-dates.mjs`(直接 import `src/lib/dates.ts`) |
| 对比度自测 | `node .preview/contrast.mjs`(纯 Node HSL→sRGB→WCAG 相对亮度,含 alpha 合成与渐变色标最差值) |

---

## 1. 总览

| 模块 | 范围 | 结论 | 关键证据 |
| --- | --- | --- | --- |
| **M1 叙事主线** | 章节序列、起笔重写、年轮改造、`<DraftTag>`、framer 警告修复 | ✅ 通过 | lint/build 通过;QA 截图矩阵 console `none`;reduced 最终态全到位 |
| **M2 朝夕** | 编辑式数字版面、纪念日区块、`dates.ts` 纯函数 | ✅ 通过 | `dates.test: 全部断言通过 (22 项)`;Day 1,541 实时派生;截图目检 |
| **M3 信笺 + 相册 + 求婚打磨** | 信纸化、灯箱占位标签/焦点、祝贺层焦点、圆点与锚点点击区 | ✅ 通过 | `interact.test: 20/20 通过`(dev 与生产各一次);对比度 38/38;灯箱截图目检 |
| **P1 音乐控制接口** | 顶栏音乐按钮(配置曲目才出现) | ✅ 接口完成,⏸ 等真实曲目 | 未配置 `1/1`;临时 WAV 配置态 `7/7`(测后已删 WAV、还原配置) |
| **P1 照片灯箱(回归)** | 共享元素动画 + 固定 Noir 场景 + 焦点管理 | ✅ 通过 | `interact.test` 前 11 项;灯箱桌面/移动截图 |
| **P1 页面进度指示(回归)** | 顶栏进度条 + 右侧圆点 | ✅ 通过 | 对比度修正后复跑 38/38;箭头/圆点点击区 ≥ 24px |
| **P1 视频播放** | Hero `media.video` 降级链 | ⏸ 等素材 | 无真实视频,未做实机验证(代码沿用 12-19 实现) |
| **P2** | 后台、云端照片、AI 搜索、旅行地图、3D 相册、家庭纪念馆、推送 | 明确不做 | 见 PRD §4 |

---

## 2. M1 叙事主线(其一/其二 + 全局)

**改动文件**:`src/data/site.ts`、`src/components/ui/draft-tag.tsx`(新)、`src/components/effects/Photo.tsx`、`src/components/sections/StorySection.tsx`、`src/components/sections/TimelineSection.tsx`、`app/globals.css`(另有 `SectionDots` 等共用文件见 M3)。

**实现要点**
- 章节序列 `sections`(id / 章节序列名 / 短标签)写入数据层,导航、右侧圆点、各章眉题 `eyebrowOf()` 共用:封面 → 其一 Our Story「起笔」→ 其二 Timeline「年轮」→ 其三 Memories「回忆相册」→ 其四 Our Days「朝夕」→ 其五 Love Letter「信笺」→ 终章 Proposal「求婚」。
- Our Story 改为「起笔」:行遮罩上浮 + 首字下沉 + 时间跨行 + 照片「冲印纸」(`rounded-inner` 纸边 + `shadow-lift`)与 `clip-path` 擦除;删掉被照片遮挡一半的「04」水印;不再逐年罗列,与年轮分工。
- Timeline 改为「年轮」:去卡片,年份即版面;真实节点(2022 相识 10 月 1 日、2027 求婚 3 月 10 日)= 金色渐变实心年份 + 实心图标圆底 + 日期;占位节点(2023–2026)= 空心描边年份 + 虚线圆底 + `<DraftTag>示例 · 待补全</DraftTag>`。桌面端 260vh sticky 滚动驱动横向长卷;移动端、SSR 首帧、reduced-motion 一律纵向金线列表。
- `<DraftTag>` 统一占位标记:`示例文案 · 待替换` / `示例 · 待补全` / `示例数字` / `示例信件` / `示例配图 · 待替换`,数据层由 `placeholder: true` 驱动,换成真实内容改 `false` 标签自动消失。
- framer dev 警告修复:`html { position: relative; }`;`TimelineDesktop` 的 `sectionRef` 与 `useScroll` 同组件。

**验收项**
| 验收点 | 方法 | 实际结果 |
| --- | --- | --- |
| 类型检查 | `npm run lint` | exit 0 |
| 生产构建 | `npm run build` | exit 0,`✓ Compiled successfully in 1812ms`,`Generating static pages (5/5)`,`Route (app)` 4 条(见 §4.2) |
| 水印不穿帮 | 桌面/移动 起笔整段截图目检(`.preview/shots-qa/qa-*-story-full.png`) | 无「04」残留;照片冲印与首字下沉正常 |
| 占位标签可见 | 截图 + DOM 查询 | 起笔段落/配图、年轮占位节点、相册、数字、信件均带对应标签 |
| console | CDP 采集 `Runtime.consoleAPICalled`(error/warning)+ `exceptionThrown` | 见 §4.3 矩阵,全部 `console issues: none` |
| 无横向溢出 | `scrollWidth > innerWidth` | 全部 `overflowX: false` |
| 时间轴末列不被裁 | `.preview/timeline-end.mjs` 在三档视口滚到进度 1 量末列右缘 | 1440×900 / 768×1024 / 1024×768 均为 `p1: { gapRight: 96, lastVisible: true, overflowX: false }`(96 = 轨道 `md:pr-24` 的内边距,即末列停在容器右缘内 96px 处,不贴边也不被裁) |
| reduced-motion | 生产构建 `--full --theme=light --reduced` | `revealTotal: 20, revealNotFinal: 0`;`timelineH: 1368`(退化为纵向列表,非 260vh);`overflowX: false`;`console issues: none`;截图 `.preview/shots-qa/final-rm-d-light-rm-*.png` 目检:数字直接为最终值(1,541 天与 5 / 12 / 2,190 / 480),终章完整可见 |

**未完成 / 已知**
- 2023–2026 时间节点、Story 两段正文、起笔配图仍为占位(等真实资料,见 PROJECT_STATUS)。

---

## 3. M2 朝夕(其四)

**改动文件**:`src/lib/dates.ts`(新)、`src/data/site.ts`(`anniversaries`、`loveStats`)、`src/components/sections/DataSection.tsx`、`src/hooks/use-reduced-motion.ts`(新,配合计数动画)。

**实现要点**
- 去掉 5 张同款圆角卡片与装饰脉冲点,改编辑式数字版面:左侧「相爱的日子」实时天数为主角(滚动进入视口后数字计数;reduced 直接显示最终值);右侧/下方为真实派生数据与占位数字分栏,占位数字带 `<DraftTag label="示例数字">`。
- 新增「纪念日」区块(数据 `anniversaries`):相识纪念日(每年,`recurring: true`)、求婚日(一次性,`recurring: false`);「下一个纪念日」实时倒数;只用已确认日期(`site.anniversary = 2022-10-01`、`site.proposalDate = 2027-03-10`),不虚构纪念日。
- 纯函数集中在 `src/lib/dates.ts`(本地日历日):`parseYMD` / `toISO` / `dayStart` / `daysBetween` / `todayYMD` / `daysSince` / `anniversaryStatus` / `formatDotted` / `formatMonthDay`。

**验收项**
| 验收点 | 方法 | 实际结果 |
| --- | --- | --- |
| 日期函数 | `node .preview/test-dates.mjs` | `dates.test: 全部断言通过 (22 项)`(另 Node 打印 `[MODULE_TYPELESS_PACKAGE_JSON]` 提示,不影响结果) |
| 页面数字与日期一致 | 截图 + 脚本读取 `ledger` | `ledger: "自 2022.10.01 相识以来"`;2026-12-20 页面显示 `1,541`(与单测 `daysSince("2022-10-01", 2026-12-20) = 1541` 一致,即已过去的整天数);跨年 `5 次` = 2023–2027 五个元旦 |
| 纪念日倒数 | 截图目检 `qa-*-data-full.png` | 相识纪念日(每年 10 月 1 日)与求婚日(2027-03-10)列出;「下一个纪念日」为 2027-03-10 求婚日(由 `anniversaryStatus` 计算,单测覆盖) |
| 占位数字有标签 | DOM 查询 + 截图 | 一起的旅行 / 共进的晚餐 / 看过的日落 带「示例数字」;跨年次数不带标签(真实派生) |
| 无卡片墙 | 截图目检(桌面浅/深、移动浅/深) | 细线分栏的编辑式版面,无圆角卡片堆叠 |
| reduced-motion | §2 同一轮生产 reduced 实测 | 计数不播放,直接呈现 1,541 与四个最终数字 |

**未完成 / 已知**
- 「一起的旅行 12+ / 共进的晚餐 2,190+ / 看过的日落 480+」仍是带标签的占位数字,等本人提供。
- `anniversaryStatus` 对 2 月 29 日的周年会顺延到 3 月 1 日(当年无 2/29 时);当前两个日期均不涉及(FYI)。

---

## 4. M3 信笺 + 相册 + 求婚打磨(其五/其三/终章 + 导航)

**改动文件**:`src/components/sections/LetterSection.tsx`、`src/components/sections/AlbumSection.tsx`、`src/components/sections/ProposalSection.tsx`、`src/components/effects/Parallax.tsx`、`src/components/sections/Hero.tsx`、`src/components/layout/SectionDots.tsx`、`src/components/layout/Navbar.tsx`、`src/components/layout/MusicToggle.tsx`(新)、`app/page.tsx`、`public/audio/README.txt`(新)、`src/hooks/use-dialog-focus.ts`(新)、`src/hooks/use-reduced-motion.ts`(新)。

### 4.1 逐项结果

| 验收点 | 方法 | 实际结果 |
| --- | --- | --- |
| 信笺去玻璃卡片 | 截图目检 `qa-*-letter-full.png` | 三张信纸错落摊开:纸面 + 信笺横线感(`ruledPaper` 2.1em 行距)+ 称呼/正文/落款;蜡封保留为唯一点缀;占位正文带「示例信件」标签 |
| 相册占位标记 | 截图 + DOM | 网格顶部「示例配图 · 待替换」;灯箱图注含配文 + `示例 · 待补全`(Noir 样式) |
| 灯箱键盘与焦点 | `node .preview/interact.mjs` 前 11 项 | 全部 PASS:6 个按钮、打开(`role=dialog aria-modal=true`)、图注、焦点移到关闭钮、Tab / Shift+Tab 不逃出、Esc 关闭、焦点还原到触发按钮、点照片本体不误关、关闭钮关闭、第二张照片 Esc 还原 |
| 灯箱占位尺寸(审查修复) | `.preview/lightbox-shot.mjs` 实测 + 截图 `.preview/shots-qa/lightbox-d.png` / `lightbox-m.png` | 修复前占位仅 197×44 小胶囊;修复后 `figure 544×717 / placeholder 544×680`(1440×900)、`figure 343×466 / placeholder 343×429`(390×844),4:5 画框内居中金线稿图标 |
| 灯箱真实照片路径 | 临时生成 1200×900 测试 JPEG 放入 `public/photos/photo-1.jpg` 后重跑同一脚本 + 截图目检 | 4:3 横图在 4:5 画框内 `object-contain` 居中显示,上下为 `bg-white/[0.04]` 衬底,不裁切、不变形;测后已删除临时照片并清 `.next/dev/cache/images`(见 §6 踩坑) |
| 求婚按钮文案 | `interact.test` | 逐次升级 `再抱紧一点 → 真的不再想想吗 → 你忍心吗 → 好吧,那我再问一次`;无 emoji;第 4 次后停在最后一句 |
| 祝贺层 | `interact.test` 后 8 项 | 点「我愿意」弹出 `aria-label="求婚成功"` 的祝贺层;焦点移入关闭钮;Tab 不逃出;Esc 关闭并还原焦点到「我愿意」;关闭钮关闭 |
| 祝贺层目检 | 截图 `yes-d.png` / `yes-m.png` | 黑金卡片、戒指、`She said YES`、副文案与落款完整,无溢出 |
| `noir-faint` 不再用于正文 | 代码检索 + 对比度脚本 | 仅 `noir-muted`(8.35:1 / 8.95:1);`noir-faint` 旧值 4.83:1 仅记录不再使用 |
| 圆点导航对比度修复 | 对比度脚本 | 激活圆点改 `bg-gold-ink`(浅 5.76:1 / 深 11.53:1);未激活改 `muted-foreground/75`(浅 3.19:1 / 深 4.86:1),均 ≥ 3:1 |
| 圆点/锚点点击区 | 代码检查 | 圆点链接 `h-6 w-6`(24×24px,满足 WCAG 2.2 2.5.8 最低 24px);桌面锚点 `px-3 py-1.5 text-xs`(行高 16 + 上下 12 = 高 28px) |

### 4.2 质量门禁原始结果

```
> wedding-website@0.1.0 lint
> tsc --noEmit
lint exit=0
```

```
> wedding-website@0.1.0 build
> next build

▲ Next.js 16.5.3 (Turbopack)
✓ Running next.config.js took 33ms

  Creating an optimized production build ...
✓ Compiled successfully in 1812ms
  Running TypeScript ...
  Finished TypeScript in 3.6s ...
  Collecting page data using 6 workers ...
✓ Generating static pages using 6 workers (5/5) in 1201ms
  Finalizing page optimization ...

Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /icon.svg
└ ○ /opengraph-image

○  (Static)  prerendered as static content
build exit=0
```

```
interact.test: 20/20 通过
console issues: none          ← 开发服务器(最终状态,清缓存重启后)
interact.test: 20/20 通过
console issues: none          ← 生产构建 npm run start
```

```
PASS 相册有 6 个可打开灯箱的照片按钮 / PASS 灯箱打开 / PASS 图注 / PASS 焦点移入 /
PASS Tab 不逃出 / PASS Shift+Tab 不逃出 / PASS Esc 关闭 / PASS 焦点还原 / PASS 点照片本体不误关 /
PASS 关闭钮关闭 / PASS 第二张 Esc 还原 / PASS 撒娇按钮逐次升级文案 / PASS 无 emoji /
PASS 第 4 次后停在最后一句 / PASS 点「我愿意」弹出祝贺层 / PASS 焦点移入 / PASS Tab 不逃出 /
PASS Esc 关闭 / PASS 焦点还原到「我愿意」 / PASS 关闭钮关闭
```

### 4.3 QA 截图矩阵(CDP 无头 Chrome;全部 `overflowX: false`;除注明外 `console issues: none`)

| 组 | 视口 | 主题/模式 | 日志 | 截图(`.preview/shots-qa/`) |
| --- | --- | --- | --- | --- |
| 桌面浅色 | 1440×900 | light · `--full` | `.preview/qa-d-light.log` | `qa-d-light-00-top.png`、`qa-d-light-{story,timeline,album,data,letter,proposal}-full.png` |
| 桌面深色 | 1440×900 | dark · `--full` | `.preview/qa-d-dark.log` | `qa-d-dark-*` |
| 移动浅色 | 390×844 | light · mobile · `--full` | `.preview/qa-m-light.log` | `qa-m-light-*` |
| 移动深色 | 390×844 | dark · mobile · `--full` | `.preview/qa-m-dark.log` | `qa-m-dark-*` |
| 小屏移动 | 375×667 | light · mobile | `.preview/qa-375.log` | `qa-375-m-light-{hero,story,timeline,album,data,letter,proposal}.png` |
| 减少动态(开发) | 1440×900 | light · reduced | `.preview/qa-reduced.log` | `d-light-rm-*.png`;console 仅 1 条 framer 自身的 `You have Reduced Motion enabled on your device. Animations may not appear as expected.`(dev 专用 warnOnce,生产构建已剥离) |
| 减少动态(生产) | 1440×900 | light · reduced · `--full` | `.preview/qa-prod-rm.log` | `prod-rm-d-light-rm-*.png` |
| 减少动态(最终复测,生产) | 1440×900 | light · reduced · `--full` | `.preview/qa-final-rm.log` | `final-rm-d-light-rm-*.png` |
| 灯箱 / 祝贺层 | 1440×900、390×844 | light | — | `lightbox-d.png`、`lightbox-m.png`、`yes-d.png`、`yes-m.png` |
| 音乐按钮(配置态临时截图) | 1440×900 / 390×844 | light / dark | `.preview/music-shot*.log` | `music2-d-light-00-top.png`、`music2-m-dark-00-top.png` |

> 说明:`--full` 模式在页面顶部采集的 `info` 里 `revealNotFinal` 在普通(非 reduced)模式下等于视口外尚未触发的入场元素数(如桌面 13、移动 20),属预期;reduced 模式 CSS 直接强制最终态,故为 0。滚到底部后仍为 `opacity: 0` 的元素经逐类核对均为预期隐藏项:右侧圆点 tooltip(7 个)、相册悬停遮罩(6 个)、Hero 滚动退出组。逐段滚动的 `qa-*-full.png` 目检未见空白章节。

**截图目检结论(逐张看过)**:
- 浅色桌面:`subtitle`、起笔/年轮/相册/朝夕/信笺/终章版式正常,无遮挡、无穿帮。
- 深色桌面:Hero / Story / Timeline / Data / Letter / Album / Proposal 正常,金色对比足够。
- 移动浅色:Hero / Story / Timeline / Data / Letter / Album / Proposal 正常(时间轴为纵向金线);移动深色 Data 正常;375 Hero / Timeline 正常。
- reduced:时间轴纵向;朝夕数字与四个统计直接为最终值;终章完整显示。
- 音乐按钮配置态:位于顶栏主题切换左侧,不压住 Hero 落款。

### 4.4 对比度实测(`node .preview/contrast.mjs`)

```
INFO  浅·滚动进度条 bg-gold-fill × background(装饰性进度提示,不参与阈值): 1.57 / 2.02 / 3.46
INFO  深·滚动进度条 bg-gold-fill × background(装饰性进度提示,不参与阈值): 11.20 / 8.71 / 5.10
PASS  13.61:1  (≥4.5)  浅·正文 foreground × background
PASS   8.55:1  (≥4.5)  浅·正文 foreground/85 × background(故事段落)
PASS   5.31:1  (≥4.5)  浅·muted-foreground × background(说明/注脚)
PASS   5.76:1  (≥4.5)  浅·gold-ink × background(眉题/DraftTag 11px)
PASS   4.72:1  (≥4.5)  浅·按钮文字 primary-foreground × 填充金(三色标最差)
PASS   3.16:1  (≥3)    浅·金色渐变标题(大号) × background
PASS   5.76:1  (≥3)    浅·gold-ink 图标/激活圆点(UI) × background
PASS   3.19:1  (≥3)    浅·章节圆点(未激活)muted-fg/75 × background
PASS  16.58:1  (≥4.5)  深·正文 foreground × background
PASS  11.53:1  (≥4.5)  深·gold-ink × background(眉题/DraftTag 11px)
PASS   4.97:1  (≥4.5)  深·按钮文字 primary-foreground × 填充金(三色标最差)
PASS   4.86:1  (≥3)    深·章节圆点(未激活)muted-fg/75 × background
PASS  15.81:1  (≥4.5)  Noir·正文 noir-text × noir-surface(祝贺层)
PASS   8.35:1  (≥4.5)  Noir·noir-muted × noir-surface(引语/副文案 14–16px)
PASS   8.95:1  (≥4.5)  Noir·noir-muted × noir-bg(灯箱图注/终章副标题)
PASS   5.12:1  (≥3)    Noir·金色渐变标题(大号) × noir-surface
PASS  13.62:1  (≥4.5)  Noir·gold-200 × noir-surface(DraftTag noir 11px)
PASS   5.98:1  (≥4.5)  Noir·终章眉题 text-primary(浅色主题值) × 舞台中心
PASS   7.81:1  (≥4.5)  Noir·终章眉题 text-primary(深色主题值) × 舞台中心
PASS  12.70:1  (≥4.5)  Noir·按钮 noir-text × noir-glass
PASS   4.83:1  (≥4.5)  Noir·noir-faint × noir-bg(旧值,已不再用于正文,仅记录)

contrast.test: 38/38 达到阈值
```

(以上为节选,完整的 38 条见脚本输出;阈值:正文 4.5:1,大号文字 / 非文字 UI 3:1。)

**唯一记录在案的不达标项**:浅色主题顶栏滚动进度条 `bg-gold-fill` 三色标 1.57 / 2.02 / 3.46。它是纯装饰性进度反馈(不承载文字或唯一信息,位置/长度变化本身即信号,深色主题下为 11.20 / 8.71 / 5.10),按 WCAG 1.4.11「纯装饰元素」豁免,保留浅金视觉;文档化为例外。

---

## 5. P1 · 背景音乐控制接口

**改动文件**:`src/data/site.ts`(`Music` 接口 + `music` 配置,当前 `{ src: "", title: "" }`)、`src/components/layout/MusicToggle.tsx`(新)、`src/components/layout/Navbar.tsx`、`public/audio/README.txt`(新)、`app/page.tsx`。

**行为约定**
- `music.src` 为空:**不渲染按钮、不渲染 `<audio>`**。
- 配置后:顶栏右侧、主题切换左侧出现 40×40 圆钮(`glass-chrome`,与 ThemeToggle 同规格);点击播放/暂停;<audio loop preload="none">,不自动播放;`aria-pressed` 与 `aria-label` 随状态在「播放背景音乐:标题 / 暂停背景音乐:标题」间同步。

**实际执行的测试**
| 状态 | 命令 | 结果 |
| --- | --- | --- |
| 未配置(最终状态) | `node .preview/music-test.mjs` | `PASS 未配置 music.src 时不渲染音乐按钮与 audio 元素 — button=false, audio=0`;`music.test: 1/1 通过`;`console issues: none` |
| 临时配置(测试曲目 `_test-tone.wav` + `title: "测试曲目"`) | `node .preview/music-test.mjs --expect` | `music.test: 7/7 通过`:按钮与 audio 渲染;初始暂停、标签「播放背景音乐:测试曲目」、`aria-pressed=false`;在 header 内且紧邻主题切换钮、40×40;`loop`、`preload=none`;点击后 `paused=false` 且 `currentTime > 0.2`、标签变「暂停背景音乐:测试曲目」、`aria-pressed=true`;再次点击暂停并还原;可键盘聚焦 |
| 临时配置态截图 | `.preview/shot.mjs` 浅色桌面 / 深色移动 | `music2-d-light-00-top.png`、`music2-m-dark-00-top.png` 目检:按钮在顶栏主题切换左侧,不压住 Hero 落款 |
| 清理 | 删除 `public/audio/_test-tone.wav`;`site.ts` 还原 `src: ""` | 复跑未配置态 `1/1 通过` |

---

## 6. Code Review(`code-review-and-quality`,Addy Osmani Agent Skills)

审查范围:2026-12-20 全部改动文件(上表),五轴:正确性 / 可读性 / 架构 / 安全 / 性能。审查期间与之前 QA 发现并处理的问题:

| # | 严重级别 | 发现 | 处理 | 验证 |
| --- | --- | --- | --- | --- |
| 1 | **Critical(已修)** | reduced-motion 用户水合不一致:framer `useReducedMotion()` 在客户端首次渲染即读 `matchMedia`(SSR 恒为 false),而 Hero 的 `style` 与 `ProposalSection` 的 `initial` 依赖它 → 控制台报 `A tree hydrated but some attributes of the server rendered HTML didn't match` | 新建 `src/hooks/use-reduced-motion.ts` 的 `usePrefersReducedMotion()`(首屏两端 false,挂载后同步),替换 Hero / ProposalSection / TimelineSection / DataSection / Parallax 中的 `useReducedMotion` | 生产构建 reduced 模式 `console issues: none`;dev 仅剩 framer 自身 warnOnce(生产剥离) |
| 2 | **Required(已修)** | 相册灯箱占位图塌缩:`Photo` 的降级 `div` 没拿到确定的宽高,实测仅 197×44 一条小胶囊,图注紧贴其上 | `AlbumSection` 灯箱改为固定 4:5 画框(`aspect-[4/5] max-h-[min(82vh,680px)] w-[min(88vw,544px)]`,`bg-white/[0.04]` 衬底,`shadow-lift`),`Photo` 用 `fill` + `object-contain` | `lightbox-shot.mjs`:占位 544×680(桌面)/ 343×429(移动);临时真实 JPEG 验证 contain 居中;截图目检 |
| 3 | **Required(已修)** | `TimelineDesktop` 的 `maxX` 只在挂载时量一次,Webfont 晚加载改变轨道宽度后会偏差 | 改为 `ResizeObserver` 同时观察轨道与视口,替代 `window.resize` 监听 | `.preview/timeline-end.mjs` 三档视口 `p1 lastVisible: true, gapRight: 96, overflowX: false` |
| 4 | **Nit(已修)** | `ProposalSection` 注释写「最后绕回第一句」,与代码「停在最后一句」不符 | 注释改为「说完最后一句就停住(不绕回)」 | 代码核对 |
| 5 | **Optional(记录,未改)** | `useDialogFocus` 打开弹层时未锁定背景滚动(已声明 `aria-modal="true"`) | 记录为可选增强;当前灯箱/祝贺层为全屏固定层,Esc/关闭钮/焦点循环均可用 | — |
| 6 | **Nit(记录,未改)** | `site.ts` 的 `togetherYears` 用 `new Date("YYYY-MM-DD")`(UTC 解析),`dates.ts` 用本地日历日 | 纯年份差结果一致(4),不影响显示;统一留待后续整理 | — |
| 7 | **FYI(记录)** | Hero 滚动进度条浅色对比 1.57:1 | 装饰性进度提示,文档化豁免(见 §4.4) | — |

**其他审查结论**:无用户输入处理、无 `dangerouslySetInnerHTML`、无密钥/口令入库;`audio` 用 `preload="none"`;新增文件均 < 300 行;复用 `DraftTag` / `dates.ts` / `use-dialog-focus` / `use-reduced-motion`;未新增依赖;未发现性能或架构问题。

**审查后复验**:`npm run lint` exit 0 → `npm run build` exit 0 → `npm run start` 下 `interact.test 20/20`、`console issues: none`、灯箱占位 544×680、时间轴末列可见 → reduced 复测 `revealNotFinal: 0, console issues: none` → 停生产、重启 dev。

---

## 7. 本轮踩坑(勿回退 / 运维须知)

1. **Next 16 dev 图片缓存会「复活」已删除的照片**:Turbopack 把优化后的图片持久化在 `.next/dev/cache/images/`。替换或删除 `public/photos/*.jpg` 后,dev server 仍可能返回旧图(表现为 `Photo` 没走降级、控制台出现 Next 的 LCP `loading="eager"` 提示)。处理:停 dev → 删除 `.next/dev/cache/images` → 重启 dev。真实照片上线前只需放好文件,不会触发。
2. `useReducedMotion`(framer)不要用于会影响首帧渲染结果的地方,统一用 `usePrefersReducedMotion()`。
3. CSS `[data-reveal]` 的 reduced 兜底规则(`transform / clip-path / opacity` 强制最终态)与 `data-reveal` 标记不要删。
4. 真实照片到位后,若在 dev 无头滚动测试里看到 LCP 警告,是下面折叠的懒加载图片在程序化滚动中成为 LCP 候选所致;如希望首屏更快可后续给起笔照片加 `preload`(当前未加,等真实素材后再评估)。

---

## 8. 未完成事项汇总

- **等素材**:相册 6 张照片 + 起笔配图、Hero 主视觉照片/视频、背景音乐曲目、视频。
- **等本人提供内容**:Story 两段正文、2023–2026 年轮节点、三封信正文、三个占位数字、相册配文。
- **未确认线索不上线**:订婚(2026-05-02)、婚期(2027-05-03)、生日(10-29)、换工作、4/23 求婚梗等;敏感段永久排除。
- **未执行**:真实 iPhone 真机复测本轮改动(上一轮真机修复仍在:玻璃降级、SSR 移动版时间轴、`allowedDevOrigins`);视频路径无素材未测。
- **P2**:全部未做(见 PRD)。
