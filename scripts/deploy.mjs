// 一键部署:构建静态站点 → 上传 out/ 到 EdgeOne Makers(项目 wedding · 中国大陆可用区 · 生产环境)
// 用法:npm run deploy(可加 -- --skip-build 跳过构建,直接上传现有 out/)
// 配置:项目根目录 .env.deploy(已在 .gitignore 中,绝不进仓库):
//   NEXT_PUBLIC_SITE_URL=https://你的站点域名
//   EDGEONE_API_TOKEN=在 EdgeOne Makers 控制台「设置 → API Token」创建的 Token
// 为什么不用 GitHub Actions:其海外 runner 访问国内接口 pages-api.cloud.tencent.com 返回 522,
//   CLI 无法连通;因此部署需在本机(大陆网络)执行。详见 docs/DEPLOY-GUIDE-EDGEONE.md
import fs from "node:fs"
import path from "node:path"
import { spawnSync } from "node:child_process"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const envFile = path.join(root, ".env.deploy")

// 解析 .env.deploy(KEY=VALUE 每行一条,忽略空行与 # 注释,去掉首尾引号)
const fileEnv = {}
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    if (/^\s*(#|$)/.test(line)) continue
    const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/.exec(line)
    if (m) fileEnv[m[1]] = m[2].replace(/^["']|["']$/g, "")
  }
}

const token = process.env.EDGEONE_API_TOKEN || fileEnv.EDGEONE_API_TOKEN
if (!token) {
  console.error(
    "[deploy] 缺少 EDGEONE_API_TOKEN:请在项目根目录创建 .env.deploy 并写入\n" +
    "  EDGEONE_API_TOKEN=你的 Token\n" +
    "(或设置同名环境变量)。"
  )
  process.exit(1)
}
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || fileEnv.NEXT_PUBLIC_SITE_URL || ""
if (!siteUrl || siteUrl.includes("localhost")) {
  console.warn("[deploy] ⚠ NEXT_PUBLIC_SITE_URL 未配置或为 localhost,微信分享卡 og:image 将指向本地地址")
}

const isWin = process.platform === "win32"
const quoteWin = (a) => (/[\s"]/.test(a) ? `"${a.replace(/"/g, '\\"')}"` : a)
const run = (cmd, args, opts = {}) => {
  // Windows 上执行 .cmd 需要经过 shell:把命令与参数拼成一条字符串再交给 shell
  // (不把 args 数组和 shell:true 混用,避免 Node 的 DEP0190 弃用警告)
  const r = isWin
    ? spawnSync(`${cmd}.cmd ${args.map(quoteWin).join(" ")}`, { cwd: root, stdio: "inherit", shell: true, ...opts })
    : spawnSync(cmd, args, { cwd: root, stdio: "inherit", ...opts })
  if (r.error) {
    console.error(`[deploy] 执行 ${cmd} 失败:`, r.error.message)
    process.exit(1)
  }
  if (r.status !== 0) process.exit(r.status ?? 1)
}

if (!process.argv.includes("--skip-build")) {
  console.log(`[deploy] 1/2 构建静态站点(NEXT_PUBLIC_SITE_URL=${siteUrl || "未设置"})`)
  run("npm", ["run", "build"], { env: { ...process.env, NEXT_PUBLIC_SITE_URL: siteUrl } })
} else {
  console.log("[deploy] 1/2 跳过构建(--skip-build),直接使用现有 out/")
}

if (!fs.existsSync(path.join(root, "out", "index.html"))) {
  console.error("[deploy] 未找到 out/index.html,请先完整构建(或去掉 --skip-build)")
  process.exit(1)
}

// Token 通过环境变量 EDGEONE_PAGES_API_TOKEN 传给 CLI(避免出现在命令行参数里);
// EDGEONE_PAGES_API_REGION=china 明确走国内站接口,跳过 CLI 的自动区域探测
console.log("[deploy] 2/2 上传 out/ 到 EdgeOne Makers(项目 wedding · 中国大陆可用区 · 生产)")
run(
  "npx",
  ["--yes", "edgeone", "makers", "deploy", "./out", "-n", "wedding", "-a", "chinese-mainland", "-e", "production", "--json"],
  { env: { ...process.env, EDGEONE_PAGES_API_TOKEN: token, EDGEONE_PAGES_API_REGION: "china" } }
)
console.log(
  "[deploy] 完成。上面输出的 Deploy URL 即当前预览链接(3 小时内有效);\n" +
  "  到期后重新运行 npm run deploy 或在控制台项目页点「预览」可刷新链接。"
)
