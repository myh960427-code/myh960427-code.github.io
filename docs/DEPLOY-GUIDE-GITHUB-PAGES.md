# 婚礼网站 · GitHub Pages 部署指南（免费 · 无徽章 · 推 master 自动上线）

> 更新：2026-12-20 上线。GitHub Pages 为当前**主通道**（永久链接、无平台徽章、不受预览参数/过期限制）；Netlify 为备用，且**邀请函 RSVP 正式提交走 Netlify**（`https://myh960427-wedding.netlify.app/invite/`；GitHub Pages 上点 RSVP 会降级为「打开正式邀请函」跳转卡）；EdgeOne 保留作备案后大陆加速的长期方案。

## 〇、当前状态（2026-12-20 上线）

| 项 | 值 |
| --- | --- |
| 仓库 | **`https://github.com/myh960427-code/myh960427-code.github.io`**（公开仓库，由原私有仓库 `wedding` 改名而来，分支 `master`） |
| 站点地址 | **`https://myh960427-code.github.io/`**（主站）· **`https://myh960427-code.github.io/invite/`**（婚礼邀请函） |
| 部署方式 | **推 `master` 自动部署**：`.github/workflows/pages.yml`（npm ci → build，`NEXT_PUBLIC_SITE_URL=https://myh960427-code.github.io` → `actions/deploy-pages`），约 1 分钟 |
| 分享卡 | `https://myh960427-code.github.io/og.png`、`/invite-og.jpg`（微信可抓） |
| 平台徽章 | **无**（GitHub Pages 不注入任何浮窗） |
| 控制台 | 仓库 Settings → Pages；Actions 页看部署记录 |

> 为什么仓库名是 `myh960427-code.github.io`：GitHub 用户站点的仓库必须与用户名同名（`<用户名>.github.io`），站点才会挂在根路径 `/` 下。本项目所有资源路径都是根绝对路径（`/_next/…`、`/og.png`、`/invite/`），用根路径站点无需改任何代码。

## 一、日常操作：改内容 → 上线

```bash
cd d:/WEDDING
git add -A
git commit -m "更新文案/照片"
git push origin master        # 推送后自动构建部署，约 1 分钟
```

- 查看部署进度：仓库 **Actions → Deploy to GitHub Pages**（或命令行 `node .preview/gh-runs.mjs`，该脚本在本地忽略目录）。
- 回滚：`git revert` 后推送；或在 Actions 里对旧提交重跑。
- 手动触发一次部署：Actions → Deploy to GitHub Pages → Run workflow（或 API `workflow_dispatch`）。

## 二、公开仓库的隐私与安全

- 公开前已检查全部 git 历史：无 `.env*`、Token、密钥、手机号/证件号、聊天记录；`materials/` 从未入库；作者邮箱为 GitHub 隐私邮箱；历史里两个 `启动-ClaudeCode-*.bat` 只引用本机路径、不含密钥。
- **仍然有效**：`.env.deploy`（EdgeOne Token）、`.netlify/`、`.edgeone/`、`materials/` 都在 `.gitignore`，绝不提交；数据库不需要，本项目无后端。
- GitHub Actions 里的 `EDGEONE_API_TOKEN` secret 已删除（已无 workflow 使用）。
- 仓库公开意味着源码可见；文案/照片本来就是公开网页内容。如以后要改回私有：Settings → General → Danger Zone → Change visibility（但免费账号私有仓库不能用 Pages）。

## 三、免费额度

- 公开仓库的 GitHub Pages 与 Actions 免费；站点限制：仓库/站点 ≤1GB、月流量软上限 100GB（婚礼邀请函规模远远用不到）。
- GitHub Pages 使用条款禁止商业用途（电商/SaaS），个人婚礼邀请完全没问题。

## 四、与 Netlify / EdgeOne 的关系

- **GitHub Pages（主通道）**：`https://myh960427-code.github.io/invite/`，免费无徽章，推代码自动部署；邀请函的 RSVP 表单在 GitHub Pages 域名下会降级为跳转 Netlify 的链接卡。
- **Netlify（备用，RSVP 正式提交走这里）**：`https://myh960427-wedding.netlify.app/invite/`，仍在线；赴宴确认表单（Netlify Forms `wedding-rsvp`）只在 `*.netlify.app` 域名下真实提交；免费档右下角有 Netlify 注入的徽章且关不掉（见 `docs/DEPLOY-GUIDE-NETLIFY.md`）。
- **EdgeOne Makers（备案后长期方案）**：`npm run deploy`，未备案仅 3 小时预览链接；备案 + 自定义域名后大陆节点最快（见 `docs/DEPLOY-GUIDE-EDGEONE.md`）。

## 五、可自定义域名

- GitHub Pages 免费支持自定义域名 + HTTPS（仓库 Settings → Pages → Custom domain，按提示在域名注册商加 CNAME 到 `myh960427-code.github.io`）。
- 境外解析，不需要工信部备案；绑定后把 `.github/workflows/pages.yml` 里的 `NEXT_PUBLIC_SITE_URL` 改成自定义域名并推送即可。
- 想要大陆节点加速仍需备案（走 EdgeOne 方案）。
