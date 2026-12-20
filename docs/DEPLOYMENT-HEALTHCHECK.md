# 项目部署体检报告

- 检查时间：2026-12-20
- 检查范围：`D:\WEDDING` 全仓库（求婚主站 `/` + 婚礼邀请函 `/invite`）
- 结论速览：**项目是 100% 预渲染的纯静态站点，无数据库、无后端、无留言功能。** 已按静态导出方式完成部署适配并通过本地验收，可直接部署到任意静态托管平台；推荐 EdgeOne Pages 国内站。
- **更新（2026-12-20 当天晚些时候）**：已按推荐方案实际部署上线——EdgeOne Makers（国内站）项目 `wedding`，加速区域「中国大陆可用区」，默认项目域名 `https://wedding-sd6nrves.zh-cn.edgeone.cool`，未备案过渡期凭 3 小时预览链接访问；部署方式为项目内 `npm run deploy`（GitHub Actions 海外 runner 访问国内站 API 稳定 522，不可用）。详见 `docs/DEPLOY-GUIDE-EDGEONE.md` 与文末「实际落地记录」。

---

## A. 技术架构

| 项 | 现状 |
| --- | --- |
| 框架 | Next.js 16.5.3（App Router，Turbopack） |
| 运行时 | React 19.3 + TypeScript（strict） |
| 样式 | Tailwind CSS 3.4 + tailwindcss-animate |
| 动效 | framer-motion 11（含 `useReducedMotion` 降级支持） |
| 主题 | next-themes（深/浅色主题，Cookie 持久化） |
| 渲染模式 | **纯静态（`output: "export"`）**：全部 7 条路由在构建期预渲染，构建时已验证 100% 静态 |
| 构建产物 | `out/`（约 9.9MB：页面 + 本地化字体 6.2MB + OG 分享卡 2 张） |
| 字体 | 已本地化：页面用 woff2 子集（`public/fonts/`，109 个文件），OG 图用完整 woff（`src/fonts/`）→ **构建不依赖 Google Fonts，国内网络可正常构建** |
| 分享卡 | `out/og.png`（主页，PNG 143KB）+ `out/invite-og.jpg`（邀请函，JPEG 85KB），由 `scripts/postbuild-og.mjs` 在构建后自动从 OG 路由产物转换生成 |
| 本地环境 | Windows 11 + Node.js 26 + Git Bash |

## B. 数据库

**无。** 项目没有数据库依赖：无留言板、无表单收集、无用户系统、无任何数据读写。最初部署方案中「数据库处理」这一环节**无需执行**，也不存在任何数据迁移。

## C. 后端

**无。** 无 API 路由、无中间件、无 Serverless 函数。唯一运行时需求是一个静态文件服务器（任何静态托管平台均可满足）。

## D. 功能清单（部署范围）

| 页面 | 内容 | 状态 |
| --- | --- | --- |
| `/` 求婚主站 | 导航、Hero、相识故事、时间线、相册、数据墙、信、求婚区、深/浅主题 | 通过验收（20/20 交互、桌面/移动截图、reduced-motion 全通过、console 无报错） |
| `/invite` 婚礼邀请函 | 封面、引言、流程、故事（7 段真实回忆）、相册、数据、引用、RSVP | 通过验收（15/15×2 交互、移动/桌面截图、console 无报错）；文案已完成故事化改版（马宇航 & 黄茹茹） |
| OG 分享卡 ×2 | 微信/微博分享卡片图（带人名与日期） | 已生成并验证 |
| 音乐播放器 | 未配置（`music.src=""`，播放器自动隐藏） | 非部署阻塞项 |
| 主站文案 | 仍为开发期占位文案 | 非部署阻塞项（与部署无关） |

## E. 部署兼容性

已完成并验证的适配（本次部署前改动）：

1. `next.config.js` → `output: "export"` + `trailingSlash: true` + `images.unoptimized: true`（静态托管无需图片优化服务）。
2. 字体本地化：Google Fonts 的 next/font 改为本地 `@font-face`（`app/fonts.css` + `public/fonts/`），OG 字体改为本地读取（`src/fonts/NotoSerifSC-600.woff`）——中国大陆构建环境无 Google 访问时不再失败。
3. OG 路由声明 `export const dynamic = "force-static"`，兼容静态导出。
4. 分享卡带扩展名输出（`postbuild` 脚本）：静态托管按扩展名定 MIME，微信抓取要求明确图片格式。
5. 页面级 `openGraph.images` 显式指向 `/og.png`、`/invite-og.jpg`（已验证构建产物 meta 正确）。
6. `postbuild` 守卫：检测到 og:image 回退为 localhost 地址时打印醒目警告。
7. 私人素材隔离：`materials/`（照片/聊天记录）在 `.gitignore` 中，不进仓库、不上线；`docs/photos-README.txt`、`docs/audio-README.txt` 已移出 `public/`。
8. 提交前检查已执行：无 `.env*` 文件、无密钥、无数据库凭据进入仓库。

