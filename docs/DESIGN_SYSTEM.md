# Love Story Design System v2.0

> 2026-12-20 · 由 UI Designer 维护 · 与 `app/globals.css`、`tailwind.config.js` 一一对应
> 来源:Design System v1(2026-12-19 已落地)+ 本次与三个 Skill 的对齐结论
> 改 token 先改本文档,再改代码。

---

## 0. 与三个 Skill 的关系(冲突检查结论)

| Skill | 它负责 | 与项目的冲突 | 采纳方式 |
| --- | --- | --- | --- |
| **UI UX Pro Max** | 设计系统、配色、排版、布局、组件规范 | 它的 `--design-system` 对「romantic wedding」自动给出的是**粉色 #DB2777 + Great Vibes 手写体 + Hero+Testimonials 轮播**——正是 brief 明确拒绝的通用婚庆模板;它的图标建议库是 Phosphor,项目已统一 lucide | **不采纳**其自动风格/配色/字体;它的**可访问性与交互规则**(对比度 4.5:1、触控目标、reduced-motion、next/image、focus、禁止 emoji 当图标、动效只用 transform/opacity)与本 DS 一致,逐条落实 |
| **Frontend Design** | 高质量页面、独特视觉语言、反模板化 | 它点名的「AI 生成感特征」里,我们有 3 项中招:①每章标题上方 ALL-CAPS 眉题 + 宽字距;②每章都是 fade-and-slide-up 入场;③卡片化/中圆点连接 meta 字符串("致 茹茹 · 展信佳") | ①眉题改为有信息量的**章节序列「其一…其五 / 终章」**(真实阅读顺序,才允许编号);②建立**分章动效语法**(§6),每章不同;③Hero 的「致 茹茹 · 展信佳」是本人确认的封面设计,保留 |
| **Addy Osmani Agent Skills** | 需求规格、任务拆分、增量开发、测试、代码审查、性能、安全 | 无视觉冲突 | 用于工作流:PRD → 两天计划 → 薄切片增量交付 → QA → Code Review;`accessibility-engineering` 用于对比度/焦点清单 |

**结论**:Design System 的视觉方向(象牙纸面 + 暖金 + Noir 终章 + 衬线 + 编辑式排版)由 brief 拍板,三个 Skill 不得改写;**只按它们的通用质量规则补缺口**(见 §8 变更记录)。

---

## 1. 视觉关键词

`电影书信` · `高级婚礼请柬` · `极简编辑式排版` · `暖金与象牙纸` · `黑金终章` · `一封信,不是七个页面`

记忆点分配(每个模块最多 1 个):封面=逐字金色「见字如面」;起笔=首字下沉的信笺开头;年轮=滚动驱动的年份长卷;相册=瀑布流与共享元素灯箱;朝夕=滚动计数的大数字 + 纪念日;信笺=摊开的信纸与蜡封;终章=黑金舞台上的钻戒与金粒子。

---

## 2. 色彩 Token(语义色,不写裸色值)

| Token | 浅色(象牙纸) | 深色(暖黑) | 用途 |
| --- | --- | --- | --- |
| `--background` | `42 38% 97%` | `32 24% 7%` | 页面底色 |
| `--foreground` | `30 16% 16%` | `42 30% 94%` | 正文/标题 |
| `--card` | `44 45% 99%` | `32 20% 10%` | 卡片玻璃底 |
| `--primary` | `38 90% 49%` | `41 92% 60%` | **填充金**:光晕、描边、圆点、进度、大数字渐变;不承载小字 |
| `--gold-ink` | `32 72% 32%` | `41 95% 64%` | **文字金**:所有金色小字、图标、标签;浅色底对比 ≈ 5.8:1 |
| `--secondary` | `30 32% 36%` | `36 30% 64%` | 引语作者等次级文字 |
| `--muted-foreground` | `30 10% 40%` | `40 12% 64%` | 正文辅助/描述 |
| `--border` | `38 26% 87%` | `35 16% 21%` | 分隔线、描边 |
| `--ring` | `32 72% 32%` | `41 95% 64%` | 焦点环(= gold-ink) |
| `noir-bg / surface / border / text / muted / faint` | 固定深色,不随主题 | 同左 | 终章、灯箱、祝贺层 |
| `--gradient-gold-fill` | 120° 亮金→深金 | 同 | 按钮、蜡封、时间轴底线等**非文字装饰填充**;浅色下不作激活圆点(对比不足)与文字底色;顶栏滚动进度条保留渐变为文档化装饰例外 |
| `--gradient-gold-text` | 浅色压深 / 深色提亮 | 随主题 | 金色渐变文字(标题关键词、大数字) |
| `--gradient-gold-text-noir` | 固定 | 固定 | Noir 场景金色文字 |
| `--gradient-noir-stage` | 径向暖黑 | 同 | 终章舞台背景 |

