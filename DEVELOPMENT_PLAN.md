# Love Story 两天开发计划

> 2026-12-20 · PM 维护 · 需求依据 [docs/PRD_V2.md](./docs/PRD_V2.md) · 规范依据 [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) · 验收记录 [docs/ACCEPTANCE.md](./docs/ACCEPTANCE.md)
> 分工:PM 定范围与优先级 → UI Designer 定版式与动效语法 → Frontend 实现 → QA 实测截图 → Code Reviewer 审查。三个 Skill 各司其职、不重复:UI UX Pro Max = 可访问性/交互规则检查;Frontend Design = 视觉方向与反模板化审查;Addy Osmani Agent Skills = 规格→拆分→增量→测试→审查流程(`code-review-and-quality` 等)。

## 第一天(2026-12-19,已完成 · 见 PROGRESS.md)

| 任务 | 优先级 | 结果 |
| --- | --- | --- |
| Design System v1(象牙纸/暖金/Noir token、字体、圆角、阴影、缓动) | P0 | ✅ |
| Hero「见字如面」重构(逐字入场、光晕、星尘、滚动退出、CTA) | P0 | ✅ |
| 手机真机适配修复(玻璃模糊降级、SSR 移动版时间轴、`allowedDevOrigins`) | P0 | ✅ |
| 过渡顺滑度优化(`EASE_SOFT`、滚动退出与入场层分离、视差仅桌面) | P1 | ✅ |
| 微信聊天导出 26,046 条 → 记忆清单初稿 v0.2(仅本地 `materials/`) | — | ✅ 待本人挑选确认 |

第一天结束时已有:7 个章节都能跑、都好看,但存在 PRD V2 第 2 节列出的 8 个问题(拼接感、重复、卡片化、占位未标记等)。

## 第二天(2026-12-20,本次)

### 阶段 0 · 团队与流程(上午)
- [x] 读取全部项目文件与素材现状(第 1 步)
- [x] 项目级安装三个 Skill 并验证可被识别、可被调用(第 2 步)
  - UI UX Pro Max 2.15.0(MIT)· Frontend Design(Apache-2.0)· Addy Osmani Agent Skills 26 个(MIT)
- [x] 冲突检查:UI UX Pro Max 自动婚庆配色/字体不采纳,只采纳可访问性与交互规则(第 3 步)
- [x] 审查原方案 → **PRD V2.0**(第 4、5 步)
- [x] 两天计划与优先级(第 6 步)
- [x] 判断当前最该做:模块 M1 叙事主线(第 7 步)

### 阶段 1 · P0 模块(核心交付)

| 模块 | 内容 | 涉及文件 | 验收要点 |
| --- | --- | --- | --- |
| **M1 叙事主线** | ① 章节序列「其一…其五 / 终章」写入数据层,导航/圆点/各章眉题共用;② Our Story 重写为「起笔」:行遮罩上浮 + 首字下沉 + 时间跨行 + 照片冲印与 clip-path 擦除,删被遮挡的「04」水印;③ Timeline 改造为「年轮」:去卡片,年份即版面,真实节点金色实心、占位节点空心描边 + `示例 · 待补全`;reduced-motion 退化为纵向静态列表;④ `<DraftTag>` 组件 + `placeholder` 数据约定;⑤ 修 framer dev 警告(`html{position:relative}`、`useScroll` ref 同组件) | `src/data/site.ts`、`src/components/ui/draft-tag.tsx`、`StorySection.tsx`、`TimelineSection.tsx`、`AlbumSection.tsx`/`DataSection.tsx`/`LetterSection.tsx` 眉题、`app/globals.css` | lint 通过;桌面 1440 与移动 390/375 截图;console 0 warning;水印不穿帮;占位标签可见 |
| **M2 朝夕** | ① 爱的数据去 5 张同款卡片与装饰脉冲点,改编辑式数字版面(实时相爱天数为主角、真实派生数据与占位数字分栏、占位带 `示例数字`);② **新增纪念日区块**:相识纪念日(每年)、求婚日(一次性),「下一个纪念日」实时倒数,仅用已确认日期;③ 纯函数放 `src/lib/dates.ts` 并用 Node 实测 | `src/lib/dates.ts`、`src/data/site.ts`(`anniversaries`)、`DataSection.tsx` | 天数/倒数与真实日期一致;换日逻辑正确;标签可见;无卡片墙 |
| **M3 信笺 + 相册 + 求婚打磨** | ① Letter 去玻璃卡片,信纸化(纸面、横线感、称呼/正文/落款),蜡封保留为唯一点缀,占位带 `示例信件`;② Album 占位标签(网格说明 + 灯箱图注),灯箱 Esc 关闭与焦点还原;③ Proposal 去 emoji、`noir-faint`→`noir-muted`、YesOverlay Esc 关闭 + 焦点管理;④ SectionDots 圆点点击区放大到 ≥24px;⑤ Navbar 锚点点击区 ≥24px | `LetterSection.tsx`、`AlbumSection.tsx`、`ProposalSection.tsx`、`SectionDots.tsx`、`Navbar.tsx` | 截图目检;键盘可达;对比度实测 |

