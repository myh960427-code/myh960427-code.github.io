import {
  gallery,
  groomName,
  invitation,
  invite,
  shareCopy,
  venue,
  weddingDotted,
  weddingWeekday,
} from "@/data/invite"

/**
 * 画布生成分享海报(1080×1920,JPEG dataURL):
 * - 只用站内现有婚纱照(gallery[0] 逆光额头相抵那张)与站内二维码图片,不绘制任何虚构人物;
 * - 字体与页面一致:先按海报用到的字调用 document.fonts.load 加载 Noto Serif SC 子集,
 *   再读取 .font-display-cn 的计算字体栈(Canvas 不认 Tailwind 类);
 * - 不依赖第三方库,不发起外部请求;canvas 导出会自然去掉原图元数据。
 */

export interface SharePosterOptions {
  /** 站内二维码图片地址(按当前域名选择,见 shareTargetFor) */
  qrSrc: string
  /** 可选的字体栈覆盖(测试/复用);默认取页面 .font-display-cn 的计算值 */
  fontFamily?: string
}

const W = 1080
const H = 1920

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = "async"
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`图片加载失败:${src}`))
    img.src = src
  })
}

/** 页面里 .font-display-cn 的实际字体栈(含 CSS 变量解析结果) */
function resolveDisplayFont(): string {
  const root = document.querySelector<HTMLElement>(".invite-root")
  const probe = root?.querySelector<HTMLElement>(".font-display-cn") ?? root
  const stack = probe ? getComputedStyle(probe).fontFamily : ""
  return stack && stack !== "serif" ? stack : '"Noto Serif SC", "Songti SC", "STSong", serif'
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.arcTo(x + w, y, x + w, y + h, rr)
  ctx.arcTo(x + w, y + h, x, y + h, rr)
  ctx.arcTo(x, y + h, x, y, rr)
  ctx.arcTo(x, y, x + w, y, rr)
  ctx.closePath()
}

/** 按固定字距居中画一行字,返回总宽(不用 ctx.letterSpacing,老 WebView 也一致) */
function drawTracked(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  tracking: number
): number {
  const chars = Array.from(text)
  const widths = chars.map((c) => ctx.measureText(c).width)
  const total = widths.reduce((a, b) => a + b, 0) + tracking * Math.max(0, chars.length - 1)
  let x = centerX - total / 2
  const prevAlign = ctx.textAlign
  ctx.textAlign = "left"
  chars.forEach((c, i) => {
    ctx.fillText(c, x, y)
    x += widths[i] + tracking
  })
  ctx.textAlign = prevAlign
  return total
}