规则:金色**小字**一律 `text-gold-ink`(不用 `text-primary`);固定深色场景里金色文字用 `text-gold-gradient-noir` 或 `text-primary`(深色主题下的亮金)且必须实测对比;状态不能只靠颜色区分(占位= 虚线 + 标签文字,不是只变灰)。非文字图标/指示器与纸面 ≥ 3:1:右侧圆点激活 `bg-gold-ink`(浅 5.76 / 深 11.53)、未激活 `bg-muted-foreground/75`(浅 3.19 / 深 4.86)。

## 3. 字体与字阶

| 角色 | 字体 | 用法 |
| --- | --- | --- |
| 拉丁衬线 | Playfair Display(normal + italic) | 英文标题、年份、大数字、日期;仅拉丁文字允许斜体 |
| 中文衬线 | Noto Serif SC | 中文标题关键词、首字下沉、信件正文标题;中文**不用伪斜体** |
| 正文 | 系统无衬线(PingFang SC / SF Pro) | 正文、按钮、导航 |

字阶(移动 → 桌面):H1 60→108px(仅 Hero,逐字);H2 36→60px / 行高 1.15 / 字距 -0.01em;首字下沉 42→52px;大数字 48→96px(`.tabular`);引语 18→20px;正文 16→17/18px / 行高 1.8–1.95;描述 14→16px;眉题 12px;标签 11px。正文行宽 ≤ 约 34 个汉字(`max-w-[34em]` 级别)。所有数字 `.tabular`。

## 4. 间距、圆角、阴影、玻璃

- 间距:4/8 步进;章节纵向 `py-24 md:py-32`,每章至少一屏(`min-h-dvh`),内容宽 `max-w-6xl`。
- 圆角 token:`pill 999` / `inner 16`(照片冲印、内嵌) / `card 24`(仅 `.card`) / `frame 32`(弹层、大相框)。
- 阴影 token:`soft`(卡片静置) / `lift`(悬停、相片冲印) / `glow`(蜡封、CTA)。
- 玻璃 3+1 种,不新增:`.glass-card` `.glass-chrome` `.glass-bar` `.noir-glass`;移动端(<768)关闭 backdrop-filter 改用高不透明度底色。
- 纸张纹理 `.paper-grain`:仅 Hero 与深色场景;移动端关闭混合模式。

## 5. 组件规范

