# 婚礼网站 · 部署指南 + 日常操作手册（EdgeOne Makers 国内站）

> 更新：2026-12-20 已上线（未备案过渡期）。涉及注册、实名、授权、备案的步骤需要**你本人**完成；其余已全部配置好。
>
> **2026-12-20 晚更新**：因未备案预览链接 3 小时过期 + 微信内参数易丢（401），已新增免费托管作为分享渠道。**当前主通道为 GitHub Pages**：`https://myh960427-code.github.io/invite/`（无平台徽章、推 master 自动部署，见 `docs/DEPLOY-GUIDE-GITHUB-PAGES.md`）；Netlify（`https://myh960427-wedding.netlify.app/invite/`，有免费档徽章）作备用，且 RSVP 正式提交走这里，见 `docs/DEPLOY-GUIDE-NETLIFY.md`。本指南保留作为备案 + 自定义域名后的长期方案。

## 〇、当前状态（2026-12-20 已上线）

| 项 | 值 |
| --- | --- |
| 代码仓库 | GitHub 私有仓库 `https://github.com/myh960427-code/wedding`（分支 `master`） |
| 托管平台 | 腾讯云 **EdgeOne Makers**（EdgeOne Pages 国内站） |
| 项目 | 名称 `wedding` · Project ID `makers-3rgiy6hleaux` · Zone `zone-3ytynx93t7s2` |
| 加速区域 | **中国大陆可用区**（大陆亲友访问必需） |
| 默认项目域名 | `https://wedding-sd6nrves.zh-cn.edgeone.cool`（未备案 → 直接访问返回 401） |
| 预览链接 | 带 `?eo_token=…&eo_time=…` 的 URL，**3 小时内有效**（见第三节） |
| 控制台项目页 | <https://console.cloud.tencent.com/edgeone/makers/zone-3ytynx93t7s2/makers-3rgiy6hleaux/index> |
| 站点分享卡地址 | 构建时 `NEXT_PUBLIC_SITE_URL=https://wedding-sd6nrves.zh-cn.edgeone.cool`（已注入） |
| 部署方式 | **本机一键部署** `npm run deploy`（原因见第二节） |

## 一、日常操作：改内容 → 上线（最常用）

```bash
cd d:/WEDDING
# 1. 改文案 / 照片 / 样式后，本地预览确认
npm run dev
# 2. 一键构建并上线（约 1 分钟）
npm run deploy
```

- `npm run deploy` 会：读取项目根目录 `.env.deploy` → 带 `NEXT_PUBLIC_SITE_URL` 执行 `npm run build` → 上传 `out/` 到 EdgeOne Makers 项目 `wedding`（生产环境）。
- 成功后终端会打印 **Deploy URL**（形如 `https://wedding-sd6nrves.zh-cn.edgeone.cool?eo_token=…&eo_time=…`）——这就是可分享的预览链接；同时打印 **Console URL**（控制台部署详情）。
- 只想重传现有 `out/`（不重新构建）：`npm run deploy -- --skip-build`。
- `.env.deploy`（项目根，**已被 .gitignore 忽略，绝不进仓库**）：

```ini
NEXT_PUBLIC_SITE_URL=https://wedding-sd6nrves.zh-cn.edgeone.cool
EDGEONE_API_TOKEN=你的 EdgeOne API Token
```

  Token 在控制台「EdgeOne → Makers → 设置 → API Token」创建（当前这枚：描述「wedding 婚礼网站 GitHub Actions 自动部署」，有效期至 2027-12-20；到期前在控制台新建一枚并更新 `.env.deploy` 即可）。
- 回滚：控制台项目页 →「构建部署」→ 选旧版本重新部署。
- 查看线上部署历史：控制台「构建部署」列表（每次 `npm run deploy` 产生一条记录）。

## 二、为什么没有用 GitHub Actions 自动部署

已实测两遍：GitHub Actions 的海外 runner 构建步骤全部成功，但部署步骤访问国内站接口 `pages-api.cloud.tencent.com` **稳定返回 522（超时）**，CLI 随后误报 `Invalid EDGEONE_PAGES_API_TOKEN`；同一 Token 在本机（大陆网络）调用正常（HTTP 200）。结论：**国内站部署必须从大陆网络执行**，因此采用本机 `npm run deploy`；`.github/workflows/deploy.yml` 已移除（仓库 Actions secrets 里的 `EDGEONE_API_TOKEN` 保留未删，无害）。

## 三、未备案阶段怎么分享（重要）

依据官方文档：加速区域为「中国大陆可用区」时，未备案的默认项目域名不能直接访问（401），只能用控制台生成的**预览链接**：