export async function renderSharePoster({ qrSrc, fontFamily }: SharePosterOptions): Promise<string> {
  const font = fontFamily ?? resolveDisplayFont()
  const photo = gallery[0]
  const [photoImg, qrImg] = await Promise.all([loadImage(photo.src), loadImage(qrSrc)])

  /* 先把海报用到的字在字体子集里加载好,避免 Canvas 用回退字体画出前后不一致的字形 */
  if (typeof document !== "undefined" && document.fonts?.load) {
    const sample = [
      groomName,
      invite.bride,
      "婚礼邀请函",
      "囍",
      invitation.coverTitle,
      weddingDotted,
      weddingWeekday,
      venue.city,
      venue.name,
      shareCopy.posterQrCaption,
      "WEDDING INVITATION · & 0123456789.",
    ].join("")
    try {
      await Promise.all([
        document.fonts.load(`600 66px ${font}`, sample),
        document.fonts.load(`500 26px ${font}`, sample),
      ])
      await document.fonts.ready
    } catch {
      /* 字体加载失败时退回系统衬线,不阻断海报生成 */
    }
  }

  const canvas = document.createElement("canvas")
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("Canvas 不可用")

  const drawOrnament = (cx: number, y: number) => {
    ctx.save()
    ctx.strokeStyle = "#c9b48d"
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(cx - 76, y)
    ctx.lineTo(cx - 14, y)
    ctx.moveTo(cx + 14, y)
    ctx.lineTo(cx + 76, y)
    ctx.stroke()
    ctx.fillStyle = "#b79a6c"
    ctx.translate(cx, y)
    ctx.rotate(Math.PI / 4)
    ctx.fillRect(-4.5, -4.5, 9, 9)
    ctx.restore()
  }

  /* 小面积喜庆红色印章:囍 */
  const drawSeal = (x: number, y: number, size: number) => {
    ctx.save()
    roundRectPath(ctx, x, y, size, size, size * 0.1)
    ctx.fillStyle = "#a3372c"
    ctx.fill()
    const pad = Math.round(size * 0.09)
    ctx.strokeStyle = "rgba(250,246,239,0.72)"
    ctx.lineWidth = 1.5
    ctx.strokeRect(x + pad, y + pad, size - pad * 2, size - pad * 2)
    ctx.fillStyle = "#faf6ef"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.font = `600 ${Math.round(size * 0.56)}px ${font}`
    ctx.fillText("囍", x + size / 2, y + size / 2 + 1)
    ctx.restore()
  }

  /* 1 · 奶油底 + 香槟金细线框 */
  ctx.fillStyle = "#faf6ef"
  ctx.fillRect(0, 0, W, H)
  ctx.strokeStyle = "#c9b48d"
  ctx.lineWidth = 1.5
  ctx.strokeRect(34, 34, W - 68, H - 68)
  ctx.strokeStyle = "rgba(201,180,141,0.45)"
  ctx.lineWidth = 1
  ctx.strokeRect(46, 46, W - 92, H - 92)

  /* 2 · 顶部小标 */
  ctx.textBaseline = "middle"
  ctx.fillStyle = "#8a6a3e"
  ctx.font = `600 21px ${font}`
  drawTracked(ctx, "WEDDING INVITATION", W / 2, 108, 11)
  ctx.font = `600 23px ${font}`
  drawTracked(ctx, "婚礼邀请函", W / 2, 152, 14)

  /* 3 · 主照片:按原图等比裁切,窗口偏上保住人物脸部与手捧花 */
  const px = 72
  const py = 198
  const pw = W - 144
  const ph = 932
  const srcW = photoImg.naturalWidth
  const srcH = photoImg.naturalHeight
  const cropH = Math.min(srcH, Math.round((srcW * ph) / pw))
  const cropY = Math.min(Math.max(0, srcH - cropH), Math.round(srcH * 0.18))
  ctx.save()
  roundRectPath(ctx, px, py, pw, ph, 6)
  ctx.clip()
  ctx.fillStyle = "#ece4d6"
  ctx.fillRect(px, py, pw, ph)
  ctx.drawImage(photoImg, 0, cropY, srcW, cropH, px, py, pw, ph)
  ctx.restore()

  /* 4 · 姓名(与分享标题一致:新郎在前)+ 红印章 */
  ctx.fillStyle = "#221e1a"
  ctx.textBaseline = "middle"
  ctx.font = `600 66px ${font}`
  drawTracked(ctx, `${groomName} & ${invite.bride}`, W / 2, 1222, 8)
  drawSeal(W - 72 - 82, 1180, 82)

  /* 5 · 主题句 + 装饰线 + 婚期与地点 */
  ctx.fillStyle = "#8a6a3e"
  ctx.font = `600 26px ${font}`
  drawTracked(ctx, invitation.coverTitle, W / 2, 1292, 9)
  drawOrnament(W / 2, 1344)
  ctx.fillStyle = "#221e1a"
  ctx.font = `600 38px ${font}`
  drawTracked(ctx, `${weddingDotted} · ${weddingWeekday}`, W / 2, 1412, 5)
  ctx.fillStyle = "#6b6152"
  ctx.font = `500 26px ${font}`
  drawTracked(ctx, `${venue.city} · ${venue.name}`, W / 2, 1468, 3)

  /* 6 · 二维码卡片(白底托住二维码自带的 4 模块静区) */
  const qrSize = 205
  const qrX = Math.round((W - qrSize) / 2)
  const qrY = 1528
  ctx.save()
  ctx.fillStyle = "#ffffff"
  ctx.strokeStyle = "#e3d9c8"
  ctx.lineWidth = 1.5
  roundRectPath(ctx, qrX - 12, qrY - 12, qrSize + 24, qrSize + 24, 10)
  ctx.fill()
  ctx.stroke()
  ctx.restore()
  const prevSmoothing = ctx.imageSmoothingEnabled
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = "high"
  ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize)
  ctx.imageSmoothingEnabled = prevSmoothing

  /* 7 · 二维码说明 */
  ctx.fillStyle = "#6b6152"
  ctx.font = `500 23px ${font}`
  drawTracked(ctx, shareCopy.posterQrCaption, W / 2, 1798, 4)

  return canvas.toDataURL("image/jpeg", 0.92)
}