| 组件 | 规范 |
| --- | --- |
| `.card` | `glass-card + rounded-card + shadow-soft`;**不是默认容器**。仅用于:需要悬浮/独立玻璃容器的项目。起笔、年轮不再使用 |
| `.card-hover` | CSS hover:-translate-y-1 + 金色描边 + lift;不叠加 framer whileHover |
| `Button` | 默认金渐变 `text-primary-foreground`;`noir` 变体用于固定深色场景;focus 环统一 |
| `.eyebrow` | 12px / 500 / 字距 0.3em / `text-gold-ink`。**只写有信息量的章节序列**:`其一 · 我们的故事` … `其五 · 写给你的信`,终章 `终章 · The Moment`;Hero 保留 `A LETTER FOR YOU` |
| `<DraftTag>`(**新**) | 占位内容标记:虚线金边胶囊 + 金色圆点 + 11px 文字,如 `示例 · 待替换` / `示例 · 待补全` / `示例数字` / `示例信件` / `示例配图`。只挂在 `placeholder: true` 的数据上;换真实内容改标记即消失 |
| `Photo` | next/image + `onError` 降级为金色 duotone(`.ph-1..3`)+ 金线稿图标(strokeWidth 1.25)。灯箱:固定 4:5 画框 `aspect-[4/5] max-h-[min(82vh,680px)] w-[min(88vw,544px)]`,`Photo fill` + `object-contain` + `bg-white/[0.04]` 衬底 + `shadow-lift`;占位与真实照片同尺寸,**不要**在灯箱里用 `w-auto`(占位会塌缩成小胶囊) |
| `MusicToggle`(新) | 顶栏右侧、`ThemeToggle` 左侧的 40×40 `glass-chrome` 圆钮(`Pause` / `Music2`,`strokeWidth 1.5`);`aria-pressed` + 动态 `aria-label`;`music.src` 为空时不渲染按钮与 `<audio>`;`<audio loop preload="none">`,不自动播放 |
| `SectionDots` | 激活圆点 `h-7 w-1.5 bg-gold-ink`,未激活 `h-1.5 w-1.5 bg-muted-foreground/75`;链接点击区 `h-6 w-6`(24×24) |
| 照片冲印(新) | 起笔照片改为「冲印照」:`rounded-inner` + `p-2` 纸边 + `border-border/70` + `shadow-lift`,下方图注行(`figcaption`),不再用偏移金框与玻璃胶囊 |
| 年份长卷(新) | 年轮桌面端每格:`border-l` 细线分隔 + 上/下两段式;年份 Playfair 96–104px;真实节点金渐变 + 实心图标圆底 + 日期;占位节点**空心描边年份**(`-webkit-text-stroke` 1px gold-ink/55)+ 虚线图标圆底 + `<DraftTag>示例 · 待补全</DraftTag>` |
| 表格式/列表行(朝夕,模块 2) | 见模块验收记录;不使用 5 张同款卡片 |
| 信纸(信笺,模块 3) | 见模块验收记录;不用玻璃卡片 |
| 焦点 | `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`(Noir:`ring-primary` / `ring-offset-noir-*`) |
| 图标 | 统一 lucide,`strokeWidth={1.5}`;装饰图标 `aria-hidden`;不用 emoji 当图标或按钮文案 |

## 6. 动效语法(每章一种,不复制)

| 章节 | 入场语法 | 参数 |
| --- | --- | --- |
| Hero 封面 | 逐字上浮 + 眉题线 scaleX + 滚动退出 | y 28 / 1.0s / stagger 0.09,`EASE_SOFT` |
| 其一 起笔 | **行遮罩上浮**:每行/段包在 `overflow-hidden` 里,内层 y 110%→0;首字下沉;时间跨行淡入;照片 **clip-path 擦除**(inset 0 0 100% 0 → 0)+ scale 1.05→1 | stagger 0.12 / 1.0s;照片 1.25s / `EASE_SOFT` |
| 其二 年轮 | 桌面:滚动进度驱动横向位移(0.08→0.92 映射 0→-maxX)+ 底部金线 scaleX;移动:纵向金线 + 交错入场 | 260vh 滚动行程;sticky 一屏 |
| 其三 相册 | 三列视差瀑布 + 共享元素灯箱(`layoutId`) | 见 `AlbumSection` |
| 其四 朝夕 | 数字计数(easeOutCubic)+ 里程碑/纪念日行渐显 | 见模块 2 |
| 其五 信笺 | 信纸错落摊开(y + rotate 回正) | 见模块 3 |
| 终章 求婚 | 舞台元素依次升起(戒指 scale 0.7→1 / 文案 y 24→0)+ 金粒子 + 弹层 spring | `EASE_SOFT` / `SPRING_MODAL` / `SPRING_POP` |

通用规则:
- 统一缓动:`EASE_SOFT = [0.25,0.46,0.45,0.94]`(滚动入场);`EASE = [0.22,1,0.36,1]`(仅 Hero 与弹层)。spring 仅 `SPRING_MODAL` `SPRING_POP`。
- 统一时长 token:`instant 150 / fast 250 / base 400 / slow 700 / reveal 900 / hero 1000 ms`。
- 只动 `transform / opacity / clip-path`;不 animate width/height/top。
- `prefers-reduced-motion`:所有位移/擦除/视差/横向滚动关闭,直接呈现最终态(`<MotionConfig reducedMotion="user">` + `src/hooks/use-reduced-motion.ts` 的 `usePrefersReducedMotion()`;年轮 reduced 时退化为静态纵向列表;朝夕计数直接显示最终值)。**不要**用 framer 的 `useReducedMotion()`:客户端首帧即读 `matchMedia`,与 SSR 的 `false` 不一致会造成水合不匹配,只允许用于不影响首帧渲染结果的地方(本项目统一不用)。
- reduced 兜底:CSS `@media (prefers-reduced-motion: reduce) { [data-reveal] { transform: none !important; clip-path: none !important; opacity: 1 !important; } }`;所有自带初始隐藏/位移的入场元素都要标 `data-reveal`。
- 入场动画不阻塞交互;滚动驱动可被滚轮/触摸随时接管。