1. 预览链接 = 项目域名 + `?eo_token=…&eo_time=…`（每次 `npm run deploy` 输出的 Deploy URL，或控制台项目页点「预览」生成）。
2. 第一次打开时平台会种一个 3 小时有效的 Cookie 再跳到首页——**3 小时内**打开过这个链接的手机/微信可以正常浏览全部页面。
3. **3 小时过期后**：访问会 401。重新 `npm run deploy`，或在控制台项目页点「预览」按钮拿一条新链接再发给亲友。
4. 注意：未备案阶段**微信分享卡片（og:image）可能抓不到**——微信爬虫请求图片时不带预览 Cookie，会收到 401。页面本身可正常打开；分享卡片要等备案 + 自定义域名后才稳定（届时 `og:image` 地址也要改成自定义域名，见第四节）。

> 所以预览链接只适合「临时给几个人看」；要长期稳定地发到亲友群、朋友圈，必须完成下一节的备案 + 自定义域名。

## 四、备案 + 自定义域名（大陆长期访问的必经之路）

1. **域名**：已有则跳过；没有则先在腾讯云注册（约 ¥55–80/年）。
2. **备案**：腾讯云控制台 → **ICP 备案** → 按指引提交身份证件、域名等信息 → 提交管局审核（周期约 1–2 周，以管局实际为准）。
   - **备案审核本身免费**，但腾讯云要求备案账号下有「可备案云资源」之一（官方文档：<https://cloud.tencent.com/document/product/243/18908>）：包年包月 ≥3 个月的轻量应用服务器 / CVM、Serverless 云函数资源包、云开发 TCB（有效期 >6 个月）等，这些**需要付费**；或使用亲友**企业实名认证**账号下的合格服务器生成的「备案授权码」（个人账号不能生成授权码，一个授权码只能备案一个网站，被授权方可以是个人账号）。
   - EdgeOne Makers 免费版未出现在腾讯云公开的可备案资源清单里，能否直接发起备案**以 ICP 备案控制台实际提示 / 腾讯云备案客服为准**；若不能，最省事的路径是买一台满足条件的轻量服务器（或请有企业账号的亲友生成备案授权码）。
3. 备案通过后回到 Makers 控制台项目页 → **域名管理 → 添加自定义域名**：
   - 输入域名（如 `wedding.example.com`）→ 按弹窗指引在域名注册商处添加归属验证记录；
   - 配置 CNAME 记录指向平台提供的目标；
   - **HTTPS 配置 → 申请免费证书**，等待签发生效。
4. 把 `.env.deploy` 里的 `NEXT_PUBLIC_SITE_URL` 改为 `https://你的域名` → 运行 `npm run deploy` 重新构建部署（分享卡的 `og:image` 随之变为自定义域名）。
5. 用自定义域名在微信里做一遍验证：页面、动效、深浅主题、分享卡片（应显示「黄茹茹 & 马宇航」+ 照片底图，邀请函同理）。

## 五、常见问题

- **打开返回 401**：预览链接过期（3 小时）或直接访问了未备案的默认域名 → 重新点「预览」/`npm run deploy`，或完成备案。
- **`npm run deploy` 提示缺少 EDGEONE_API_TOKEN**：检查项目根目录 `.env.deploy` 是否存在且含该行。
- **部署报 `Invalid EDGEONE_PAGES_API_TOKEN`**：先确认本机网络能访问 `https://pages-api.cloud.tencent.com`；仍报错则控制台重建 Token 更新 `.env.deploy`。
- **构建失败**：看终端报错；本地 `npm run build` 可先复现（常见原因：Node 版本过低，需 ≥ 20.9）。
- **分享卡图片不显示**：见第三节（未备案阶段属预期）；备案后用自定义域名重新部署再试。
- **微信打开提示「已停止访问该网页」**：通常与域名未备案有关，备案 + 自定义域名后一般恢复，以实测为准。
- **电脑上 `npx edgeone` 首次较慢**：属正常（下载 CLI 包）。

## 六、安全红线（长期有效）

- 任何 `.env*` 文件、Token、密钥不得提交 Git（`.env.deploy` 已在 `.gitignore`；`.edgeone/` 本地状态也已忽略）。
- `materials/` 私人素材永远不进仓库、不上线。
- 隐私敏感内容不得写入任何文档或提交信息。
- 推送前用 `git status --short` 自查改动范围。
- Token 若疑似泄露：控制台「设置 → API Token」删除重建，并更新本机 `.env.deploy`。

## 七、关键地址备忘

- 仓库：<https://github.com/myh960427-code/wedding>
- 控制台项目页：<https://console.cloud.tencent.com/edgeone/makers/zone-3ytynx93t7s2/makers-3rgiy6hleaux/index>
- 域名管理：<https://console.cloud.tencent.com/edgeone/makers/zone-3ytynx93t7s2/makers-3rgiy6hleaux/domain>
- API Token 管理：<https://console.cloud.tencent.com/edgeone/makers/zone-3ytynx93t7s2?tab=settings>
- 文档依据：<https://edgeone.cloud.tencent.com/pages/document/162936635171454976>
