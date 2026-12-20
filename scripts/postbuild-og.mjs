// postbuild 脚本:在 `next build` 成功后由 npm 自动执行(package.json 的 postbuild)。
// 把构建期由 app/opengraph-image.tsx 与 app/invite/opengraph-image.tsx 生成的
// 无扩展名 OG 分享图,转成带扩展名的静态文件并写回 out/:
//   out/opengraph-image(PNG, 主页)            → out/og.png
//   out/invite/opengraph-image(PNG 1MB, 照片底) → out/invite-og.jpg(sharp 转 JPEG, 体积小)
// 原因:静态托管平台(EdgeOne Pages 等)按扩展名定 Content-Type,微信分享卡抓取
// 要求明确可识别的图片格式;无扩展名文件会被当 application/octet-stream 而失败。
import fs from "node:fs"
import path from "node:path"

const out = "out"
const mainSrc = path.join(out, "opengraph-image")
const inviteSrc = path.join(out, "invite", "opengraph-image")

if (fs.existsSync(mainSrc)) {
  fs.copyFileSync(mainSrc, path.join(out, "og.png"))
  fs.rmSync(mainSrc)
  console.log("[postbuild-og] out/og.png <- opengraph-image")
} else {
  console.warn("[postbuild-og] 未找到 out/opengraph-image,跳过主页分享卡")
}

if (fs.existsSync(inviteSrc)) {
  try {
    const { default: sharp } = await import("sharp")
    await sharp(inviteSrc).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(out, "invite-og.jpg"))
    fs.rmSync(inviteSrc)
    console.log("[postbuild-og] out/invite-og.jpg <- invite/opengraph-image (JPEG q82)")
  } catch (err) {
    // sharp 不可用时降级:直接复制 PNG 字节;浏览器/微信按文件头识别图片,仍能正常显示
    fs.copyFileSync(inviteSrc, path.join(out, "invite-og.jpg"))
    console.warn("[postbuild-og] sharp 不可用,降级为直接复制 PNG:", err?.message ?? err)
  }
} else {
  console.warn("[postbuild-og] 未找到 out/invite/opengraph-image,跳过邀请函分享卡")
}