## 7. 布局规则

- 断点:移动优先;`md` 768 为桌面切换点;`lg` 1024 显示右侧圆点导航;`sm` 640。
- 章节骨架 `SectionShell`:一屏以上、`max-w-6xl`、默认头部(eyebrow + H2);需要自定义头部的章节(起笔)可不传 eyebrow/title 自绘。
- 触控目标:按钮高度 `lg=48px`;右侧圆点链接点击区 `h-6 w-6`(24×24,满足 WCAG 2.2 2.5.8 最低 24px);桌面锚点 `px-3 py-1.5 text-xs`(高约 28px);顶栏圆钮 40×40;触控目标间距 ≥ 8px。
- 固定顶栏高 56px,章节锚点滚动需留出顶部空间(`scroll-mt`)。

## 8. 无障碍与性能基线

- 正文对比度 ≥ 4.5:1;大号占位数字(装饰性)不承载唯一信息;对比度用脚本实测(见验收记录:38/38 达标)。唯一例外:浅色主题顶栏滚动进度条 `bg-gold-fill`(1.57 / 2.02 / 3.46)为纯装饰性进度提示,已文档化豁免;不要把它用作激活圆点或文字底色。
- 弹层(Lightbox / YesOverlay):`role="dialog" aria-modal="true"`,Esc 关闭,焦点移入、Tab 循环不逃出、关闭后还原到触发元素(`useDialogFocus`);背景滚动锁定为可选增强(未做)。
- 动效状态不靠颜色单独表达:占位 = 虚线 + 文字标签;当前章节 = 圆点加长 + 颜色 + `aria-current="location"`。
- 图片:next/image,声明 width/height 或固定 aspect 容器,非首屏 lazy;首屏 Hero 背景不加 `<img>` 负担;Hero 的 MemoryLayer 仅在配置素材后渲染。
- 移动端性能:关闭大面玻璃模糊与混合模式;视差仅桌面;SparkleField 无 blur。
- `html { position: relative }`:消除 framer `useScroll({ target })` 的 dev 警告(不影响滚动)。

## 9. 变更记录(v1 → v2)

1. 新增 `<DraftTag>` 与数据层 `placeholder` 约定(占位可见化)。
2. 眉题语义化:章节序列 `其一…其五 / 终章`(去掉无语义的泛标签)。
3. 新增「行遮罩上浮」「照片擦除」「年份长卷」「照片冲印」版式;`.card` 降级为按需使用。
4. 动效语法按章拆分(§6);去掉装饰性脉冲点与被遮挡水印。
5. 对比度修正:Noir 场景次级文字最低用 `noir-muted`;按钮文案去 emoji。
6. 触控/焦点:圆点导航与桌面锚点点击区放大到 ≥ 24px 高;弹层 Esc + 焦点管理。
7. `html { position: relative }` 修复 framer dev 警告。
8. 圆点对比度修正:激活圆点 `bg-gold-fill` → `bg-gold-ink`,未激活 `/40` → `/75`(均 ≥ 3:1);`--gradient-gold-fill` 不再用于激活圆点。顶栏滚动进度条保留渐变,作为文档化的装饰性例外。
9. 新增 `usePrefersReducedMotion()` 并全局替换 framer `useReducedMotion`(修复 reduced 模式水合不一致);reduced 兜底 CSS 以 `data-reveal` 为约定。
10. 灯箱画框固定 4:5(`object-contain` + `fill`),占位与真实照片同尺寸;新增 `MusicToggle`(顶栏 40×40,可配置隐藏)组件规范。
11. 触控目标定稿:圆点 `h-6 w-6`,锚点 28px 高,顶栏圆钮 40×40。
