// 一键部署到 Netlify(免费档静态托管,微信可访问的永久链接)
// 用法: npm run deploy:netlify [-- --skip-build]
// 前置: 已登录 Netlify CLI(一次性 npx netlify-cli login;登录态存系统用户目录,不入仓库)
import { spawnSync } from "node:child_process"
import fs from "node:fs"

const SITE_URL = "https://myh960427-wedding.netlify.app" // 改站点域名时改这里
const skipBuild = process.argv.includes("--skip-build")

const quoteWin = (s) => (s.includes(" ") ? `"${s}"` : s)
const run = (cmd, args, extraEnv = {}) => {
  // Windows 下拼成命令字符串执行,避免 Node 26 spawnSync(args+shell) 的 DEP0190 警告
  const command = process.platform === "win32"
    ? `${cmd}.cmd ${args.map(quoteWin).join(" ")}`
    : `${cmd} ${args.join(" ")}`
  const r = spawnSync(command, { shell: true, stdio: "inherit", env: { ...process.env, ...extraEnv } })
  return r.status ?? 1
}

if (!skipBuild) {
  console.log(`[deploy-netlify] 构建(NEXT_PUBLIC_SITE_URL=${SITE_URL})…`)
  if (run("npm", ["run", "build"], { NEXT_PUBLIC_SITE_URL: SITE_URL }) !== 0) {
    console.error("构建失败,终止部署")
    process.exit(1)
  }
} else {
  console.log("[deploy-netlify] 跳过构建,直接上传现有 out/")
}
if (!fs.existsSync("out/index.html")) {
  console.error("out/index.html 不存在,请先构建")
  process.exit(1)
}

console.log("[deploy-netlify] 上传到 Netlify 生产环境…")
// netlify.toml 有 [build] 配置,netlify-cli deploy 会再跑一次 npm run build 覆盖 out/,
// 所以 SITE_URL 必须同样注入,否则上传的产物 og:image 回退 localhost(微信分享卡抓不到图)
if (
  run("npx", ["--yes", "netlify-cli", "deploy", "--prod", "--dir=out"], {
    NEXT_PUBLIC_SITE_URL: SITE_URL,
  }) !== 0
) {
  console.error("部署失败。若提示未登录,运行: npx netlify-cli login")
  process.exit(1)
}
console.log(`完成。线上地址: ${SITE_URL}`)