微信兼容性：

| 检查项 | 状态 |
| --- | --- |
| viewport / 移动端布局 | 已验证（390px 截图 + 移动交互测试通过） |
| 字体格式 | woff2（微信内核支持） |
| 分享卡格式 | og.png（PNG）/ invite-og.jpg（JPEG q82），带扩展名 |
| 分享卡 URL | **要求线上构建时设置 `NEXT_PUBLIC_SITE_URL`**（见 F2） |
| 动效兼容 | 已在 Chrome 移动模拟器验证；微信内置浏览器为 Chromium（安卓）/ WKWebView（iOS）内核，正式上线后建议在微信内真机分享测试一次 |

## F. 需修改问题

### F1. 已完成（本次会话）

见 E 节 1–8 项，全部落地并重新构建验证（构建成功、静态服务器回归通过）。

### F2. 部署时必须处理（用户侧，1 项）

**设置构建环境变量 `NEXT_PUBLIC_SITE_URL`。** 未设置时构建产物的 og:image 为 `http://localhost:3000/...`，微信抓取分享卡会失败。部署平台上需将该变量设为站点最终访问地址（备案前可先用 Pages 项目域名，备案后改为自定义域名并重新构建）。`postbuild` 守卫会在构建日志中提醒此问题。

### F3. 非部署阻塞项（不在本次范围）

主站占位文案、音乐、照片补充等为内容项，与部署无关，按原计划推进。

## G. 推荐部署方案

### 首选：EdgeOne Pages 国内站（腾讯云）

依据（本会话已核实官方文档，链接见文末）：

- 支持导入 GitHub 仓库 + 主干推送自动部署；
- Next.js 框架零配置支持（含静态站点）；
- 自定义域名 + 免费 HTTPS 证书；
- 免费套餐（国内站具体额度以控制台套餐页为准；国际站免费版为无限请求/带宽已核实）；
- 腾讯云基础设施，大陆节点加速，微信生态友好。

**关键政策（官方文档原文核实，2026-12-20）：**

| 项目加速区域 | 大陆网络访问 | 自定义域名备案要求 |
| --- | --- | --- |
| 中国大陆可用区 | 大陆节点加速，可访问 | **需完成工信部备案** |
| 全球可用区 | 全球节点（含大陆），可访问 | **需完成工信部备案** |
| 全球可用区（不含中国大陆） | 大陆网络环境访问返回 401 | 不要求备案 |

无备案时的过渡方案（官方文档原文）：加速区域为中国大陆可用区时，平台默认项目域名/部署域名**只能通过系统生成的预览链接访问，有效期 3 小时**，超时返回 401，需在控制台点「预览」按钮刷新。

> 结论：**大陆亲友长期稳定访问 = 必须备案 + 自定义域名**，这一要求与选哪个平台无关（大陆服务器/节点上的网站域名均适用工信部备案政策）。备案审核本身免费（周期约 1–2 周，需身份证件，以管局实际审核为准），但见下方「备案前置条件」。

**备案前置条件（腾讯云「备案云服务」文档核实，2026-12-20）**：通过腾讯云备案，需要账号下有以下可备案云资源之一（任选其一）：

| 可备案资源 | 费用性质 |
| --- | --- |
| 云服务器 CVM | 包年包月、购买 ≥3 个月且备案期间剩余有效期 ≥1 个月 → **需付费** |
| 轻量应用服务器 Lighthouse | 同上 → **需付费**（常有新用户活动，以控制台定价为准） |
| Serverless（云函数） | 官方原文「备案本身不收取任何费用，但通过 Serverless 方式备案需购买云函数 5000 万次调用次数包与 40 万 GBs 资源用量包」→ **需付费** |
| 云开发 TCB | 剩余有效期须 >6 个月且开启固定公网 IP → **需付费** |
| 负载均衡实例 | 需绑定符合备案条件的 CVM → 间接付费 |
| 备案授权码 | 由「满足条件的云服务器/轻量服务器 + **企业实名认证**账号」生成（个人账号不能生成；一个授权码只能备案一个网站；被授权方可以是个人账号）→ 若有亲友的公司账号可生成，则**无需额外付费** |

注意：腾讯云公开文档的可备案资源列表里**没有出现 EdgeOne Pages 免费版**，Pages 文档的「备案流程」链接指向腾讯云通用备案流程——即只用 Pages 免费版很可能还需要购买一个满足条件的资源（如轻量服务器）才能发起备案，**以登录腾讯云 ICP 备案控制台实际发起时的提示或腾讯云备案客服答复为准**。

