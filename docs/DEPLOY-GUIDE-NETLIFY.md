# 婚礼网站 · Netlify 部署指南（免费档 · 微信可访问的永久链接）

> 更新：2026-12-20 上线。Netlify 为备用渠道（永久链接、微信可开，但免费档右下角有 Netlify 注入的「Powered by Netlify」徽章且免费档关不掉），同时是**邀请函 RSVP 赴宴确认的正式提交通道**：`https://myh960427-wedding.netlify.app/invite/`（表单只在 `*.netlify.app` 域名下真实提交）。**当前主通道为 GitHub Pages**：`https://myh960427-code.github.io/invite/`（无徽章、推 master 自动部署，见 `docs/DEPLOY-GUIDE-GITHUB-PAGES.md`）。

## 〇、当前状态（2026-12-20 上线）

| 项 | 值 |
| --- | --- |
| 站点 | `myh960427-wedding` · Project ID `8a148819-2377-4ad2-8fa6-2aa98de50e0d` |
| 线上地址 | **`https://myh960427-wedding.netlify.app`**（永久链接，无过期） |
| 邀请函 | `https://myh960427-wedding.netlify.app/invite/` |
| 分享卡 | `/og.png`、`/invite-og.jpg`（公开可抓，微信分享卡片正常） |
| 账号 | Netlify 账号「马宇航’s team」（GitHub 账号 `myh960427-code` 登录） |
| 部署方式 | 本机一键 `npm run deploy:netlify`（CLI 登录态存系统用户目录，不入仓库） |
| 控制台 | <https://app.netlify.com/projects/myh960427-wedding> |

## 一、日常操作：改内容 → 上线

```bash
cd d:/WEDDING
npm run deploy:netlify            # 构建 + 上传(约 1 分钟)
npm run deploy:netlify -- --skip-build   # 只重传现有 out/
```

- 首次使用前需登录一次 Netlify CLI：`npx netlify-cli login`（浏览器点 Authorize；登录态存 `%APPDATA%\netlify\Config\config.json`，**永不进仓库**）。
- 站点域名写在 `scripts/deploy-netlify.mjs` 顶部 `SITE_URL`（改域名时改这里）。
- **npm 下载慢时先开 FlClash VPN**（官方 npm 源直连慢，开 VPN 后秒级）；下载卡住就告诉用户开 VPN，不要自行换镜像。
- 回滚：控制台 Deploys 列表选旧版本重新发布。

## 二、首次配置过程（已完成，备忘）

1. `npx netlify-cli login` → 浏览器授权。
2. `npx netlify-cli sites:create --name myh960427-wedding` → 得到站点域名与 Project ID。
3. `NEXT_PUBLIC_SITE_URL=https://myh960427-wedding.netlify.app npm run build` → `npx netlify-cli deploy --prod --dir=out`。
4. **踩坑：新账号站点默认 401「Login Redirect」**——账号与站点 `sso_login: true`（新注册账号风控，公开 API 无修改端点）。解决：控制台 **Project configuration → General → Visitor access → Project visibility → Edit visibility → Public**（如提示团队默认，先点 Customize this project's visibility）。改后 `sso_login` 变 false，立即生效。
5. CLI 自动把 `.netlify/` 加入 `.gitignore`。

## 三、微信使用说明

- 微信内打开 `https://myh960427-wedding.netlify.app/invite/`：**无需参数、无过期**，直接打开。
- 微信分享卡片：og 图为公开地址（无 Cookie 门槛），可正常抓取。
- **代价**：Netlify 是境外托管，大陆访问速度有波动（实测你家网络大多 0.3 秒内，偶发 TLS 握手 8 秒+）。长期要「秒开、永不抖」仍走备案 + 自定义域名（EdgeOne 或本平台自定义域名均可，代码不用动）。

## 四、与 GitHub Pages / EdgeOne 的关系

- 主通道：GitHub Pages `https://myh960427-code.github.io/invite/`（无徽章，推 master 自动部署）。
- Netlify：备用 + **RSVP 正式提交通道** `https://myh960427-wedding.netlify.app/invite/`（赴宴确认表单 Netlify Forms `wedding-rsvp` 只在此域名下真实提交；GitHub Pages 上点击会降级为跳转本页的链接卡）。
- 备案完成后可选：① Netlify 绑定自己的域名（境外解析，无备案要求，速度同现状）；② 切回 EdgeOne Makers + 自定义域名（大陆节点，最稳）。两者部署脚本并存（`npm run deploy` / `npm run deploy:netlify`），互不影响。

## 五、安全红线

- `%APPDATA%\netlify\Config\config.json` 里的登录 Token 永不进仓库、不出现在命令行参数；`.netlify/` 已 gitignore。
- 若 Token 疑似泄露：Netlify 控制台 User settings → Applications → Personal access tokens 吊销；本机删掉 `config.json` 后重新 `npx netlify-cli login`。