### 阶段 1 · 结论(2026-12-20 验收)
- M1 / M2 / M3 全部完成并通过质量门禁;修改文件、命令原始输出、截图清单与已知事项见 [docs/ACCEPTANCE.md](./docs/ACCEPTANCE.md) §2–§4。

### 阶段 2 · P1(P0 完成且不回归后)
- [x] 照片灯箱(已有,回归验证:interact 20/20;审查修复占位尺寸,固定 4:5 画框)
- [x] 页面进度指示(已有,点击区已加大;圆点对比度修正为 gold-ink / muted-foreground/75,≥3:1)
- [x] 重要纪念日提醒:「下一个纪念日」页面内倒数(跨设备推送 → P2)
- [x] 背景音乐控制:接口与按钮完成 —— 顶栏右侧 40×40 圆钮,配置 `music.src` 才出现,**无曲目不渲染按钮**;临时 WAV 实测 7/7 后还原。真实曲目放入 `public/audio/` 并填 `site.ts` 即启用
- [ ] 视频播放:Hero `media.video` 配置已支持,等真实素材(本轮未实测)

### 阶段 3 · 质量门禁(必须实际执行)
- [x] 1. `npm run lint`(`tsc --noEmit`)→ exit 0
- [x] 2. `npm run build`(先停 dev,构建后重启)→ exit 0,5/5 静态页无警告
- [x] 3. CDP 无头 Chrome 实测:`1440×900` 桌面、`390×844` / `375×667` 移动、浅色与深色、`prefers-reduced-motion` → 全部 `overflowX: false`,console 除 dev reduced 的 framer 自身提示外均为 none;截图目检通过
- [x] 4. 对比度脚本实测 → 38/38 达标(滚动进度条为文档化装饰性例外)
- [x] 5. `code-review-and-quality` 审查并修复确认的问题 → Critical 1 / Required 2 / Nit 1 已修并复验;其余 3 项记录在案
- [x] 6. 更新 `docs/ACCEPTANCE.md`、`PROJECT_STATUS.md`、`README.md`、`PROGRESS.md`、项目记忆

### 阶段 4 · P2(明确不做,仅记录)
可视化后台、云端照片管理、AI 回忆搜索、旅行地图、3D 相册、长期家庭纪念馆、推送通知。

## 依赖与等待本人确认的事项
- 真实照片(相册 6 张 + 起笔配图)、主视觉素材、音乐、视频 → 放进 `public/` 对应目录后替换 `site.ts` 路径。
- 2022–2026 故事细节、三封信正文、未核实数字 → 目前是带标签的占位。
- 聊天线索(订婚、婚期、生日、工作等)→ 未确认前不上线;敏感段永久排除。