### 备选：腾讯云 Lighthouse（轻量服务器）

- 自行维护服务器（Caddy/Nginx + `out/` 静态目录），可控性高；
- 但需自行处理：系统安全、续费（约 ¥50–100/月起）、备案同样必须；
- 仅在 Pages 无法满足需求时考虑，本项目不需要。

### 不推荐

- 境外托管（Vercel 等）：大陆访问速度与稳定性无保障，微信分享体验差；
- 需要服务器运行时的方案：本项目无运行时需求。

## H. 费用预估

| 项 | 费用 |
| --- | --- |
| EdgeOne Pages 托管 | 免费套餐（国际站免费版=无限请求/带宽，无 SLA；国内站额度以控制台套餐页为准，报告出具时公开文档未列出国内套餐价格，**待控制台确认**） |
| 域名 | 已有则 0；新注册约 ¥55–80/年（.com/.cn 等） |
| 备案审核 | **0 元**（工信部与腾讯云均不收备案服务费） |
| 备案前置资源 | **可能需付费**：腾讯云备案要求账号下有可备案云资源（CVM / Lighthouse 包年包月 ≥3 个月，或 Serverless 资源包等），见 G 节；若能用亲友企业账号生成的「备案授权码」则 0 元。EdgeOne Pages 免费版能否直接作为备案资源**待 ICP 备案控制台确认** |
| SSL 证书 | 免费（Pages 免费证书） |
| **合计** | **0 元（已有域名 + 可借用备案授权码）/ 域名年费 + 一台满足备案条件的轻量服务器（无域名、需自购备案资源时，具体金额以腾讯云控制台定价为准）** |

## 文档依据（本报告核实来源）

- EdgeOne Pages 国内文档站：<https://edgeone.cloud.tencent.com/pages/document/162936635171454976>
- 快速开始（导入 Git 仓库/直接上传/构建部署）：<https://cloud.tencent.com/document/product/1552/119338>
- 域名管理（项目域名/部署域名/预览链接规则 + 加速区域备案表）：<https://edgeone.cloud.tencent.com/pages/document/175191784523485184>
- 自定义域名（备案要求 + 添加步骤）：<https://edgeone.cloud.tencent.com/pages/document/175191809682923520>
- HTTPS 配置（免费证书）：<https://edgeone.cloud.tencent.com/pages/document/175191823050264576>
- 备案云服务（可备案资源清单）：<https://cloud.tencent.com/document/product/243/18908>
- 备案授权码操作指引：<https://cloud.tencent.com/document/product/243/49306>
- 备案流程（Pages 加速区域文档指向的通用备案流程）：<https://cloud.tencent.com/document/product/243/18909>
- EdgeOne Pages 国际站（免费套餐额度核实）：<https://pages.edgeone.ai/>

> 注：腾讯云部分页面有反爬限制，以上内容通过无头浏览器抓取官方文档原文核实；控制台内实际菜单与套餐价格以登录后页面为准。

---

## 实际落地记录（2026-12-20）

| 项 | 结果 |
| --- | --- |
| 代码托管 | GitHub 私有仓库 `myh960427-code/wedding`（master），提交作者已改为 GitHub 隐私邮箱 |
| 托管项目 | EdgeOne Makers `wedding`（Project ID `makers-3rgiy6hleaux`，Zone `zone-3ytynx93t7s2`），直接上传类型，加速区域「中国大陆可用区」 |
| 默认项目域名 | `https://wedding-sd6nrves.zh-cn.edgeone.cool`（未备案：直接访问 `/` 与 `/og.png` 均 401） |
| 预览链接 | `?eo_token=…&eo_time=…` → Set-Cookie（Max-Age=10800，3 小时）→ 302 到首页；有效期内 `/`、`/invite/`、`/og.png`、`/invite-og.jpg` 均 200 且内容正确 |
| 构建环境变量 | `NEXT_PUBLIC_SITE_URL=https://wedding-sd6nrves.zh-cn.edgeone.cool`（存于本地 `.env.deploy`，不入库）→ og:image 已为线上绝对地址 |
| 部署方式 | 本机 `npm run deploy`（`scripts/deploy.mjs`）：`.env.deploy` → `npm run build` → `edgeone makers deploy ./out -n wedding -a chinese-mainland -e production`；`-- --skip-build` 可跳过构建 |
| GitHub Actions | 已实测不可用：海外 runner 构建成功，但访问 `pages-api.cloud.tencent.com` 稳定 522（重跑 2 次一致），同一 Token 本机调用正常；`.github/workflows/deploy.yml` 已移除 |
| 仍待用户 | 工信部备案 + 自定义域名 + 免费证书；完成后把 `.env.deploy` 的 `NEXT_PUBLIC_SITE_URL` 改为自定义域名并 `npm run deploy` |
