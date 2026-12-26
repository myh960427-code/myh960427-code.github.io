# 项目进度

> 每个关键节点完成后更新本文档,并同步更新 Claude 项目记忆。

## 里程碑

### 2026-12-20(晚) · 部署经验固化为 skill(`wedding-deploy`)

**① 改动(用户:「这两个都保留吧,总结下生成skill吧」)**

- ✅ 用户确认:**GitHub Pages(主线)+ Netlify(备用)两条通道都保留在线**,EdgeOne 继续留作备案后长期方案
- ✅ 新增项目 skill `.claude/skills/wedding-deploy/SKILL.md`(本地 `.claude/` 已 gitignore,不入库;与 `wedding-content-pipeline` 同级):三通道现状与保留关系、日常部署/验证命令、`NEXT_PUBLIC_SITE_URL` 规则、踩坑 31–48 精华、安全红线与隐私边界
- ✅ 文档无需改动(三份部署指南顶部已写明三通道关系)

**② 验证(2026-12-20 复测)**

- ✅ GitHub Pages:首页 200(74.7KB,0.71s)、`/invite/` 200(61.8KB,1.01s)、`invite-og.jpg` 200 image/jpeg(85190B)
- ✅ Netlify:首页 200、`/invite/` 200、`og.png` 200 image/png(143080B)、`invite-og.jpg` 200 image/jpeg(85190B)
- ⚠️ GitHub Pages `/og.png` 首次复测遇 **1 次瞬时 503**(返回 HTML ~54KB);随后连续 5 次重试均 200 image/png 143080B → 平台瞬时抖动,非站点问题

**③ 踩坑(编号接 47,勿回退)**

- 48. **GitHub Pages 偶发瞬时 503**:静态资源(如 `og.png`)偶发一次 503 且返回 HTML;重试 2–3 次即 200,不要据此判定部署损坏或重新推送

### 2026-12-20(晚) · GitHub Pages 主线切换(无徽章 · 推 master 自动部署)

**① 改动(用户选「GitHub Pages + 仓库转公开」)**

- ✅ 公开前历史检查:无 `.env*`/Token/密钥/手机号/证件号/聊天记录;`materials/` 从未入库;两个 `启动-ClaudeCode-*.bat` 仅本机路径不含密钥;作者为 GitHub 隐私邮箱;`docs/DEPLOY-GUIDE-NETLIFY.md` 中个人邮箱已脱敏
- ✅ 仓库改名并转公开:`myh960427-code/wedding` → **`myh960427-code/myh960427-code.github.io`**(用户站点规范:仓库名=`<用户名>.github.io` → 站点挂根路径,所有根绝对路径资源无需改代码)
- ✅ 新增 `.github/workflows/pages.yml`:push master → npm ci → `npm run build`(`NEXT_PUBLIC_SITE_URL=https://myh960427-code.github.io`)→ `actions/configure-pages` + `upload-pages-artifact` + `deploy-pages`
- ✅ API 启用 Pages(`build_type: workflow`),手动 dispatch 触发首次部署成功(workflow run `50605643049`,约 1 分钟)
- ✅ 删除仓库 Actions secret `EDGEONE_API_TOKEN`(已无 workflow 使用)

**② 验证(2026-12-20,直连实测)**

- ✅ 首页 200(0.95s)「见字如面」,og:image = `https://myh960427-code.github.io/og.png`
- ✅ `/invite/` 200(0.73s)「黄茹茹 & 马宇航 · 婚礼邀请函」,og:image = `https://myh960427-code.github.io/invite-og.jpg`
- ✅ `og.png` 200 image/png 143KB;`invite-og.jpg` 200 image/jpeg 85KB;`/_next/static/chunks/*.js` 200
- ✅ 无任何平台徽章/注入脚本(HTML 无 netlify 字样)
- ✅ 微信 UA 模拟(390×844 + MicroMessenger UA):`/invite/` 正常渲染,标题/正文正确
- ✅ 大陆直连测速:GitHub Pages 建连 ~0.09–0.20s、TTFB 0.26–1.09s,快于 Cloudflare Pages(0.62–0.82s)与 Netlify(0.32–1.09s);且无徽章
- ✅ 直连复核方式:测试前后查出口 IP 为上海移动 `183.195.100.125`、系统代理关闭、无 TUN 网卡(避免 VPN 干扰测试结论)

**③ 踩坑(编号接 43,勿回退)**

- 44. **GitHub 用户站点必须命名为 `<用户名>.github.io` 才挂根路径**;普通仓库 Pages 挂在 `/<repo>/` 子路径,根绝对路径的资源会 404(不想改名就得给 Next 配 basePath)
- 45. **部署到 GitHub Pages 必须用 Actions 产物部署(`deploy-pages`)**;不要用分支直发——Jekyll 会忽略 `_next` 下划线目录(除非加 `.nojekyll`)
- 46. **Netlify 免费档强制注入「Powered by Netlify」徽章**(`/.netlify/scripts/hud?variant=public`,`data-account-tier="free"`):脚本注释明示免费档不显示隐藏按钮、不认本地关闭记录,API 改 `built_with_badge_enabled` 无效 → 换 GitHub Pages 解决
- 47. **测速/验证网络前先确认 VPN 状态**:FlClash 进程在 ≠ 流量被代理;看出口 IP(如 `curl https://myip.ipip.net`)+ 系统代理注册表 + 网卡/路由三处确认

**④ 交付**

- 微信可分享链接(永久、无徽章):**`https://myh960427-code.github.io/`**(主站)与 **`https://myh960427-code.github.io/invite/`**(邀请函)
- 手册 `docs/DEPLOY-GUIDE-GITHUB-PAGES.md`;Netlify / EdgeOne 指南顶部同步标注三通道关系

### 2026-12-20(晚) · Netlify 免费托管上线(微信可访问的永久链接)

**① 改动(用户选 Netlify 免费方案)**

- ✅ 新增 `netlify.toml`(构建命令 `npm run build`、发布目录 `out`;`NEXT_PUBLIC_SITE_URL` 不写死,本地构建注入)
- ✅ 新增 `scripts/deploy-netlify.mjs` + `npm run deploy:netlify`(支持 `-- --skip-build`;站点域名写在脚本顶部 `SITE_URL`)
- ✅ Netlify CLI 登录(浏览器授权)→ `sites:create --name myh960427-wedding` → Project ID `8a148819-2377-4ad2-8fa6-2aa98de50e0d`
- ✅ `.gitignore` 增 `.netlify/`(CLI 自动写入;登录 Token 存 `%APPDATA%\netlify\Config\config.json`,永不进仓库)

**② 验证(2026-12-20,curl + 微信 UA 模拟实测)**

- ✅ 部署成功:Production URL **`https://myh960427-wedding.netlify.app`**(永久链接,无过期)
- ✅ 公开访问(用户在 UI 关闭 SSO 锁定后):首页 200「见字如面」、`/invite/` 200「黄茹茹 & 马宇航 · 婚礼邀请函」、`og.png` 200 image/png(143KB)、`invite-og.jpg` 200 image/jpeg(85KB)
- ✅ 微信 UA 模拟(390×844 + MicroMessenger UA):`/invite/` 正常渲染,标题/正文正确
- ✅ 本机实测 Netlify 大陆连通性:大多数 0.3 秒内完成,偶发一次 TLS 握手 8.7 秒(境外托管固有波动)

**③ 踩坑(编号接 40,勿回退)**

- 41. **新注册 Netlify 账号站点默认 401「Login Redirect」**:站点与账号 `sso_login: true`(新账号风控),公开 API(`updateSite` 传 `sso_login:false`)改不掉 → UI 路径:Project configuration → General → Visitor access → Project visibility → Edit visibility → Public(团队默认锁定时先点 Customize this project's visibility)。改后 `sso_login` 变 false 立即生效
- 42. **官方 npm 源下载 netlify-cli 极慢**(300 秒超时)→ 用户开 FlClash VPN 后秒级完成;以后网络操作卡住先告诉用户开 VPN,不要自行换镜像
- 43. VS Code「Netlify for VS Code」扩展只能看部署状态、不能部署;部署须用官方 CLI(`netlify-cli`)

**④ 交付**

- 微信可分享链接:`https://myh960427-wedding.netlify.app`(主站)与 `…/invite/`(邀请函)
- 新手册 `docs/DEPLOY-GUIDE-NETLIFY.md`;`docs/DEPLOY-GUIDE-EDGEONE.md` 顶部注明双通道关系(Netlify=当前分享主线,EdgeOne=备案后长期方案)

### 2026-12-20 · 部署上线:EdgeOne Makers 项目 wedding + 本地一键部署 `npm run deploy`

**① 改动(用户:「你操控我的电脑直接做吧」)**

- ✅ GitHub 私有仓库 `myh960427-code/wedding` 已建仓并推送(作者邮箱 `283086638+myh960427-code@users.noreply.github.com`,分支 master)
- ✅ EdgeOne Makers 控制台创建 API Token(描述「wedding 婚礼网站 GitHub Actions 自动部署」,有效期至 2027-12-20);完整值只在创建时展示一次 → 存本地 `.env.deploy`(已 gitignore,绝不入库)
- ✅ 首次尝试 `.github/workflows/deploy.yml`(push → npm ci → build → `edgeone makers deploy`)→ **GitHub 海外 runner 访问国内接口 `pages-api.cloud.tencent.com` 稳定 522**(重跑 2 次一致;token/构建均正常,同一 token 本机 200)→ 删除 workflow,改走本地部署
- ✅ 新增 `scripts/deploy.mjs` + `npm run deploy`(可加 `-- --skip-build`):读项目根 `.env.deploy`(`NEXT_PUBLIC_SITE_URL` + `EDGEONE_API_TOKEN`)→ 带站点地址构建 → `npx edgeone makers deploy ./out -n wedding -a chinese-mainland -e production --json`;Token 经环境变量 `EDGEONE_PAGES_API_TOKEN` 传给 CLI(不出现在命令行参数),`EDGEONE_PAGES_API_REGION=china` 跳过区域探测
- ✅ `app/layout.tsx`:`process.env.NEXT_PUBLIC_SITE_URL ?? ...` 改为 `|| ...`(CI 中空字符串也回退 localhost,不让 `new URL("")` 抛错)
- ✅ `.gitignore` 增 `.edgeone/`(CLI 写入的本地项目绑定信息 `{Name,ProjectId,ZoneId}`)
- ✅ EdgeOne Makers 项目已创建:**`wedding`** · Project ID `makers-3rgiy6hleaux` · Zone `zone-3ytynx93t7s2` · 加速区域「中国大陆可用区」 · 直接上传类型;默认项目域名 **`https://wedding-sd6nrves.zh-cn.edgeone.cool`**;已连续 3 次生产部署(最新 `dp19q3ahwm0n`)
- ✅ 线上构建已注入 `NEXT_PUBLIC_SITE_URL=https://wedding-sd6nrves.zh-cn.edgeone.cool` → og:image 为 `https://wedding-sd6nrves.zh-cn.edgeone.cool/og.png` 与 `/invite-og.jpg`

**② 验证(2026-12-20,curl 实测)**

- ✅ 预览链接机制:带 `?eo_token=…&eo_time=…` 的 URL → `Set-Cookie: eo_token/eo_time; Max-Age=10800`(3 小时)+ 302 到 `/` → 之后凭 Cookie 访问
- ✅ 带 Cookie:`/` 200(74.9KB,`<title>见字如面</title>`)、`/invite/` 与 `/invite` 200(61.9KB,`<title>黄茹茹 &amp; 马宇航 · 婚礼邀请函</title>`)、`/og.png` 200 image/png(143KB)、`/invite-og.jpg` 200 image/jpeg(85KB)、`/icon.svg` 200
- ✅ 无 Cookie 访问 `/` 与 `/og.png` → **401**(未备案默认域名预期行为,见体检报告 G 节)
- ✅ `npm run deploy` 与 `npm run deploy -- --skip-build` 均实测成功;`NEXT_PUBLIC_SITE_URL=""` 空串构建回退 localhost 不报错

**③ 踩坑(勿回退)**

- 36. **GitHub Actions 海外 runner 连不上国内站 API**:`pages-api.cloud.tencent.com` 返回 522(Cloudflare 源站超时),CLI 随后误报 `Invalid EDGEONE_PAGES_API_TOKEN`;同一 Token 在本机(大陆网络)调 `DescribePagesProjects` HTTP 200。→ 国内站部署必须从大陆网络执行(本机 `npm run deploy`);不要在 CI 里折腾
- 37. EdgeOne CLI 读的环境变量名是 **`EDGEONE_PAGES_API_TOKEN`**(不是 EDGEONE_API_TOKEN);`EDGEONE_PAGES_API_REGION=china|global` 可跳过区域探测;国内 API 基址 `https://pages-api.cloud.tencent.com/v1`,国际站 `https://pages-api.edgeone.ai/v1`
- 38. bash `VAR=x cmd "$VAR"` 中 `$VAR` 在赋值前展开为空串 → 要用 `export` 或 `"$(cat file)"`
- 39. Makers API Token 完整值只在创建成功时可见,列表页打码;列表的复制图标需**真实鼠标事件(Input.dispatchMouseEvent)+ `Emulation.setFocusEmulationEnabled`** 才能写入剪贴板(否则因页面未聚焦静默失败)
- 40. CLI 部署会在项目目录生成 `.edgeone/project.json`(Name/ProjectId/ZoneId),已 gitignore;预览 URL 的 `eo_time` 是签发时间戳,Cookie 有效期 3 小时(10800s)

**④ 交付**

- ✅ 站点已上线(预览链接有效期内可直接微信分享):`https://wedding-sd6nrves.zh-cn.edgeone.cool?eo_token=…`(每次 `npm run deploy` 或控制台「预览」刷新)
- ✅ `docs/DEPLOY-GUIDE-EDGEONE.md` 更新为「已上线版」部署指南 + 日常操作手册;`docs/DEPLOYMENT-HEALTHCHECK.md` 补实际落地记录
- ⏳ 仍待用户:备案 + 自定义域名(见指南第四节),之后把 `.env.deploy` 的 `NEXT_PUBLIC_SITE_URL` 改为自定义域名并 `npm run deploy`

### 2026-12-20 · 部署适配:静态导出 + EdgeOne Pages 路线调研 + 交付文档

**① 改动(用户部署任务,十阶段推进)**

- ✅ `next.config.js` → `output: "export"` + `trailingSlash: true` + `images.unoptimized: true`
- ✅ 字体本地化:`app/fonts.css`(111 条 @font-face,逐字提取自 next/font 产物)+ `public/fonts/`(109 个 woff2,6.2MB);OG 用 `src/fonts/NotoSerifSC-600.woff`(8.4MB,完整字重);`app/layout.tsx` 移除 next/font/google → 构建不依赖 Google Fonts,国内构建环境可用
- ✅ 两个 OG 路由加 `export const dynamic = "force-static"`;新增 `scripts/postbuild-og.mjs`(package.json postbuild):`out/opengraph-image` → `out/og.png`(PNG)、`out/invite/opengraph-image` → `out/invite-og.jpg`(sharp JPEG q82,85KB),并守卫 og:image 为 localhost 时打印警告
- ✅ 页面级 metadata 显式 `openGraph.images` 指向带扩展名图(app/page.tsx + app/invite/page.tsx;layout 级会被 file-convention OG 路由覆盖)
- ✅ `.gitignore` 增补 `out/`、`.env*`、`*.log`、`.claude/`;`docs/photos-README.txt`、`docs/audio-README.txt` 移出 `public/` 避免上线
- ✅ `git init` + 2 次提交(`a988466` 初始、`9dcc0ef` postbuild 守卫);占位提交身份 `马宇航 <mayuhang@local>`(用户选择推送 GitHub 前再改)

**② 验证**

- ✅ `npm run build` 0(7/7 静态页)+ postbuild 三件套正常;`.preview/static-server.mjs`(模拟静态托管)回归:邀请函 15/15×2、主站 20/20、reduced-motion 验收与基线一致、截图/console 全过
- ✅ 构建产物 og meta 检查:未设 `NEXT_PUBLIC_SITE_URL` 时 og:image 硬编码 `http://localhost:3000/...`(微信抓取必失败)→ 守卫警告验证通过,已写入部署指南

**③ 调研结论(官方文档原文核实,2026-12-20)**

- ✅ CN Pages 文档站 `edgeone.cloud.tencent.com/pages/document/162936635171454976`;快速开始 `cloud.tencent.com/document/product/1552/119338`(导入 Git 仓库/直接上传/构建部署/主干推送自动部署);Next.js 框架指南在目录树中
- ✅ 加速区域备案表(文档 175191784523485184):大陆可用区/全球可用区 → 自定义域名**需工信部备案**;不含大陆 → 免备案但**大陆访问 401**
- ✅ 无备案过渡:大陆可用区下默认项目域名/部署域名仅能通过**预览链接访问,有效期 3 小时**(控制台「预览」按钮刷新)
- ✅ 自定义域名步骤(175191809682923520)+ 免费证书(175191823050264576)
- ⚠️ CN 免费套餐额度未在公开文档核实(标注待控制台套餐页确认);国际站免费版=无限请求/带宽(已核实)
- ✅ 结论:**大陆微信长期稳定访问 = 备案 + 自定义域名,与平台无关**;备案审核本身免费(周期约 1–2 周),但腾讯云「备案云服务」文档要求账号下有可备案云资源之一:CVM/Lighthouse(包年包月≥3个月,付费)、Serverless 云函数资源包(付费)、云开发 TCB(付费)、负载均衡、或企业账号生成的「备案授权码」(个人账号不能生成;一个授权码只能备案一个网站,被授权方可为个人);**EdgeOne Pages 免费版未出现在公开的可备案资源清单中** → 以 ICP 备案控制台实际提示/客服为准(文档 243/18908、243/49306、243/18909);已据此更正体检报告 G/H 节与部署指南

**④ 交付**

- ✅ `docs/DEPLOYMENT-HEALTHCHECK.md`(A 技术架构 / B 数据库=无 / C 后端=无 / D 功能 / E 部署兼容性 / F 需修改问题 / G 推荐方案 / H 费用)
- ✅ `docs/DEPLOY-GUIDE-EDGEONE.md`(GitHub 私有仓库 → Pages 部署 → 验证 → 备案 → 日常操作手册)

**⑤ 踩坑(勿回退)**

- 31. 腾讯云 `cloud.tencent.com` 对 curl 返回 TEO JS 反爬(EO-Bot-Js-Token),headless Chrome + CDP 抓取可绕过;`/document/search` 是 404,要从 `/document/product/1552` 文档树找入口;Google/Bing 搜索也被反爬/验证码拦截
- 32. undici WebSocket 必须等 `open` 事件再 send,否则 `InvalidStateError: Sent before connected`(.preview/scrape.mjs 第一版)
- 33. 未设 `NEXT_PUBLIC_SITE_URL` 时 metadataBase 兜底 localhost:3000 → 构建产物 og:image 硬编码 `http://localhost:3000/...` → 微信分享卡必失败,postbuild 守卫提醒部署平台配置
- 34. `git check-ignore screenshots` 不带尾斜杠不命中(规则 `screenshots/` 只匹配目录)
- 35. `git add -A` 会把 `.claude/skills` 个人工具目录收进仓库 → 加入 .gitignore

### 2026-12-20 · 婚礼邀请函改版:新郎姓名「马宇航」+ 文案故事化

**① 改动(用户:「我叫马宇航，文案感觉太生硬了，要有故事感一点」)**

- ✅ 新郎姓名:`invite.groom = "马宇航"` → `groomPending = false`,封面/邀请辞落款/结尾落款「待补」标签消失;metadata title、`og:title`、OG 分享卡同步「黄茹茹 & 马宇航」;`ogCopy.chars` 改由 `bride + groomName` 派生
- ✅ 文案由「标语式」改写为「故事式」:叙述者 = 新郎「我」,主线「从一顿饭,到一辈子」,前后呼应「等你」线索(我们等你一起吃 → 终点等你 → 换我们等你)
  - 封面新增引子 `invitation.coverLine`:「从一顿饭开始的故事，今天想讲给你听。」
  - 邀请辞 `invitation.lead` 固定 3 行 → 4 段:大年初六开车去她家吃饭 +「我们等你一起吃。」/「那顿饭，我记了很久。」/「我们婚期5月3号吧。」/「从一顿饭，到一辈子。」(末段古铜色);`formal[3]` → 「见证我们从一顿饭开始的以后」
  - 这一路新增 `storySection { label, title: "这一路，都是些好日子", intro }`;7 节点全部扩写为带场景 + 原话的小故事(跨年/赛道/订婚·兰考/北京·异地/婚纱照/婚礼)
  - 炭黑引言新增 `quote.context`「那天先送她回兰考，我再掉头回洛阳。这句话，我一直记得。」;引言改为用 `quote.text.split("，")` 在逗号处固定断行
  - 相册新增 `gallerySection { label, title: "往后的日子，先拍给你看", tag }`(同时消除与 gallery-01 配文「把「以后」试穿了一下」重复)
  - 结尾 `rsvp.title` → 「这一次，换我们等你。」;天数句「从 … 到 …」→「从 … 走到 …，是我们一起走过的第 1,675 天」
  - `ogCopy.description` 改故事版:「从「我们等你一起吃」，到「我们婚期5月3号吧」。2027 年 5 月 3 日（星期一），黄茹茹与马宇航举行婚礼，诚邀您拨冗莅临。」
- ✅ `app/invite/page.tsx` 跟随改为数据驱动(`lead.map`、`storySection`/`quote.context`/`gallerySection`),不再硬编码各区标题

**② 验证**

- ✅ `npm run lint` 0;`npm run build` 0(7/7 静态页);生产 `/invite` 200(「新郎姓名」0 处、「待补」0 处、待定仅 TIME/VENUE 2 项)、`/invite/opengraph-image` 200 `image/png` 1.03MB,目检显示「黄茹茹 & 马宇航」
- ✅ 交互 `.preview/invite-interact.mjs` dev 15/15×2、生产 15/15×2(生产 `console issues: none`)
- ✅ 截图目检:手机 390×844 6 段(`story-*`/`story2-*`)、桌面 1440×900 10 段(`story2-*`),`overflowX: false`、`hiddenZero: 0`;封面引子/4 段邀请辞/时间线/引言（桌面+手机）/相册标题/RSVP 新标题均正常
- ✅ 文案仍守红线:带「」均为记忆清单 v0.2 已核对原话,未用敏感段,未新增编造事实

**③ 踩坑**

- 29. `.preview/invite-shot.mjs` 的手机参数是 `--mobile`(没有 `--desktop`);输出文件名为 `${prefix}${mobile ? "m" : "d"}-NN-y….png`
- 30. 桌面宽屏下引言 `<br className="md:hidden" />` 会自然折成「…最美的 / 样子。」孤行 → 改为在逗号处无条件 `<br />`(`quote.text.split("，")` 取两段)

### 2026-12-20 · 婚礼邀请函 `/invite`(26 张精修婚纱照 + 记忆文案)

**① 素材与选片**

- ✅ 用户放入 `materials/06-婚纱照/` 26 张精修 jpg(6–22MB,仅本地);`.preview/wedding-thumbs/` 生成 900px 缩略图 + 3 张索引图 `_sheet-1/2/3.jpg` 逐张过目
- ✅ sharp 0.35.6(`.rotate()` 按 EXIF 转向 → resize → mozjpeg)输出 12 张网页用图到 `public/photos/wedding/`(共 2.08MB):`hero.jpg`(DSC02742 拱门吻手 1600×2399)、`gallery-01`(DSC02675 逆光近景)、`02`(DSC02565 灰底近景)、`03`(DSC02541 灰底全身)、`04`(DSC02769 复古车雪山 1600×2399)、`05`(DSC02658 蛋糕组)、`06`(DSC02727 抱起)、`07`(DSC02755 白色教堂)、`08`(DSC02814 黑伞车)、`09`(DSC02674 窗前牵手)、`10`(DSC02533 红底横图 1200×800,结尾彩蛋)、`11`(DSC02669 奶油帘举花);另 `og.jpg`(从 hero.jpg extract `top=760` 1600×840 → 1200×630,脸在上、下方留给文字)
- ✅ 画廊顺序:01 full「把「以后」试穿了一下」→ 02/03 half → 04 full「下一站，婚礼」→ 05/06 half → 07 full「白色的门前，白色的我们」→ 08/11 half → 09 full「光落下来的时候，你在」;红底 gallery-10 单独做结尾彩蛋「P.S. 红底的这一张，是官方预告」

**② 页面(独立路由 `/invite`,不动求婚主站;`app/invite/page.tsx` server component)**

- 7 段:① 封面(hero 满屏 + kenburns,顶部「WEDDING INVITATION / 婚礼邀请函」,底部「谨定于 二〇二七年五月三日 / 黄茹茹 & 新郎姓名[待补] / 2027.05.03 / 星期一 · MONDAY」)→ ② 邀请辞(INVITATION:「从「我们等你一起吃」，/ 到「我们婚期5月3号吧」。/ 从一顿饭，到一辈子。」+ 正式邀请辞 + 落款)→ ③ 婚礼信息(THE DAY 大字日期 + DATE/TIME/VENUE 三栏,时间/场地「敬请期待」+ 待定 + InviteCountdown 实时「距离婚礼还有 134 天 | 相识第 1,541 天」+「在一起的第 1,675 天」)→ ④ 这一路(OUR STORY 时间线 7 节点:初见/跨年/赛道/订婚·兰考/北京·异地/婚纱照/婚礼高亮)→ ⑤ 炭黑引言(「一望无际的大平原，可以看到夕阳最美的样子。」)→ ⑥ 婚纱照相册(10 张错落网格 full/half + 灯箱)→ ⑦ 结尾(SEE YOU THERE + InviteRsvp「好，我会来」→「那就 5 月 3 日见」+ 红底彩蛋图 + 落款 + footer)
- 配色取自婚纱照:奶油底 `#faf6ef` / 深米 `#f2ebde` / 墨 `#221e1a` / 古铜 `#8a6a3e` / 灰棕 `#6b6152` / 炭黑区块 `#1c1814`;字体沿用既有 `font-display`(Playfair)+ `font-display-cn`(Noto Serif SC)
- 新增:`app/invite/page.tsx`、`app/invite/opengraph-image.tsx`、`src/data/invite.ts`(唯一数据源,与 site.ts 独立)、`src/components/invite/InviteCountdown.tsx`、`InviteGallery.tsx`(灯箱复用 `useDialogFocus`,方向键/左右钮/点空白关闭/序号)、`InviteRsvp.tsx`(纯页面内互动,不收集数据);`app/globals.css` 末尾追加 `.invite-root` 变量 + `html:has(.invite-root)` 强制奶油底 + `.inv-label`;`Reveal` 新增 `mode="mount"`(首屏用,见踩坑 21);`next.config.js` 加 `devIndicators: false`
- 文案按记忆生成(用户授权),带「」均为 `materials/_生成稿_记忆清单.md` v0.2 已核对原话;婚期 2027-05-03(5/14 她「我们婚期5月3号吧」)= 星期一;敏感段未用;2027-05-03 距相识(2022-10-01)1,675 天
- **占位(待用户补,改 `src/data/invite.ts`)**:`invite.groom` 留空 → 显示「新郎姓名」+ `DraftTag 待补`(聊天记录里没有新郎姓名);婚礼时间/场地未定 → 两栏「敬请期待」+ `DraftTag 待定`;`invite.timeNote / venueNote` 为副文案
- 分享卡 `app/invite/opengraph-image.tsx`:1200×630,`og.jpg` 底图 + 底部压暗渐层 + 细奶油框 + 「WEDDING INVITATION / 黄茹茹 & 新郎姓名 / 2027.05.03 · 星期一」;Noto Serif SC 600 TTF 子集(`ogCopy.chars` + `&`)失败降级;metadata title「黄茹茹 & 新郎姓名 · 婚礼邀请函」

**③ 验证(全部实际执行)**

- ✅ `npm run lint` 0;`npm run build` 0(7/7 静态页,含 `/invite`、`/invite/opengraph-image`,无警告);`npm run start` 复验 `/invite` 200、`/invite/opengraph-image` 200 `image/png` 1.03MB、`/` 200
- ✅ 新增 `.preview/invite-shot.mjs`(CDP:手机/桌面/`--theme=dark`/`--reduced`/分段截长页/采 console):手机 390×844 6 段、桌面 1440×900 9 段;系统深色下 `html` 带 `dark` 类但 `bodyBg/inviteBg` 仍 `rgb(250, 246, 239)`;全部 `overflowX: false`、`hiddenZero: 0`;dev 唯一 console 是 `captureBeyondViewport` 长图导致的 LCP 提示,生产 `console issues: none`
- ✅ 新增 `.preview/invite-interact.mjs`(CDP 真实按键):桌面 15/15、手机 15/15、生产复测 15/15 —— 灯箱打开/焦点移到关闭钮/点大图不关/ArrowRight→02/10/ArrowLeft 循环到 10/10/Tab 7 次不逃出/Esc 关且焦点还原/点空白关;RSVP→「那就 5 月 3 日见」+ 禁用 + 心形填充 + aria-live「说好了，不见不散。」
- ✅ 目检截图:封面/邀请辞/信息卡/这一路/炭黑引言/相册/结尾+页脚(手机+桌面)、OG 分享卡 1200×630 通过

**④ 踩坑(勿回退)**

- 20. **Satori(`next/og`)不支持 `inset` 简写**:绝对定位 div 写 `inset: 0` 会塌成 0×0(暗色渐层消失、白字压亮图不可读);必须写全 `top/left/width/height`(或 top/left/right/bottom)。`<img>` 的 `objectPosition` 也不要依赖:直接裁好固定尺寸底图 `og.jpg`
- 21. `Reveal` 默认 `whileInView` + `viewportOnce.margin = "-80px"`:位于视口顶部 80px 内的元素永远不触发(邀请函封面顶部眉题首版不可见)→ 首屏改用 `mode="mount"`(`initial="hidden" animate="visible"`)
- 22. 邀请函固定浅色:`.invite-root` 覆盖 `--gold-ink: 30 62% 30%` + `color-scheme: light` + `html:has(.invite-root), html:has(.invite-root) body { background-color: #faf6ef }`,否则系统深色下 next-themes 给 `<html>` 加 `dark`、DraftTag 等变色
- 23. Tailwind `duration-[900ms]` 报 ambiguous → 用标准类 `duration-1000`
- 24. `next.config.js` 的 `devIndicators: false`:隐藏 dev 左下角「N」悬浮标(截图/真机预览干净,错误提示仍显示)
- 25. **Windows 下 TaskStop 停 `npm run dev` / `npm run start` 后 node 子进程仍占 3000**(`next start` 报 `EADDRINUSE`)→ `netstat -ano | grep :3000` 找 PID → `taskkill //PID <pid> //F`
- 26. 面向用户的中文文案统一全角标点(首版配文/RSVP/OG 描述混入半角逗号,已改);中文注释沿用项目半角标点风格
- 27. 封面 `hero.jpg` 是竖图:`object-[58%_50%] md:object-[58%_62%]`;OG 底图裁切时 `extract.top` 越小画面内容越往下(想要脸上移要调大 top)
- 28. 手机端页脚/天数句用 `br.sm:hidden` + `span.block sm:inline` 分两行,避免「MONDAY」「1,675 天」单独掉行

### 2026-12-20 · Love Story 2.0:三 Skill 接入 + PRD V2 + P0 三模块 + P1 音乐接口 + 质量门禁

**① 三个公开 Skill(项目级 `.claude/skills/`,不改全局配置、不覆盖已有 skill)**

- ✅ **UI UX Pro Max 2.15.0**(nextlevelbuilder/ui-ux-pro-max-skill,MIT):只采纳可访问性/交互规则;其自动婚庆配色(粉 #DB2777)+ Great Vibes 手写体不采纳。已通过 Skill 工具调用验证
- ✅ **Frontend Design**(anthropics/skills `skills/frontend-design`,Apache-2.0):反模板化审查(眉题、统一 fadeUp、卡片化)。已通过 Skill 工具调用验证
- ✅ **Addy Osmani Agent Skills**(addyosmani/agent-skills,26 个,MIT,许可证 `ADDY_AGENT_SKILLS_LICENSE.txt`):`code-review-and-quality` 本次实际调用并完成审查闭环;其余按需使用
- 下载仓库放在独立目录 `.preview/skill-src/`(已忽略),未执行其中脚本;另有项目自有 `wedding-content-pipeline`

**② 文档**

- ✅ 新增 `docs/PRD_V2.md`(产品需求 V2.0,含对原方案 8 点审查)、`docs/DESIGN_SYSTEM.md`(v2.0)、`DEVELOPMENT_PLAN.md`(两天计划 P0/P1/P2)、`docs/ACCEPTANCE.md`(模块验收实测记录)、`PROJECT_STATUS.md`、`README.md`

**③ P0 模块(M1/M2/M3,均验收通过)**

- ✅ **M1 叙事主线**:`sections`/`eyebrowOf` 章节序列(其一…其五 + 终章)统一导航/圆点/眉题;`StorySection` 重写「起笔」(行遮罩上浮 + 首字下沉 + 冲印照片 clip-path 擦除,删被遮挡的「04」水印);`TimelineSection` 改「年轮」(年份即版面,真实节点金渐变实心、占位节点空心描边 + `示例 · 待补全`;桌面 260vh 滚动驱动横移,移动/SSR/reduced 纵向金线);新增 `<DraftTag>` 与数据层 `placeholder` 约定(`src/components/ui/draft-tag.tsx`)
- ✅ **M2 朝夕**:`DataSection` 去 5 张卡片墙改编辑式数字账页(实时相恋天数 1,541 为主角 + 四个数字 + 纪念日区块);新增 `src/lib/dates.ts` 纯函数(本地日历日)与 `anniversaries`(相识纪念日每年、求婚日一次性、「下一个纪念日」倒数);`node .preview/test-dates.mjs` 22 项通过
- ✅ **M3 信笺 + 相册 + 求婚打磨**:`LetterSection` 信纸化(纸面、横线感、称呼/正文/落款、蜡封,去玻璃卡片);`AlbumSection` 占位标签(网格 + 灯箱图注);`ProposalSection` 去 emoji、撒娇按钮逐次升级停在最后一句(不绕回)、祝贺层 Esc/焦点闭环;新增 `src/hooks/use-dialog-focus.ts`(焦点移入、Tab 循环、Esc、还原);`SectionDots` 点击区 24×24 且圆点对比度 ≥ 3:1;`Navbar` 锚点 28px 高
- ✅ **P1 音乐接口**:新增 `src/components/layout/MusicToggle.tsx`(顶栏右侧、主题切换左边 40×40 圆钮,`<audio loop preload="none">`,不自动播放)+ `site.ts` 的 `music` 配置 + `public/audio/README.txt`;**未配置曲目不渲染按钮**(未配置 1/1;临时 WAV 配置态 7/7,测后已删 WAV 并还原)

**④ QA 与 Code Review(全部实际执行)**

- ✅ `npm run lint` exit 0;`npm run build` exit 0(5/5 静态页,无警告)
- ✅ `interact.test: 20/20 通过`(dev 与 `npm run start` 生产构建各一次,`console issues: none`)
- ✅ 对比度 `contrast.test: 38/38 达到阈值`(唯一 INFO:浅色顶栏滚动进度条 `bg-gold-fill` 1.57/2.02/3.46,装饰性,已文档化豁免)
- ✅ CDP 截图矩阵:1440×900 浅/深、390×844 浅/深、375×667 浅、reduced(dev + 生产最终复测)、灯箱桌面/移动、祝贺层桌面/移动;全部 `overflowX: false`,除 dev reduced 的 framer 自身 warnOnce 外 `console issues: none`
- ✅ reduced 生产实测:`revealTotal: 20, revealNotFinal: 0`、`timelineH: 1368`(纵向时间轴)
- ✅ 时间轴末列三档视口(1440×900 / 768×1024 / 1024×768)滚到进度 1:`lastVisible: true, gapRight: 96, overflowX: false`
- ✅ **Code Review 修复**:① Critical:reduced 水合不一致(framer `useReducedMotion` 客户端首帧读 matchMedia)→ 新增 `src/hooks/use-reduced-motion.ts` 的 `usePrefersReducedMotion()`(首屏两端 false,挂载后同步),替换 Hero / ProposalSection / TimelineSection / DataSection / Parallax 中的 `useReducedMotion`;② Required:灯箱占位图塌缩成 197×44 小胶囊 → `AlbumSection` 改固定 4:5 画框 + `Photo fill object-contain`(实测占位 544×680 桌面 / 343×429 移动,并用临时 1200×900 测试 JPEG 验证真实图路径,测后已删);③ Required:`TimelineDesktop` 的 `maxX` 只量一次 → 改 `ResizeObserver` 同时观察轨道与视口;④ Nit:`ProposalSection` 过时注释「绕回第一句」改为「停在最后一句」
- 记录未改:弹层未锁背景滚动(Optional)、`togetherYears` 用 UTC 解析 vs `dates.ts` 本地日历日(Nit,结果一致)、浅色进度条对比(FYI)

**⑤ 踩坑(勿回退)**

- **Next 16 dev 图片缓存**:Turbopack 将优化后图片持久化在 `.next/dev/cache/images/`;删除/替换 `public/photos/*.jpg` 后 dev 仍可能返回旧图(占位不降级、控制台出现 LCP `loading="eager"` 提示)。处理:停 dev → 删 `.next/dev/cache/images` → 重启 dev
- 不要用 framer `useReducedMotion()` 影响首帧渲染结果,统一 `usePrefersReducedMotion()`;`[data-reveal]` 与 globals.css 的 reduced 兜底规则不要删
- 灯箱 `Photo` 不要用 `w-auto`(占位 fallback 没有固有尺寸会塌缩);固定 4:5 画框 + `fill`
- 音乐按钮最初做成 fixed 右下角会压住 Hero 落款 → 已移入顶栏右侧

⏳ 待用户:照片/主视觉/音乐曲目;起笔两段正文、2023–2026 年轮、三封信正文、三个占位数字、相册配文;初稿 v0.2 待挑选(订婚/婚期/生日等未确认线索不上线);真机 iPhone 复测;部署时设 `NEXT_PUBLIC_SITE_URL`

### 2026-12-19 · 聊天记录补全至 2025-12-24(26,046 条)+ 初稿 v0.2

- ✅ **根因**:weflow-cli 的 `dbKeyMap` 是 05:46 `init` 时扫描的,而 `message_1.db` 是 05:54 手机首次迁移时新建的分片,其 16 字节头盐不在 `dbKeyMap` → `nt_decrypt.connect_message_shards_detailed` 对该分片返回 `KEY_REJECTED` 并被静默跳过(旧导出因此只有 `message_0.db` 的 14,981 条)。用户提供的电脑微信截图确认 2025-12-24 07:56「起床了么宝贝。」在电脑上可见
- ✅ **修复**:重跑 `weflow-cli dbkey --scan --save --json`(内存扫描约 50 秒,无需管理员;`dbKeyMap` 补入新分片)→ `connect_message_shards_detailed` 的 opened = `['message_0.db','message_1.db']`、failures = `[]` → 重新 `weflow-cli export wxid_ws8jc6m9fgug22 json/txt -o "D:/WEDDING/materials/03-聊天记录" --non-interactive --json`
- ✅ **导出结果**:`materials/03-聊天记录/wxid_ws8jc6m9fgug22_messages.{json,txt}` **26,046 条**(json 8,696,679 字节 / txt 1,550,879 字节),覆盖 **2025-12-24 07:56 → 2026-12-19 09:55**(跨度 361 天,357 天有消息,日均约 72 条);分片:`message_0.db` 14,981 条(2026-05-13 14:16 → 2026-12-19 09:55)+ `message_1.db` 11,065 条(2025-12-24 07:56 → 2026-05-13 11:56);旧导出(14,980 条)备份在 `.preview/old-export/`
- ✅ **全量画像**:文字 21,801(她 12,622 均 7.5 字 / 我 9,179 均 9.5 字);「宝贝」3,304 条;图片 1,963 / 语音 372 / 视频 143 / 表情 369 / 引用 310 / 位置 37 / 转账 40 / 红包 3;新段 2025-12-24 → 2026-05-12 共 11,017 条(137 天有消息)
- ✅ **初稿 `materials/_生成稿_记忆清单.md` 更新为 v0.2**(仅聊天记录版):新增 2025-12 → 2026-05 段大事记候选 A1–A21(2025-12-24 第一条消息、跨年迎新跑、春节自驾回河南/初六去她家、3/8 与 3/15 半马、3/28「人生首野」徽州古城越野赛、3/30 受伤去急诊、清明挑金饰、4/22 定婚期「明年51」、4/27–4/30 订婚准备、**5/1–5/2 兰考订婚**「圆满结束！」「真是幸福的一天！」、5/6 新工作起步、5/9–5/12 婚礼筹备);金句库新增 26 条(新增段 100 条引文已用脚本逐字核对 JSON,仅「Mayte美汀婚礼企划」为聊天记录标题,在 `parsedContent` 命中);第三封信补「起床了么宝贝。」「在终点等你」「你一直在等我」等;数据卡换成全量数字;原 #1 婚期行补「4/22 起意」
- ✅ **敏感段整体排除,不进任何文案**:新增 12-29 上午、3-10、3-19–3-21、3-27 凌晨、4-7 下午、4-10–4-16 劳动纠纷、4-12 晚、4-30–5-1 凌晨、5-9–5-12 同事离职/岗位变动等;4/23 她「宝贝 唱这首向我求婚」(她区分「订婚仪式」和「求婚仪式」)只记为初稿 ⚠️ 线索待用户确认
- 隐私:密钥/口令未写入任何文件;`.preview/old-export/` 与 `materials/` 均在 `.gitignore` / `.vercelignore` 排除范围
- ⏳ 待用户:审阅初稿 v0.2(A1–A21 选哪些进网站、订婚/婚期是否公开写、4/23 求婚梗要不要回应);2022-10 → 2025-12 仍无数据,初遇/相知/相伴/同行需手填

**踩坑(勿回退)**:

- 微信新建/重建分片(如手机迁移后出现 `message_1.db`)后,必须重新运行 `weflow-cli dbkey --scan --save --json` 补 `dbKeyMap`;否则 `connect_message_shards_detailed` 会把该分片 `KEY_REJECTED` 静默放进 failures,导出「看起来成功」但缺一整段历史
- 判断导出是否完整不能只看条数/最早时间:用 `connect_message_shards_detailed(...)` 检查 `failures` 是否为空,或 `weflow-cli messages -s 0 -e <已知最早ts>` 是否为空
- `weflow-cli messages --from/--to` 的 `--to` 含当天:按 `--to 2026-05-13` 导出的 37 条全是 5-13 当天,不能据此判断旧数据不在
- 排查时打印配置只取需要的字段,绝不打印 `ntKey`/口令/派生密钥;本次诊断脚本只输出分片文件名、条数、时间范围和失败原因

### 2026-12-19 · 重新导出聊天记录(已过时,见上一条已解决)

- ✅ 10:42 重新导出 `materials/03-聊天记录/wxid_ws8jc6m9fgug22_messages.{json,txt}`:**14,981 条**(较上次 +1,为 12-19 09:55 新消息),最新 2026-12-19 09:55,**最早仍是 2026-05-13 14:16**
- ⚠️ 10:38 左右电脑微信出现过一次迁移痕迹(`Backup/myh960427/roam_device_info.dat` 10:38:28、`temp/phone/migration.db` 10:39:50),但 10:39:50 后迁移状态库不再变化,`message_0.db`/`message_1.db`(weflow-cli `discover_message_shards` 会合并全部 `message_*.db` 分片,排除 `message_fts`/`message_resource`/`biz_message`/`media`)里没有 2026-05-13 之前的消息;`weflow-cli messages -s 0 -e <2026-05-13 00:00>` 为空;按 `--from 2025-12-01 --to 2026-05-13` 导出的 37 条全是 2026-05-13 当天(`--to` 含当天,不是旧数据)→ 迁移可能未完成/被中断,或手机端最早只到 2026-05-13
- 旧导出备份在 `.preview/old-export/`(已排除,不进构建)
- ⏳ 待用户:确认手机迁移是否显示「迁移完成」;若未完成,重新迁移后再导出

### 2026-12-19 · 聊天记录初稿 v0.1 + 全面检查 + 复盘 + 项目 skill

**① 聊天记录导出完成 → 初稿**

- ✅ 导出文件:`materials/03-聊天记录/wxid_ws8jc6m9fgug22_messages.{json,txt}`,**14,980 条**,覆盖 **2026-05-13 14:16 → 2026-12-19 01:08**(220 天,日均约 68 条);2026-05-13 之前无任何记录(⚠️ 待用户核对手机里最早能翻到哪天)
- ✅ 新建 `materials/_生成稿_记忆清单.md` v0.1(仅聊天记录版):0 数据画像 / 1 关系线 / 2 2026 大事记候选 12 条 / 3 金句库 18 条(逐字核对原文)/ 4 三封信素材(第一、二封 🔲 缺 2022–2025 数据)/ 5 相册配文候选(等照片)/ 6 Hero P.S. 候选 6 条 / 7 可换真实数字 / 8 待确认清单;每条标 `✅ 原文 / ⚠️ 待确认 / 🔲 缺素材`
- ✅ **8/31 争执(291 条,婚期/彩礼/工作)整体排除**,不进任何文案;2022–2026.5 缺失段不编造
- 隐私:`materials/`(含聊天导出与初稿)只在本地,`.gitignore` / `.vercelignore` 已排除;密钥/口令未写入任何文件

**② 全面检查(2026-12-19 06:10 左右)**

- ✅ `npm run lint`(`tsc --noEmit`)通过
- ✅ `npm run build` 干净通过:Compiled + TypeScript + 5/5 static pages,无警告(先 TaskStop 停 dev → build → 重新后台 `npm run dev`,端口 3000,`curl` 200)
- ✅ `.gitignore`(node_modules/.next/tsconfig.tsbuildinfo/.preview/screenshots/materials)、`.vercelignore`(materials/.preview/screenshots)齐全;根目录无临时脚本残留;`public/photos/` 仅 `README.txt`(占位待照片);`materials/01-主视觉`、`02-相册与故事照片`、`04-音乐` 仍为空
- 非 git 仓库,无需提交

**③ 项目级 skill**

- ✅ 新建 `.claude/skills/wedding-content-pipeline/SKILL.md` + `references/chat-analysis.md`:固化「素材 → 初稿 → 落进 site.ts → 验证 → 更新 PROGRESS/记忆」全流程,含隐私红线、weflow-cli 速查、node 聊天分析脚本、沟通约定(编号回执、单字歧义先核实、不静默改写)
- 触发:会话里说「整理素材 / 更新记忆清单 / 把文案落进网站 / 导出聊天记录」等,或直接 `/wedding-content-pipeline`

**④ 复盘:使用习惯 3 点建议 + 3 个待改进**

- 建议(给用户):① 回执用编号短语并带结果(如「1 迁移好了」),别只回单字;② 反馈问题给具体位置(哪章/哪个动作/哪台设备),别用「粗检」「基本正常」这类粗粒度;③ 素材(照片/文案/内部梗)先集中放进 `materials/`,再让我统一产出,避免先写占位后返工
- 缺点(我自己待改进):① 单字「1」靠重新探测数据猜进展,浪费轮次 → 已写入 skill:有歧义先核实再行动,并在提问时列出编号清单;② 用户说「基本正常」时我没有立刻追问具体观感 → 以后主动给「设备 × 章节 × 动作」的检查表让用户对勾;③ 早期在素材未到位时就写了不少占位文案 → 初稿机制已补上,后续占位内容一律标 🔲 并在初稿统一管理

### 2026-12-19 · 过渡顺滑度优化 + 占位内容对齐真实时间线

**① 过渡观感优化(用户反馈「不完全平滑、有点快且卡顿」)**

- ✅ 滚动入场(`src/lib/motion.ts`):新增 `EASE_SOFT = [0.25,0.46,0.45,0.94]`(easeOutQuad,起步不冲);`fadeUp` y 32→28、时长 0.9→1.1s,`fadeIn` 1.0s,`scaleIn` 1.05s
- ✅ Hero 入场:`rise()` 与眉题线、P.S. 统一改用 EASE_SOFT 并略放长(标题 1.0s / 副标题 0.9s / 徽章 0.8s / CTA 0.9s / 落款·提示 0.7s);Proposal 的 whileInView 入场同样换 EASE_SOFT 并加长(戒指 1.25s 等)
- ✅ CTA「拆开这封信」平滑滚动(`Hero.smoothScrollTo`):700ms easeOutExpo(前 20% 时间走完约 3/4 行程,显得冲)→ **1100ms easeInOutCubic**;新增 wheel / touchstart 立即中止并交还滚动控制权;减少动态仍直接跳
- ✅ 手机性能(治卡顿):
  - `globals.css` `@media (max-width:767px)`:`.glass-card, .card` 关闭 backdrop-filter、背景改 `hsl(var(--card)/0.86)`;`.paper-grain, .dark .paper-grain` 关闭 mix-blend-mode(改 normal)
  - `SparkleField`:去掉每个星点的 `filter: blur(0.5px)`(18–28 个滤镜层)
  - `Parallax`:仅桌面(≥768px)启用视差,移动端与 SSR 静态渲染
- ✅ 桌面端保留玻璃模糊、混合模式与视差(CDP 1280×800 实测:card backdrop `blur(24px)`、grain `soft-light`、视差 transform 生效、无报错)

**② 按真实时间线修改占位内容(用户授权「按照真实的时间可以修改了」)**

- ✅ `site.ts` 新增派生:`togetherYears`(2022-10-01 → 2027-03-10 = 4)、`cnNumber`、`togetherYearsCn`(「四」)
- ✅ Story:标题「四年 相伴」(派生);第一段「十年」→「四年」;StorySection 水印 `10`→`04`(派生)、图注「2014 · 图书馆初遇」→「2022 · 图书馆初遇」(取 anniversary 年份)
- ✅ Timeline:改为 6 个节点 2022 初遇(10 月 1 日)→ 2023 相知 → 2024 相伴(两周年)→ 2025 同行 → 2026 相守(第四个年头)→ 2027 求婚(3 月 10 日);章节标题「十年,五个瞬间」→ 派生「四年,六个瞬间」(桌面+移动两处)
- ✅ Data:标题「十年,换算成…」→ 派生「四年,换算成每一个数字」;`loveStats[0]`「相伴的日子 3650+」与大卡实时天数重复且矛盾 → 换成「一起跨的年 5 次」(2023–2027 五个元旦,派生自真实日期);旅行 12+ / 晚餐 2190+ / 日落 480+ 暂保留占位
- ✅ Letters:日期 2014 年 9 月 / 2016 年 3 月 / 2024 年 12 月 → 2022 年 10 月 / 2024 年 10 月 / `proposalMonthText`(2027 年 3 月)
- ⚠️ 仍为占位、未改(已告知用户):Story 第二段「大学图书馆/青梅竹马」细节、相册 6 个 alt、三封信正文、「旅行/晚餐/日落」三个数字

**验证**:

- ✅ `npm run lint`、`npm run build` 通过
- ✅ CDP 模拟手机 440×956:文案全部正确(四年 相伴 / 04 / 四年,六个瞬间 / 2022–2027 / 5次 一起跨的年 / 2022 年 10 月 / 2024 年 10 月 / 2027 年 3 月);卡片 backdropFilter=none + bg `rgba(31,26,20,0.86)`、grain normal;console 0 错误
- ✅ CTA 点击采样:0ms:0 → 103ms:3 → 253ms:45 → 387ms:162 → 落点 956(= #story 顶部),符合 easeInOutCubic
- ✅ 桌面 1280×800:视差生效、时间轴桌面版;相册截图目检正常

**踩坑(勿回退)**:

- Tailwind `@apply glass-card` 会把声明内联进 `.card`,移动端覆盖必须同时写 `.glass-card, .card`
- `.dark .paper-grain` 在源文件里位于后面,移动端覆盖必须放在它之后才生效
- 章节标题里「十年」的「年」字要保留:写 `{togetherYearsCn}年,` 而不是 `{togetherYearsCn},`
- `EASE_SOFT` 用于滚动入场,Hero 弹层/YesOverlay 仍用 `EASE`;改回 expo 会让入场重新变「冲」

### 2026-12-19 · 手机端真机修复:Next 16 dev 跨源拦截 + 时间轴 SSR 默认移动端

**现象**:iPhone 17 Pro Max 深色 Safari 通过 `http://192.168.0.102:3000` 访问,电脑正常、手机「页面根本不行」——Hero 只有光晕星尘无文字、时间轴停在桌面横向卡片且不横移、其余章节只剩装饰层。

**根因**:Next 16 开发模式默认拦截非 localhost 来源的 `/_next` 资源(JS / HMR),dev 日志:`⚠ Blocked cross-origin request to Next.js dev resource /_next/hmr from "192.168.0.102"` → 手机拿不到 JS、不水合,页面停在未水合的 SSR 状态所有 `initial opacity:0` 的入场元素都不可见;同时 TimelineSection SSR 默认渲染桌面版。

**修复**:

- ✅ `next.config.js` 新增 `allowedDevOrigins: ["192.168.0.102", "192.168.0.*"]`(只匹配 hostname,不含协议/端口;`*` 恰好一层 label;仅影响 dev,不影响生产构建;改完必须重启 dev server)
- ✅ `TimelineSection.tsx` 改为 `if (isDesktop !== true) return <TimelineMobile />`(SSR 默认移动版,挂载确认是桌面断点后才切横向滚动版)
- ✅ `SparkleField.tsx` 随机值统一 `round2` 取整,消除 dev 水合精度警告(服务端 `58.2466%` vs 客户端 `58.24662338181952%`)

**验证**(无头 Edge CDP 模拟移动设备,经局域网 IP `http://192.168.0.102:3000`):

- ✅ 440×956 与 375×667:HTTP 200、无 blocked 跨源、HMR connected、console 0 错误
- ✅ Hero:`innerWidth 440 / docScrollWidth 440` 无横向溢出;副标题两行;眉题/标题/副标题/两枚徽章/CTA/落款/滚动提示全部在一屏内
- ✅ 六章逐章滚动截图目检:全部水合(stillHidden 0),时间轴为移动纵向版,相册/数据/信/求婚舞台排版正常
- ✅ `npm run lint`、`npm run build` 再次通过

**踩坑(勿回退)**:

- 手机通过局域网 IP 真机预览 dev 必须配 `allowedDevOrigins` 并重启 dev server;换了局域网网段要改这里
- 无头 Edge 桌面模式 `--window-size=440,956` 受 Chromium 最小窗口宽(~500px)影响,量不准移动布局(会误判「被裁切/元素缺失」)→ 用 CDP `Emulation.setDeviceMetricsOverride { mobile: true }` 并等入场动画播完再截图
- 入场动画依赖客户端 JS:JS 被拦时整页看起来像「坏了」,先查 dev 日志的 Blocked cross-origin 与浏览器 console

### 2026-12-19 · 实施阶段 2a + 2b:全站 Design System 落地 + Hero 重构(已写代码)

**用户提供真实数据并确认全部 4 个 UI 细节**:昵称「茹茹」、相识日 `2022-10-01`、求婚日 `2027-03-10`。

**2a 全站统一改造(完成)**:

- ✅ `app/globals.css` + `tailwind.config.js` 新 token 体系:填充金 `primary` / 文字金 `gold-ink` / 固定深色 `noir-*` 子色板 / 金色渐变 `--gradient-gold-fill`、`--gradient-gold-text`(浅色压深,深色提亮)、`--gradient-gold-text-noir`(不随主题)/ 圆角 `pill·card(24)·frame(32)·inner(16)` / 3 级阴影(soft·lift·glow)/ 2 条缓动(expo、in-out-soft)/ 6 档时长(instant 150 … hero 1000 ms)/ 4 种玻璃(`glass-card`、`glass-chrome`、`glass-bar`、`noir-glass`)/ `.card`+`.card-hover` / `.eyebrow`(gold-ink 0.3em)/ `.tabular` / `.paper-grain` / 照片占位 `.ph-1..3` 金色 duotone;清理未使用 token(cream-gradient、float、shimmer、pause-on-hover、gold 色阶仅留粒子/插画用)
- ✅ Web 字体(首屏):`Playfair Display`(latin,normal+italic)与 `Noto Serif SC`(CJK 走 unicode-range 切片,`preload: false`)→ CSS 变量 `--font-playfair` / `--font-noto-serif-sc`,`font-display`(拉丁衬线)/ `font-display-cn`(中文衬线)
- ✅ metadata:标题「见字如面」、描述「有一封信,写了很多年,等你拆开。」、openGraph / twitter、`metadataBase`(部署时用 `NEXT_PUBLIC_SITE_URL` 覆盖);新增 `app/icon.svg`(金色爱心 favicon)与 `app/opengraph-image.tsx`(`next/og` ImageResponse 1200×630,构建时拉取 Noto Serif SC 600 的 TTF 子集;离线构建 try/catch 降级为拉丁眉题卡)
- ✅ `ThemeProvider` 包 `<MotionConfig reducedMotion="user">`;`src/lib/motion.ts` 统一 fadeUp y 32 / stagger 0.1,并收敛为两种 spring(`SPRING_MODAL` 200/24、`SPRING_POP` 220/18)
- ✅ 基础组件:`Button`(去掉 `text-white`,默认变体 `bg-gold-fill text-primary-foreground`,新增 `noir` 变体,显式过渡属性、focus 环)、`Badge`(h-8)、`Navbar`(滚动后 `glass-bar`;锚点链接滚动前 `invisible`、滚动后淡入;IntersectionObserver 高亮当前章节;品牌「我 & 茹茹」)、`SectionDots`(`glass-chrome` 提示、激活点 `bg-gold-fill`)、`ThemeToggle`、`SectionShell`(py-24/32,gold-ink 眉题线)、`Photo`(fallback 改为 `{ tone: "ph-1".."ph-3", icon: LucideIcon }`,金色渐变 + 金线稿图标,去掉 emoji 与杂色渐变)、`Parallax`(减少动态时退化为静态)、`RingIcon`(金色取色阶 gold-300/500/700)
- ✅ 其余 6 章换 token:去中文伪斜体(Story/Timeline/Album/Data/Letter 关键词改用 `font-display-cn font-semibold`,不再 italic;仅 Playfair 拉丁斜体保留);卡片统一 `card` + `card-hover`(CSS hover,不再用 framer whileHover 位移);图标容器统一圆形 `bg-primary/10 text-gold-ink`、strokeWidth 1.5;数字统一 `tabular` + 金渐变;Letter 倾斜与 hover 移到 article 上用 CSS;Album Lightbox 与 Proposal/Yes 层固定 Noir 场景(关闭钮改 `noir-glass`,修复浅色主题白字不可见);Proposal 第二按钮用 `variant="noir"`,主按钮缩放封顶 `1 + min(begCount,3)*0.06`,粒子色改金色色阶 + 白 + blush `hsl(18 70% 85%)`,去掉 💍 emoji

**2b Hero 重构(完成,按 Hero UI 规范 v1.0)**:

- ✅ `src/data/site.ts`:真实数据 `site = { you: "茹茹", me: "我", anniversary: "2022-10-01", proposalDate: "2027-03-10" }` + `proposalMonthText` 派生「2027 年 3 月」;新 `hero` 配置(`eyebrow/title/subtitle/salutation/cta/credit/scrollHint/postscript/media`);相册 fallback 改为 `{ tone, icon }`(BookOpen/Sunset/Home/Stars/Music2/Bird)
- ✅ `Hero.tsx` 完全重写:图层 L0 纸面 + `.paper-grain` → L0.5 `MemoryLayer`(读 `hero.media`,video→poster→photo 降级链,当前素材为空则不渲染)→ L1 双光晕(滚动 +140、鼠标视差 ±24/∓16 仅 mouse、`animate-float-slow` 12s)→ L2 星尘(桌面 32 / 移动 18,滚动过半淡出)→ L3 内容(眉题两侧线 scaleX + 文字;「见字如面」逐字上浮 y28/0.9s/stagger 0.09;副标题;`hero.postscript` 槽——留空时整块不渲染;徽章「致 茹茹 · 展信佳」+「相识 N 天」实时计算 tabular;CTA「拆开这封信」+ MailOpen + 1.5s 后呼吸金光、首次交互停止;落款桌面右下/移动文档流;滚动提示「往下,是我们」桌面鼠标轮廓 + 移动圆形箭头);滚动退出分组(标题 −90 / 正文 −40 / 落款与提示淡出);全部入场 `EASE` + `rise()` 
- ✅ CTA 点击 → 自定义 700ms easeOutExpo 平滑滚动到 `#story`(减少动态直接跳;800ms 防连点)

**验证**:

- ✅ `npm run lint`(`tsc --noEmit`)通过
- ✅ `npm run build` 干净通过、无警告;`next start` 冒烟:`/` 200、`/opengraph-image` 200 `image/png`(143KB)、`/icon.svg` 200;HTML 含「见字如面 / A LETTER FOR YOU / 拆开这封信 / 致 茹茹 / 写于 2027 年 3 月 / 往下,是我们」与两个字体变量类;生成的 OG 图已目检(Noto Serif SC 600、细金框、落款、蜡封爱心)
- 产物注记:`.next/static/media` 共 110 个字体切片约 6.2MB(静态文件),浏览器只按 unicode-range 下载用到的几片

**踩坑(勿回退)**:

- `html { scroll-behavior: smooth }` 会与 rAF 逐帧 `scrollTo` 打架 → Hero 平滑滚动期间临时 `documentElement.style.scrollBehavior = "auto"`,结束恢复
- framer `style` 的 MotionValue 与 `animate` 的 opacity 同元素互相覆盖 → 滚动退出层与入场层拆成内外两层
- CSS `-translate-x-1/2` 与 framer 的 y 变换会互相覆盖 → 滚动提示外层定位 div、内层 motion.a
- 静态 OG 图在构建时联网拉字体:已 try/catch 降级,离线构建不会失败(只会生成无中文的降级卡)
- `metadataBase` 未设会警告并让 og:image 指向 localhost → layout.tsx 已用 `NEXT_PUBLIC_SITE_URL ?? http://localhost:3000`

**本阶段文案改动(已同步告知用户)**:

- Hero 副标题去掉了「十年」→「我把我们的故事写成了一封信,第一行,在下面。」(与真实相识日 2022-10-01 不矛盾)
- `site.you` 由「你」→「茹茹」;`site.anniversary` 2014-09-01 → 2022-10-01;`proposalDate` 2024-12 → 2027-03-10

### 2026-12-19 · Hero UI 设计规范(未写代码)

- ✅ 基于 Design System + PRD v1.1 输出 Hero UI 视觉与动效规范:图层栈 L0–L5(纸面 / 胶片记忆(可选)/ 光晕 / 星尘)、三断点构图线框、Display 1-CN 光学校正(60 / 84 / 108px,字距 0.08em)、组件规格(眉题、主标题、副标题、P.S. 第二钩子、徽章、CTA、落款、滚动提示、音乐按钮、顶栏)、入场时间轴(0–1.5s 落定 + 8s P.S.)、滚动退出、指针 / 触摸规则、OG 分享卡设计、无障碍与性能预算、B 方案照片 / 视频素材处理规格
- ⏳ 待用户确认 4 个 UI 细节(中文标题光学校正、顶栏锚点滚动后淡入、P.S. 前缀与位置、纸纹是否保留);确认后进入实施阶段 2(2a 全站统一改造 + 2b Hero 重构),届时请提供昵称 / 相识日 / 求婚年月
- 未写代码

### 2026-12-19 · Hero PRD 定稿(决策确认,未写代码)

- ✅ 用户拍板 5 项决策:① 文案用 D 组「电影书信」(主标题「见字如面」,CTA「拆开这封信」,不剧透)② 启用背景音乐,曲目待定(未定前功能关闭、不显示开关)③ 主视觉用 B 方案「胶片记忆」(照片/视频素材待提供,先以 A 纸面光晕为底与降级层)④ 微信分享卡片标题「见字如面」⑤ 徽章用实时相爱天数
- ✅ 徽章合并定稿:「致 [昵称] · 展信佳」+「相识 N 天(实时计算)」
- ⏳ 待用户提供:她的昵称、内部梗一句话、真实相识日与求婚年月确认、主视觉照片或视频、音乐曲目
- 下一步待确认:是否进入 Hero UI 设计阶段

### 2026-12-19 · Hero 模块 PRD(产品阶段,未写代码)

- ✅ 输出「Hero 首页」完整 PRD:模块定位、0–30 秒用户体验流程、主视觉三方案、5 组标题文案、交互编排、情绪设计、素材需求清单、验收标准与不做清单
- ⏳ 待用户确认;待拍板:主标题风格(直给型「Marry Me」/ 悬念型)、是否启用背景音乐、有无照片/视频素材升级主视觉、微信分享卡片是否剧透、徽章是否用实时相爱天数
- 未写代码、未进入 UI 设计阶段

### 2026-12-19 · Design Review(仅输出规范,未改代码)

- ✅ 通读全项目,以设计总监视角输出评审:当前 UI 问题清单(配色/字体/间距/圆角/阴影/玻璃/Hover/Motion/图标)、全站唯一 Design System(色板、圆角、间距、字阶、阴影、玻璃、按钮、卡片、动效、图标)、视觉关键词、7 章页面视觉规范与一致性矩阵
- ⏳ 待用户确认后再统一实施;关键待拍板:Web 字体引入(Playfair Display + Noto Serif SC)、浅色主题金色文字压深(gold-ink)、去掉中文伪斜体、相册占位 emoji 是否替换为统一线稿图标
- 未改动任何业务逻辑、功能与代码

### 2026-12-19 · 完整重建(初始版本)

**背景**:原有代码是无法编译的坏脚手架(缺 tsconfig、`<html>` 渲染进 page.tsx、多处语法错误、Tailwind v4/v3 语法混用、大量不存在的导入),保留全部文案后干净重建。

**完成内容**:

- ✅ 基建:Next.js 16.5.3(App Router)+ React 19 + TypeScript(严格模式)+ Tailwind 3.4 + framer-motion + lucide-react 1.x + next-themes
- ✅ 目录规范:`app/`(layout/page/globals.css)+ `src/components/{ui,layout,effects,sections}` + `src/data/site.ts`(全部文案集中管理)+ `src/lib`
- ✅ 设计系统:奶白/米黄/金色 HSL token、毛玻璃、柔和阴影、完整暗色模式(跟随系统 + 手动切换)
- ✅ 导航:毛玻璃顶栏 + 金色滚动进度条 + 右侧章节圆点 + 主题切换
- ✅ 7 个章节全部完成:Hero / 我们的故事 / 时间轴(桌面横向滚动驱动)/ 回忆相册(视差 + Lightbox)/ 爱的数据(数字计数 + 实时相爱天数)/ 写给你的信 / 求婚终章(黑金剧场 + 烟花 + YES 层)
- ✅ 响应式:手机优先,时间轴移动端自动降级纵向
- ✅ 无障碍:skip 之外的基础语义、aria 标签、reduced-motion 全站适配
- ✅ 照片方案:`public/photos/photo-1..6.jpg` 自动替换,缺失时降级为渐变艺术占位
- ✅ `npm run build` 干净通过;dev server 实测 HTTP 200、无运行时错误

**踩坑修复(勿回退)**:

- lucide-react 0.363 的 peer 依赖不支持 React 19 → 升级到 1.x
- Turbopack 构建时 autoprefixer 报 `block.slice is not a function` → postcss.config.js 显式传 `overrideBrowserslist: ["defaults", "not dead"]`
- `next lint` 已从 Next 16 移除 → lint 脚本改为 `tsc --noEmit`

### 2026-12-26 · 邀请函最终产品级打磨(RSVP 真实化 + 电影感 + 微信端)

**① 改动(用户 9 项要求,备份 tag `backup/pre-polish-20261226`)**

- ✅ RSVP 从纯前端假互动升级为真实赴宴确认:点「好,我会来」→ 展开表单(姓名必填/同行人数按钮组/祝福/手机号选填)→ 同源 AJAX POST 到 Netlify Forms(form-name=`wedding-rsvp`);非 `*.netlify.app` 域名(如 GitHub Pages 镜像)优雅降级为正式链接提示卡;localStorage 防重复打扰;页面底部藏静态 `data-netlify="true"` 注册表单
- ✅ 相册电影感:照片 IntersectionObserver 逐张淡入上移(1.1s 缓动,同 Reveal 视觉语言),前 2 张 eager 其余 lazy + `decoding=async`;灯箱图 eager 消除 LCP 警告
- ✅ 时间线↔相册视觉关联:「婚纱照」节点加「往下,看照片」锚点(带 ↓ 动效),相册 section `id="gallery"` + 顶部时间线延续装饰(竖线+节点圆点),页内锚点平滑滚动(减动效时直跳)
- ✅ 倒计时补全三态:婚礼前「距离婚礼还有 N 天」/ 当天「就是今天」/ 已过「婚礼已于 2027.05.03 举行」
- ✅ 新增配置驱动背景音乐 `InviteMusic`(右上角悬浮圆钮,避开安全区;`invite.ts` 的 `music.src` 留空不渲染;不自动播放)
- ✅ 微信/移动端:`layout.tsx` 加 viewport export(`viewportFit=cover` + 双明暗 themeColor)、表单输入 16px 防 iOS 缩放、去 tap-highlight、iOS 表单外观重置
- ✅ `deploy-netlify.mjs` 修复:SITE_URL 同时注入 netlify-cli 部署步骤(见踩坑 50)

**② 验证(2026-12-26)**

- ✅ `tsc --noEmit` 0 错误;构建 0 警告;`.preview/invite-interact.mjs` 桌面+移动各 15/15(灯箱焦点/循环/RSVP 降级卡),console 0 问题
- ✅ 微信 UA 模拟(`verify-wx.mjs`)正常;`test-dates.mjs` 22/22;倒计时 128 天正确(2026-12-26→2027-05-03)
- ✅ GalleryReveal 实测:视口外 opacity 0 → 滚动后 1(逐张错落入场)
- ✅ 线上 Netlify:invite 200、og:image 修复为 `https://myh960427-wedding.netlify.app/invite-og.jpg`、viewport/锚点/注册表单位置正确、`verify-live.mjs` 0 console 错误 0 失败请求
- ✅ 线上照片抽查 6 张全 200(verify-live 的「9/12 broken」为懒加载未滚动误报:12-3 首屏=9 张 lazy 未触发)
- ✅ GitHub Pages 主通道:`443a00f` 已 push(仓库已配 http.proxy 127.0.0.1:7890)

**③ 踩坑(编号接 51,勿回退)**

- 49. **Tailwind 主题扩展 `transitionDuration` 后,带小数的任意时长/缓动类(如 `duration-[1.1s]`)被判歧义丢弃**:构建 warn「ambiguous and matches multiple utilities」且产物 CSS 无该类 → 过渡参数改用内联 style
- 50. **`netlify deploy` 检测到 netlify.toml 的 `[build]` 会自动重跑 `npm run build` 覆盖 out/**:SITE_URL 只注入本地构建步骤不够,必须同样注入 deploy 步骤,否则上传产物 og:image 回退 localhost
- 51. **Netlify 新体验站点默认 `processing_settings.ignore_html_forms: true`(表单检测关闭)**:部署 HTML 中 data-netlify 表单保持原样不被注入 form-name,POST 一律 404;`updateSite` API 的 schema 不含该字段、无法通过 API 开启;**必须在控制台 Forms 面板手动开启一次后重新部署**(开启后 Netlify 扫描部署产物并注入 `<input type=hidden name=form-name>`)
- 52. **GitHub push 需仓库级代理**:本机代理软件非全局模式时 push 报「Connection was reset」;`git config http.proxy http://127.0.0.1:7890`(仓库级)解决

**④ 已完成的最后一步(2026-12-26)**

- ✅ **Netlify 表单检测已开启并完成注册**:用户在控制台 Forms 面板开启后重新部署(deploy `6b2f75a9`),`ignore_html_forms: false` 生效;线上 HTML 已注入 `form-name` 隐藏字段,表单 **wedding-rsvp**(id `6b2f75bf37b8ec9240b15007`)已注册;**POST 测试提交返回 200 且 `submission_count: 1`**,端到端全通。正式域名下「好,我会来」展开真实表单(姓名/同行人数/祝福/手机号),非 netlify 域名优雅降级为「打开正式邀请函」链接。测试提交(「测试-请删除」)可在控制台 Forms 面板删除
- 可选:背景音乐曲目放入 `public/audio/` 并在 `src/data/invite.ts` 填 `music: { src, title }` 即启用音乐按钮(无需改代码)

**⑤ 交付链接(2026-12-26 确认)**

- **主通道(GitHub Pages)**:`https://myh960427-code.github.io/invite/`
- **备用(Netlify,RSVP 正式提交走这里)**:`https://myh960427-wedding.netlify.app/invite/`(RSVP 赴宴确认只在 `*.netlify.app` 域名下真实提交到 Netlify Forms;GitHub Pages 上点击会降级为「打开正式邀请函」跳转卡)

**⑥ 邀请函背景音乐启用(2026-12-26)**

- ✅ 用户放入 `public/audio/终于等到你-张靓颖#1B4Yo.mp3` → 因 `#` 会被 URL 当作 fragment 截断,重命名为 `public/audio/bgm.mp3`(MP3 320kbps 44.1kHz,11.8MB,时长 4:55)
- ✅ `src/data/invite.ts` 的 `music`:`src: "/audio/bgm.mp3"`、`title: "《终于等到你》— 张靓颖"` → 邀请函右上角音乐按钮生效(不自动播放,点击播放/暂停,循环,`preload="none"`)
- ✅ 验证:`tsc --noEmit` 0 错;`npm run build` 成功且 `out/audio/bgm.mp3` 存在;静态产物实测音乐按钮 6/6(渲染/右上角 44×44/初始暂停/点击播放 currentTime 前进/暂停还原),`invite-interact` 桌面 15/15、console 0 问题
- ✅ **上线(2026-12-26)**:`43ccc63`(音乐 + 交付链接文档,含原版 320kbps 音频)+ `ce36a73`(音频压至 96kbps,11.8MB→3.5MB)已推 master;GitHub Actions #9/#10 success;`npm run deploy:netlify` 完成(含表单注入 `form-name='wedding-rsvp'` 正常)
- ✅ 线上验证:两条通道 `/invite/` 200、标题与 `og:image` 指向各自域名、页面含音乐按钮(`播放背景音乐：《终于等到你》— 张靓颖`)与 `/audio/bgm.mp3`;音频 200(GitHub Pages `audio/mp3` 完整 3,543,503B;Netlify `audio/mpeg` Content-Length 3,543,503 且 `Accept-Ranges: bytes`);微信 UA 模拟正常;`verify-live` consoleErrors 0 / badResponses 0(GH Pages 无 hud 脚本;Netlify failedRequests 1 为 `net::ERR_ABORTED`,非 4xx)
- 📌 备注:原版 320kbps 备份在本地 `materials/04-音乐/终于等到你-张靓颖-原版320k.mp3`(未入库);转码用本机 B 站自带 ffmpeg(`AppData/Roaming/bilibili/ffmpeg/ffmpeg.exe`,含 libmp3lame)
- 53. **国内直连大文件实测 ~30KB/s**:320kbps MP3(需 ~40KB/s)会边播边卡 → 背景音乐压到 96kbps(3.5MB,需 ~12KB/s)留余量;Netlify 慢速连接约 60s 会在 ~2MB 断开(curl exit 18),但支持 `Accept-Ranges` 浏览器可分段续传,主通道 GitHub Pages 可完整下载
- ✅ **自动播放(2026-12-26 用户要求,提交 `d2456bb`)**:`InviteMusic.tsx` 挂载即 `play()` → 监听 `WeixinJSBridgeReady` 再试 → 首次 `touchstart / pointerdown / click / keydown` 兜底自动开始;成功后移除兜底监听,手动暂停后不会被再次自动恢复;`preload="auto"`
- ✅ 自动播放验证:本地实测「允许自动播放」3/3(加载即播 / 点按钮暂停 / 不自动恢复)、「拦截自动播放(document-user-activation-required)」4/4(加载暂停 → 首次点击空白处自动开播 → 点按钮暂停 → 再点页面不恢复);`invite-interact` 15/15、console 0 问题
- ✅ 自动播放已上线:GitHub Actions #12 success;`npm run deploy:netlify` 完成;两条通道线上 JS 均确认含 `WeixinJSBridgeReady` 自动播放逻辑

### 2026-12-26 · 邀请函文案最终升级「把日子过成了我们」+ 午宴地点落位

**① 改动(用户文案升级 brief 8 项必留素材 + 高德短链午宴地点;不重设计/不新增依赖/不删照片与功能)**

- ✅ `src/data/invite.ts` 全站文案升级:封面只留名字 + 主题 `coverTitle`「把日子过成了我们」+ 引子 `coverLine`「往下看，听我们讲七件小事。」(加 lucide `ChevronDown` 滚动提示;用户反馈封面日期信息杂且与背景违和后,删掉封面「谨定于 日期 / 2027.05.03 / 星期一 · MONDAY」三行);邀请辞 `lead` 按用户最终指定 5 行与标点逐字保留(「新郎马宇航，新娘黄茹茹。」/「我们在洛阳举行婚礼」(无标点)/「从2022年10月1日相识，」(阿拉伯数字)/「我们把日子，过成了「我们」。」/「想请你来,见证我们的好日子。」(「来」后为半角逗号),每行 ≤14 字,360px+ 整行显示);`formal[3]` 改「来喝一杯我们的喜酒」,正式邀请段日期按用户文案渲染为「二〇二七年五月三日·星期一」(中点两侧无空格);邀请辞不写婚期,婚期只在 formal 与 THE DAY 出现
- ✅ `storySection` 改「我们记得的那些小事 / 从初见那天说起吧。七件小事，按时间排好了。」;`story` 7 章全部重写:2022.10.01 初见 / 2026.01.01 一起跨进新的一年 / 2026.03 赛道上的陪伴 / 2026.05.02 订婚 / 2026.07.22 异地奔赴 / 2026.08–11 婚纱照 / 2027.05.03 走进婚姻(`highlight` 与「往下，看照片」→ `#gallery` 的 `link` 保留)
- ✅ 所有「」引语逐条对照 `materials/03-聊天记录/wxid_ws8jc6m9fgug22_messages.json` 原文核对(2025-12-24 → 2026-12-19,26,046 条);未编造任何聊天/旅行/情绪/承诺;敏感时段(8/31、劳动纠纷、彩礼婚房等)一律未用
- ✅ `quote` 原话「一望无际的大平原，可以看到夕阳最美的样子。」保留;`context` 重写为真实场景:2/13 先送她回兰考再回洛阳、傍晚「夕阳会不会很刺眼?」「不刺眼」「好美」、到家妈热了牛肉汤(未升华成爱情比喻)
- ✅ `ogCopy.description` 同步主题;`ogCopy.title` / `chars` 不变;gallery 10 张、sealPhoto、rsvp、music、countdownCopy 原样保留
- ✅ **午宴地点**(用户 2026-12-26 提供 `https://surl.amap.com/2mWrC1rQTew8`):高德短链 302 解析 → POI `B0K3RZ30KN` 礼豫东方宴宾客中心(704 青创园店),建设路与周山大道交叉口 704 青创园内 4 排 1 号(园内东北角);`invite.ts` 新增 `venue` 常量、TIME 仍 `pending: true`(中午 · 午宴,`timeNote`「具体时间确定后更新」),删 `venueNote` 占位;`app/invite/page.tsx` 在信息卡与倒计时之间新增「午宴地点 · LUNCH VENUE」卡(店名/地址 + 高德地图导航外链 `target="_blank" rel="noopener noreferrer"`,lucide `MapPin`);`details` 只保留 DATE / TIME 两项(用户指出地址重复后删掉 VENUE 行,页面 `details.length === 2` 自动切两列,整页礼豫东方宴宾客中心只出现 1 次)
- ✅ `app/invite/page.tsx` 仅两处小改:封面加 `coverTitle` 行(名字下方 15/18px 宋体) + 午宴地点卡;组件结构 / 相册 / 灯箱 / RSVP / 倒计时 / 音乐 / 锚点未动
- ✅ 事实修正:brief 写「你随后飞去看她」,聊天记录实为 **7/25 坐 G748 高铁**去北京(13:26 上车 → 18:59 到),7/27 的航班是去厦门出差 → 文案按聊天记录写「我坐 G748 去北京看她」

**② 验证(2026-12-26,最终构建产物)**

- ✅ `npm run lint` 0 错;`NEXT_PUBLIC_SITE_URL=https://myh960427-code.github.io npm run build` 成功;`out/invite-og.jpg` 85190B 生成正常
- ✅ `.preview/invite-interact.mjs`:桌面 15/15、移动 15/15,console 0 问题(音乐 / 倒计时 / 相册灯箱 / RSVP / 锚点未破坏)
- ✅ `.preview/invite-shot.mjs`:390 mobile 7 段 / 375 / 1440 desktop 10 段 / reduced-motion 全部正常;倒计时「距离婚礼还有 128 天」
- ✅ 新增 `.preview/check-invite-copy.mjs`(本地 ignored):320 / 360 / 375 / 390 / 768 / 1440 全部 overflow 0;邀请辞 5 行在 360px+ 均单行(320px 后两行换行但无溢出)且 `leadHasDate:false`、`coverHasDate:false`、`coverHook:true`、`formalDot:true`;`venueDetailRow:false`、`venueNameCount:1`;时间线日期列无溢出;高德外链 href / target / rel / 文案正确;禁用套话命中 0;consoleErrors 0
- ✅ `out/invite/index.html` 检查:`<title>黄茹茹 &amp; 马宇航 · 婚礼邀请函</title>`、meta description 新主题、og:image = `https://myh960427-code.github.io/invite-og.jpg`;旧文案 / 禁用套话 0 命中
- ⚠️ 规避记录:`text-balance` 会拆中文词(如把「星期一」拆行),已撤回;`lead` 改为 ≤14 字短句保证整行显示;`lead` 与 formal 出现同一日期被用户指出后已去掉 `lead` 的日期行,并按用户最终文案定为 5 行;地址重复被用户指出后已删 `details` 的 VENUE 行(保留午宴地点卡);**本地预览曾因 `.preview/static-server.mjs` 返回 `Cache-Control: public, max-age=3600` 导致浏览器显示旧页面(用户以为没改)** → 已改为 `no-store`,改本地预览需强刷一次

**③ 交付状态(2026-12-26,已上线)**

- ✅ **已上线(2026-12-26 晚,用户「可以上线吧」)**:提交 **`6d4b268`** 推送 master,GitHub Actions **#14 success**(约 1 分钟自动部署);`npm run deploy:netlify` 完成(build 21.5s,deploy `6b2f95584a4d6047a8a011ef`)
- ✅ 线上验证(双通道):`/` 200、`/invite/` 200(GH 72.7KB / Netlify 73.3KB)、`/og.png` 143080B、`/invite-og.jpg` 85190B、`/photos/wedding/sunset-road.mp4` 200 `video/mp4` 109891B、`sunset-road-poster.jpg` 200 8103B;标题「黄茹茹 & 马宇航 · 婚礼邀请函」,og:image 各自域名;新文案(「想请你来，见证我们的好日子！」/「11:18 开席」/「礼豫东方宴宾客中心」/「2022年10月1日」/「2027年5月3日，洛阳」/ `sunset-road.mp4`)均在,旧文案(「二〇二二年」「具体时间确定后更新」「待定」「新郎马宇航，新娘黄茹茹。」)0 命中;GitHub Pages 无 Netlify 徽章脚本(`netlify` 仅命中隐藏 RSVP 表单的 `data-netlify="true"`,非徽章)
- ✅ `verify-live` 双通道:consoleErrors 0 / badResponses 0 / failedRequests 0(首屏未滚动时 lazy 图未加载属正常;`invite-shot` 线上滚动后 12/12 图片全部 ok、overflowX false、hiddenZero 0、countdown「距离婚礼还有128天」、console 0);`verify-wx`(GitHub Pages 微信 UA 模拟)通过;`check-invite-copy --url=线上` 双通道 6 视口全部通过(overflow 0、leadCount 5、formalDot/timeCard true、pendingTagLeft []、storyArabicDates 缺失 []、storyCnDatesLeft []、venueNameCount 1、sunsetVideo 属性正确、banned []、consoleErrors none);`sunset-check --url=GitHub Pages` 桌面/手机视频自动播放+循环、离屏 `paused:true`、reduced-motion 仅海报、console 0
- ✅ 交付链接:**主通道(GitHub Pages)** `https://myh960427-code.github.io/invite/`;**备用(Netlify,RSVP 正式提交走这里)** `https://myh960427-wedding.netlify.app/invite/`

**④ 后续微调(2026-12-26 晚,仍未提交)**

- ✅ **引言区夕阳短片背景**(用户提供当天自驾路上拍的 mp4,问「这个页面加上这个动图淡化下,会不会更贴合当时的情景」):本机 ffmpeg 转码 `public/photos/wedding/sunset-road.mp4`(320×568,30fps,H.264 Main yuv420p,4.23s,**109,891B**;`-an` 去音轨、`-map_metadata -1 -map_chapters -1` 去除源文件里的 GPS 定位元数据、`-movflags +faststart` 适合微信/iOS)+ 静帧海报 `sunset-road-poster.jpg`(1.2s 处,320×568,8,103B);`invite.ts` 的 `quote` 增 `video`/`poster` 字段;新增客户端组件 `src/components/invite/InviteSunsetBackdrop.tsx`:纯装饰 `aria-hidden`、`autoPlay muted loop playsInline preload="metadata"`、径向遮罩 `radial-gradient(ellipse 50% 50% at 50% 50%, #000 36%, transparent 100%)` 作用在画面盒本身、`opacity-40` + `bg-[#1c1814]/35` 蒙层保文字对比、手机 `object-cover` 铺满/桌面 `md:aspect-[320/568]` 居中不放大、`IntersectionObserver` 离开视口暂停解码/入屏再播、`prefers-reduced-motion` 只显静帧海报;`app/invite/page.tsx` 引言 section 加 `relative overflow-hidden` + `<InviteSunsetBackdrop />`,`Reveal` 加 `relative` 保证文字在上层;`.preview/static-server.mjs` MIME 补 `.mp4: video/mp4`
- ✅ **故事区日期改易读阿拉伯数字**(用户:「正式的地方可以用原来的日期,但讲故事还是换成易读的」):story 文本改为 2022年10月1日 / 3月 / 7月22日 / 8月15日 / 10月7日 / 11月9日 / 2027年5月3日 / 从2022年10月1日认识(用户示例写「2026年10月1日」为笔误,按相识日 2022 年);正式邀请段「二〇二七年五月三日·星期一」、`invite.cnDate`、`ogCopy.chars`(分享卡)保持中文数字写法;`check-invite-copy.mjs` 增 `storyArabicDates`(缺失项=[])与 `storyCnDatesLeft`(应为 [])断言
- ✅ **邀请辞标点最终版**(用户 2026-12-26 发「符号换一下」):`invitation.lead` 定为 ①「新郎马宇航，新娘黄茹茹」(无句号)②「我们在洛阳举行婚礼」③「从2022年10月1日相识」(无逗号)④「我们把日子，过成了「我们」。」(保留逗号与句号)⑤「想请你来，见证我们的好日子！」(全角逗号 + 感叹号);`check-invite-copy.mjs` 的 lead 正则同步更新,复测 360px+ 五行均单行、320px 无溢出
- ✅ **午宴开席时间落位**(用户 2026-12-26「中午午宴的时间定在11:18分」):`invite.timeNote` 改「11:18 开席」;`details` 的 TIME 项 `{ key: "TIME 时间", title: "中午 · 午宴", sub: invite.timeNote }` 删去 `pending: true`(页面不再显示「待定」虚线标签);`check-invite-copy.mjs` 增 `timeCard` 与 `pendingTagLeft`(应为 [])断言;全部待定信息至此清零
- ✅ 验证:lint 0 错、build 成功;`sunset-check.mjs`(本地 ignored):桌面/手机视频 `paused:false`、currentTime 前进并循环、滚回顶部 `paused:true`(离屏暂停)、reduced-motion 下 `hasVideo:false` 只渲染海报 `img`、console 0;`check-invite-copy` 320/360/375/390/768/1440 overflow 0、`sunsetVideo:{autoplay:true,muted:true,loop:true,playsInline:true,decorative:true}`、`formalDot:true`、`storyArabicDates` 缺失 []、`storyCnDatesLeft:[]`、`leadCount:5`、`venueNameCount:1`;`invite-interact` 桌面 15/15、移动 15/15 console 0;手机整页截图确认故事区与引言区版面
- ⚠️ 踩坑:(h) 源视频带 GPS 定位元数据 + 音轨 → 入 `public/` 前必须 `-an -map_metadata -1 -map_chapters -1`;(i) 遮罩要作用在画面自己的盒子上(桌面 contain 窄条时若遮罩仍作用在整 section 上,窄条左右会出现硬边矩形)→ 桌面用 `md:aspect-[320/568]` 居中盒;(j) CDP `Page.captureScreenshot` 的 clip 用页面坐标,滚动后需加 `scrollY`

### 2026-12-26 · 邀请函微信分享体验升级(OG 分享卡 + 邀请亲友分享面板;已上线)

**① 微信「继续访问」排查(只做事实核查,不猜测、不绕过)**

- ✅ 实查两条线上通道(均为上一版 `6d4b268`,不是本次未部署改动):`/invite/` 均 200 `text/html`、重定向次数 0(Netlify 73315B / GitHub Pages 72708B)、`/invite-og.jpg` 200 `image/jpeg` 85190B(旧版封面);Netlify `Server: Netlify` + `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`;GitHub Pages `Server: GitHub.com` + `Strict-Transport-Security: max-age=31556952`
- ✅ 线上 HTML 核查(两条通道一致):普通 UA 与微信 UA(`MicroMessenger`)拿到的 body SHA-256 完全相同(GH `384494f94cc4a890` / Netlify `2b9667a346ab8ab1`),无 UA 分流;0 个 meta refresh、0 个 iframe、外部脚本/样式/图片 0 个(全部同源相对资源);唯一外部 `a[href]` 是用户点击的高德导航 `surl.amap.com`;0 处 `location.href/replace/assign=`、`window.open(`、`继续访问/中转/nofollow/sponsored` 字样;源码 grep(`app/invite`、`src/components/invite`、`src/data/invite.ts`、`app/layout.tsx`)同上 0 命中
- ⚠️ **如实说明**:本机没有真实微信客户端环境,只能做 HTTP/HTML 检查与 UA 模拟,**无法确认「继续访问」提示的具体原因**;若它是微信安全机制产生的提示,前端代码无法消除,本次也未尝试消除;**未做任何伪装跳转、隐藏链接、恶意中转或绕过手段,未迁移平台**,保留现有 GitHub Pages(主)+ Netlify(备用)部署
- 📋 **自定义域名 / ICP 备案评估(供用户决策,本次不操作)**:① 自定义域名:境外注册商购买 `.com` 约几十元/年(以注册商实时价为准),CNAME 到 GitHub Pages / Netlify 即可,无需 ICP 备案,可直接 HTTPS;但不保证微信侧不再出现任何提示,且大陆访问速度取决于托管节点;② ICP 备案:审核本身免费,但腾讯云要求账号下有合格可备案云资源/授权码(个人账号需满足条件,具体以腾讯云备案控制台为准),周期数周;备案后走 EdgeOne Makers 可获大陆节点加速与合规性,但同样不保证消除微信安全机制提示;③ 结论:不为消除一次确认而盲目迁移,维持现状

**② 改动(直接实施;不新增依赖、不新增外部请求、不改主站)**

- ✅ **分享 metadata**(`src/data/invite.ts` 的 `ogCopy` + `app/invite/page.tsx`):标题「马宇航 & 黄茹茹｜我们的婚礼邀请函」、描述「从一顿饭开始的故事，今天想讲给你听。2027年5月3日，期待与你分享我们的幸福。」逐字落位;页面 `<title>`/description、OG(title/description/url `/invite/`/siteName/type/locale `zh_CN`/images `1200×630 image/jpeg`/alt)、Twitter `summary_large_image` 全覆盖
- ✅ **分享封面重做**(`app/invite/opengraph-image.tsx`,1200×630):`public/photos/wedding/og.jpg` 裁 1200×424 置顶 + 奶油白底 + 香槟金细线 + 「WEDDING INVITATION」标签 + 双方姓名 58px + 主题 + 「2027.05.03 · 星期一 · 洛阳」+ 小面积喜庆红「囍」印章(1052,481,92×92);`scripts/postbuild-og.mjs` 转 JPEG q82 → `out/invite-og.jpg` **86108B / 1200×630**;`og:image` 为 HTTPS 绝对地址(由 `NEXT_PUBLIC_SITE_URL` 注入)
- ✅ **邀请亲友入口 + 分享面板**:`app/invite/page.tsx` 在红底婚纱照(彩蛋)下方新增独立 section(小标签 + 标题 + 引子 + `<InviteShare />`);新增 `src/components/invite/InviteShare.tsx`(客户端;`createPortal` 到 `document.body`;`useDialogFocus` 焦点移入/Tab 循环/Esc/关闭还原;body 滚动锁;点遮罩关闭;`role="dialog" aria-modal="true"`;`aria-live` 状态;`role="alert"` 失败提示);面板标题「我们的幸福，想与你分享 ❤️」(320px 在逗号后换行,后半句含 ❤️ 不拆开);暖色奶油白 + 香槟金 + 小面积红「囍」点缀,无夸张弹窗/复杂动画
  - ① **复制邀请文字**:`shareCopy.inviteText` 逐字 13 行(「亲爱的家人和朋友：」→「💌 马宇航 & 黄茹茹」);真实剪贴板写入(`navigator.clipboard.writeText`;非安全上下文降级隐藏 textarea + `execCommand("copy")`;失败显示 `role="alert"` 提示且不改写剪贴板);成功文案「邀请文字已复制」2.4s 后还原
  - ② **复制邀请链接**:按访问域名选择(`shareTargetFor(window.location.hostname)`):GitHub Pages 域名 → `https://myh960427-code.github.io/invite/`;Netlify 域名 → `https://myh960427-wedding.netlify.app/invite/`;localhost/未知 → 回退 GH 主通道;链接以 `<wbr>` 只在 `/` 后断行便于阅读与长按选择
  - ③ **婚礼邀请二维码**:`public/invite-qr-github.png` / `public/invite-qr-netlify.png`(656×656,QR version 4 / ECC Q / border 4 / 深色 `#1c1814` 白底,本地生成未引第三方接口),分别指向真实邀请函地址;面板内与链接同卡展示
  - ④ **保存邀请海报**:`src/components/invite/share-poster.ts` 用现有婚纱照 `gallery[0]` 本地 Canvas 绘制 **1080×1920 JPEG(q0.92)** 海报(奶油底/金框/姓名/主题/日期/地点/二维码/「长按识别二维码 · 查看邀请函」),不虚构人物、无外部请求、Canvas 导出自动不带元数据;海报视图支持长按保存提示 + `<a download="马宇航-黄茹茹-婚礼邀请函.jpg">` 下载按钮 + 返回/重试
  - ⑤ **手动分享指引**:虚线框「在微信里分享」+「点右上角 ··· → 发送给朋友 / 分享到朋友圈」;不伪造微信原生分享/JS-SDK(项目无公众号 AppID,不虚构签名/接口/付费服务)
  - ⑥ 分享行动触发按钮文案「邀请亲友」→ 面板;数据配置集中在 `src/data/invite.ts` 的 `shareCopy` / `shareTargetFor`

**② 验证(2026-12-26,最终构建产物)**

- ✅ `npm run lint` 0 错;`NEXT_PUBLIC_SITE_URL=https://myh960427-code.github.io npm run build` 成功;`out/invite-og.jpg` 86108B 1200×630;封面 HTTP 检查 200 `image/jpeg`
- ✅ 新增 `.preview/share-check.mjs`(本地 ignored) **119/119 全过**:静态 HTML meta 逐字核对;本地 CDP 390×844 打开面板/Portal 挂载 body/滚动锁/焦点移入/预览文字与 brief 逐字一致/链接/二维码 656×656/无溢出;真实 `navigator.clipboard.readText()` 读回「邀请文字」「邀请链接」(Windows CRLF→LF 归一)一致、按钮 2.4s 还原;Tab 循环、Shift+Tab、Esc、点遮罩关闭、关闭后焦点回触发按钮;海报 1080×1920 dataURL + download 属性 `马宇航-黄茹茹-婚礼邀请函.jpg`;剪贴板降级(`navigator.clipboard` 置 undefined)仍可复制;复制失败时 `role="alert"` 且剪贴板未被改写;reduced-motion;6 视口 320×568 / 360×740 / 375×812 / 390×844 / 768×1024 / 1440×900 无横向溢出/在视口内;Netlify HTTPS 域名映射(本地自签 + host resolver)下二维码指向 `/invite-qr-netlify.png`、链接与复制的邀请文字/链接为 Netlify 地址;GitHub Pages HTTPS 域名映射下为 GH 地址;微信 UA `MicroMessenger/8.0.50` 下面板/软文/海报正常;全程第三方请求 0
- ✅ **二维码独立解码**(zxing-cpp 3.2.2,与生成器 qrcode 相互独立):面板实拍截图(320/390/1440 视口、微信 UA、Netlify 面板)与导出的海报 JPEG(GH / Netlify / 微信 UA)全部识别出正确邀请函 URL;`public/invite-qr-*.png` 656×656 解码正确
- ✅ 对比度 18 组 UI 配色全部 ≥4.5:1(最低 4.63);触控目标 ≥24px(关闭按钮 40×40,主按钮 h-11/h-12)
- ✅ 回归未破坏既有功能:`check-invite-copy` 6 视口 overflow 0 / 全绿 / consoleErrors 0;`invite-interact` 桌面 15/15 + 移动 15/15 console 0;`sunset-check` 桌面/手机视频播放 + reduced 海报正常
- ✅ 截图目检 `.preview/share-shot.mjs`:390 移动面板、1440 桌面面板、320 窄屏、海报视图、Netlify/微信 UA 截图无遮挡/无溢出
- ⚠️ **微信限制如实说明**:以上微信环境均为 `MicroMessenger` UA 模拟 + 同源 HTML 检查,**不是真实微信客户端**;微信是否展示分享卡片、以何种样式展示由微信客户端决定,必须在真实微信中发送链接测试;不能用「前端已消除继续访问提示」之类的说法
- ✅ 线上现状:两条通道仍为旧版(标题「黄茹茹 & 马宇航 · 婚礼邀请函」、旧 85190B 封面),本次改动尚未上线

**③ 踩坑(编号接 53,勿回退)**

- 54. **framer-motion 入场 `transform` 会劫持后代 `position: fixed`**:分享面板最初渲染在 `RevealItem`(motion.div,入场动画带 transform)内部,导致 `fixed inset-0` 相对该祖先定位,面板被压扁/漂移(实测 390px 视口 rect x=42 w=305、1440px w=331)→ 弹层一律 `createPortal(..., document.body)`(灯箱等既有弹层同理)
- 55. **Windows 剪贴板把 `\n` 规范化为 `\r\n`**:验收读回必须 CRLF→LF 归一后再逐字比对;`navigator.clipboard` 只在安全上下文可用(http 局域网 IP 下为 undefined)→ 必须有隐藏 textarea + `execCommand("copy")` 降级;复制失败测试要在恢复 `navigator.clipboard` 后再读剪贴板
- 56. **HSTS preload 域名本地映射测试**:`*.netlify.app` / `*.github.io` 在 Chrome 中被强制 HTTPS,本地 `--host-resolver-rules` 映射必须配本地 HTTPS 服务(自签证书 SAN 含域名)+ `--ignore-certificate-errors`;且系统代理会拦截映射域名的 CONNECT 导致 `net::ERR_CONNECTION_CLOSED` → Chrome 加 `--no-proxy-server`;`openssl -subj` 在 Git Bash 下需 `MSYS_NO_PATHCONV=1`
- 57. **Node 子进程里的 `python` 是 3.7.9**:zxing-cpp 3.2.2 需要 Python 3.12 → 解码脚本用 `py -3` 启动(`.preview/decode-qr.py` 已内置 `.preview/pylib` sys.path)
- 58. **`.invite-root { scroll-behavior: smooth }` 干扰 CDP 点击**:验收脚本 `scrollByText` 需 `scrollIntoView({ behavior: "instant" })` + 等待 ~400ms 后重测 `getBoundingClientRect()` 再派发鼠标事件;360px 单行断言需减去上下 padding 再和 `line-height` 比较
- 59. **微信「继续访问」不是前端能消除的**:不得用 UA 分流、隐藏链接、伪跳转、恶意中转绕过微信安全机制;前端只做标准 OG/分享面板/复制文案/二维码/海报,是否出卡片与是否出现安全提示由微信客户端决定,必须真机测试并如实说明
- 60. **二维码本地生成 + 独立解码**:`.preview/make-qr.py`(qrcode 8.3.1 + Pillow)生成,`zxing-cpp` 独立识别验证;不要提交 `.preview/`、Python 库或原图

**④ 交付状态(2026-12-26,已上线)**

- ✅ **已上线(2026-12-26 用户「确认部署」)**:提交 **`6e1a357`**(`feat: 邀请函微信分享体验升级(OG 分享卡 + 邀请亲友分享面板)`)推 master,GitHub Actions **#16 success**(`id=51938894898`);`npm run deploy:netlify` 完成(Netlify deploy `6b2f9ff9d1002a88a2dd039f`,构建 28.8s,`NEXT_PUBLIC_SITE_URL=https://myh960427-wedding.netlify.app` 注入正常)
- ✅ **线上双通道验证(全部通过)**:
  - 资源:`/invite/` 200 `text/html`(GH 75299B / Netlify 75916B)、`/invite-og.jpg` 200 `image/jpeg` **86108B**(两条通道,1200×630 JPEG)、`/invite-qr-github.png` 200 `image/png` 2896B、`/invite-qr-netlify.png` 200 `image/png` 2908B
  - metadata 逐字核对:title/description/og:title/og:description/og:image:width=1200/height=630/type=image/jpeg/twitter:card `summary_large_image` 全部正确;og:image 各自域名(GH `https://myh960427-code.github.io/invite-og.jpg` / Netlify `https://myh960427-wedding.netlify.app/invite-og.jpg`);两条通道 `localhost` 命中 0
  - 线上二维码独立解码(zxing-cpp):下载的 GH / Netlify 二维码 PNG 均解出对应邀请函地址(656×656)
  - `verify-live` 双通道:新标题、各自 `og:image`、`consoleErrors: 0`、`badResponses: 0`、`failedRequests: 0`(首屏 `9/12 broken` 为下方懒加载图未滚动触发)
  - `verify-wx` 双通道(微信 UA 模拟):新标题、`final url` 正确、截图已存 `Temp/wx-sim.png`
  - `check-invite-copy` 双通道 6 视口:overflow 0、全部断言通过、consoleErrors none
  - 新增 `.preview/share-live-check.mjs` 直接对线上双通道跑分享面板:**70/70 通过**——面板标题/文案逐字、链接与二维码按域名切换(GH→`/invite-qr-github.png`+GH 地址;Netlify→`/invite-qr-netlify.png`+Netlify 地址)、真实读剪贴板(macOS/Windows CRLF 归一)复制文字与链接逐字一致、2.4s 还原、海报 1080×1920 JPEG + 下载名 `马宇航-黄茹茹-婚礼邀请函.jpg` + 长按提示、面板截图与海报内二维码独立解码指向当前通道、返回/Esc/焦点还原、console 0、第三方域名请求 0
  - 线上整页滚动(`invite-shot --mobile` GH):overflowX false、图片滚动后全部 ok、倒计时 128 天、console issues none;快速滚动脚本 `hiddenZero: 1` 经 `.preview/opacity-probe.mjs` 定位为故事 ④「2026.05.02」日期列——慢速滚动/scrollIntoView 后正常浮现(`opacity:0` 元素 0),属 400px/110ms 快速滚动测试的 IntersectionObserver 时序假阳性,非页面缺陷
- ⚠️ **仍待真机确认(本机无法替代)**:在**真实微信**发送两条链接,核对分享卡片(标题/描述/新封面)与是否出现「继续访问」提示,并在微信内置浏览器实测面板;微信是否显示卡片由微信客户端决定,本机 UA 模拟不等同真机;不宣称前端已消除微信安全提示
- 遗留/可选:自定义域名或 ICP 备案(见 ①,不强制);真实微信客户端测试;后续如需公众号 JS-SDK 自定义分享需认证公众号 + 后端签名,当前不做也不虚构

## 待办 / 可选增强

- [x] ~~婚礼邀请函 `/invite` 待补的婚礼具体开席时间~~(2026-12-26 落位:**午宴 11:18 开席**,`invite.timeNote` = 「11:18 开席」、TIME 项已去 `pending`;婚期 2027-05-03、午宴地点「礼豫东方宴宾客中心(704 青创园店)」+ 高德导航链接均已落位,页面已无「待定/待补」标签)
- [x] ~~2026-12-26 全部改动上线~~(提交 `6d4b268`,GitHub Actions #14 success,Netlify 已部署,双通道线上验证通过;见 2026-12-26 里程碑 ③)
- [x] ~~微信分享体验升级(2026-12-26 已上线)~~(提交 `6e1a357`,GitHub Actions #16 success,Netlify deploy `6b2f9ff9d1002a88a2dd039f`;本地 `share-check` 119/119 + 线上 `share-live-check` 70/70 + 双通道资源/metadata/二维码解码/verify-live/verify-wx/check-invite-copy 全部通过;见 2026-12-26 里程碑 ④)
- [ ] **待真机**:在真实微信发送两条链接测试分享卡片(标题/描述/新封面)与是否出现「继续访问」提示,并在微信内置浏览器实测「邀请亲友」面板(复制/二维码/海报);本机只能 UA 模拟,不保证也不宣称前端已消除微信安全提示
- [ ] 待用户决策(可选,不强制):是否购买自定义域名(境外约几十元/年,免备案,但不保证微信侧提示消失)或做 ICP 备案(审核免费但腾讯云需合格付费云资源/授权码,周期数周,备案后走 EdgeOne 大陆加速,同样不保证消除微信安全机制提示);当前保留 GitHub Pages + Netlify 双通道不变
- [ ] 可选:邀请函 `invite.gallery` 增删照片/改配文;真机 iPhone 看 `http://192.168.0.103:3000/invite`(IP 以 dev 日志 Network 为准);部署后 OG 需 `NEXT_PUBLIC_SITE_URL`
- [ ] 仍挂起:用户早先说「把图片一股脑丢给你自动选图/配文加到主站」被婚纱照邀请函需求取代,主站相册/Story 照片尚未落
- [x] ~~按 Design System 统一改造全站视觉~~(2a 完成,2026-12-19)
- [x] ~~Hero 重构~~(2b 完成,2026-12-19)
- [ ] **素材工作流(2026-12-19 建好骨架)**:`D:\WEDDING\materials\` 下 `01-主视觉 / 02-相册与故事照片 / 03-聊天记录 / 04-音乐` + `README.md` + `05-可选填写.md`;用户把照片/视频/微信聊天记录丢进去后 → 我通读素材,输出 `materials/_生成稿_记忆清单.md`(时间轴/故事/三封信/相册配文/Hero P.S./求婚页文案,逐条标来源、标待确认)→ 用户雕琢 → 落进 site.ts + public/photos。`materials/` 已写入 `.gitignore` 与 `.vercelignore`
- [ ] **微信聊天记录导出(2026-12-19 定路线)**:留痕(LC044)已停更、chatlog/PyWxDump 也停更 → 改用 **weflow-cli**(zhuobichen/weflow-cli,MIT,2026-12 活跃,手册实测 4.2.0.53 取密钥 24/24 库,自带 39 个 MCP 工具;备选 GUI:WeFlow / Moect)。本机:微信 4.2.0.53(`D:\Program Files\Weixin`)、数据目录 `D:\weixin\xwechat_files`、只有 Python 3.7.9(需装 3.12)、当前终端非管理员。步骤见 `materials/03-聊天记录/00-导出步骤.md`。进度(2026-12-19 05:47):Python 3.12.10 + weflow-cli 1.35.0 已装(venv 用 3.12 重建,注意 PATH 里 `python` 默认还是 3.7);`init --path "D:\weixin\xwechat_files" --account myh960427_715e` 成功(内存扫描 20/20 库,35s;无需管理员;sns 库未取到不影响聊天);用户手机迁移后已导出到 `materials/03-聊天记录/wxid_ws8jc6m9fgug22_messages.{txt,json}`:14,980 条,覆盖 2026-05-13 14:16 → 2026-12-19,2026-05-13 之前无任何记录(待用户核对手机里最早能翻到哪天,判断是否需要重新迁移);聊天线索:婚期 2027-05-03、10/29 茹茹生日(1314/520 双向转账)、5/14 婚庆/婚纱、6/15-6/22 她与乔梦香港→泰国、7/22 起她赴北京工作(异地)、7/25-7/27 我去北京看她、8/15 婚纱照、8/31 争执(敏感勿用)、10/7 婚纱、11/9 婚纱照照片、12/18 她去天津见妹妹。**→ 2026-12-19 已产出初稿 `materials/_生成稿_记忆清单.md` v0.1(仅聊天记录版);待用户:核对手机里最早聊天日期(能否翻到 2022–2025)、放照片到 01/02、填 `05-可选填写.md`、放音乐到 04;流程已固化为项目 skill `.claude/skills/wedding-content-pipeline/`;→ 10:42 重新导出 14,981 条(最新 2026-12-19 09:55),最早仍 2026-05-13 14:16(已过时)→ 12-19 查明根因:`message_1.db`(05:54 手机迁移新建的分片)不在 05:46 的 `dbKeyMap` 里,weflow-cli 静默跳过 → 重跑 `weflow-cli dbkey --scan --save --json` 后重新导出 **26,046 条,覆盖 2025-12-24 07:56 → 2026-12-19 09:55**(分片 `message_0.db` 14,981 + `message_1.db` 11,065);初稿已更新到 **v0.2**(新增大事记候选 A1–A21、金句 26 条、订婚 5/2 等)。已确认电脑微信最早只到 2025-12-24,2022-10 → 2025-12 仍缺数据;待用户:审阅 v0.2 并选条目、补 2022–2025 真实节点、放照片到 01/02、填 `05-可选填写.md`、放音乐到 04**
- [ ] 用户提供:内部梗一句话 → 填入 `hero.postscript` 即启用 P.S. 第二钩子
- [ ] 用户提供:主视觉照片或 6–10s 循环视频 → 放 `public/photos/` 并填 `hero.media.photo / video / poster`
- [ ] 用户提供:相册 6 张照片(`public/photos/photo-1..6.jpg`)与 Story 照片(`photo-1.jpg` 复用)
- [x] ~~音乐按钮接口~~(2026-12-20 完成:顶栏右侧 40×40 圆钮,`site.ts` 的 `music` 配置,未配置不渲染;临时 WAV 实测 7/7)
- [ ] 用户提供:背景音乐曲目 → 放进 `public/audio/` 并填 `music: { src, title }` 即启用(见 `public/audio/README.txt`)
- [x] ~~按真实时间线修改占位日期与数字~~(2026-12-19 完成:四年、2022–2027、信件日期、「一起跨的年」派生)
- [ ] 仍为占位、待用户提供真实内容:Story 第二段与第一封信的「大学图书馆/青梅竹马」细节、相册 6 个 alt 文案、三封信正文、「一起的旅行 12+ / 共进的晚餐 2190+ / 看过的日落 480+」三个数字
- [ ] 如手机过渡仍不满意:让用户指出具体位置(点「拆开这封信」的滚动 / 某章入场 / 整页滑动),再针对性调
- [ ] **部署(2026-12-20 已全部就绪,仅剩用户侧手动步骤)**:按 `docs/DEPLOY-GUIDE-EDGEONE.md` 执行——① GitHub 建私有仓库并推送(推送前把占位 git 身份改成 GitHub 邮箱);② EdgeOne Pages 控制台导入仓库,构建命令 `npm run build`、输出目录 `out`、环境变量 `NEXT_PUBLIC_SITE_URL`;③ 加速区域选大陆可用区,未备案期间用 3 小时预览链接验证;④ 备案 + 自定义域名 + 免费证书后,更新 `NEXT_PUBLIC_SITE_URL` 重建。政策依据见 `docs/DEPLOYMENT-HEALTHCHECK.md`
- [ ] 可选:开场 Loading 动画、真实照片后的字体微调
