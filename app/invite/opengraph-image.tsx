import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import path from "node:path"
import {
  groomName,
  invitation,
  invite,
  ogCopy,
  venue,
  weddingDotted,
  weddingWeekday,
} from "@/data/invite"

export const alt = ogCopy.title
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
/** output: export 要求显式声明:分享卡在构建期生成,不依赖运行时 */
export const dynamic = "force-static"

/**
 * 读取本地化字体:Noto Serif SC 600 全量 woff(从 Google Fonts 下载后入库,
 * 见 src/fonts/)。部署平台的构建环境访问不了 Google Fonts,分享卡不再联网取字体。
 * 全量字体意味着改姓名、改日期后也不需要重新生成子集。失败时返回 null(降级)。
 */
async function loadOgFont(): Promise<ArrayBuffer | null> {
  try {
    const buf = await readFile(path.join(process.cwd(), "src/fonts/NotoSerifSC-600.woff"))
    return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer
  } catch {
    return null
  }
}

/**
 * 读 1200x630 分享卡底图(由 sharp 从封面照 hero.jpg 裁出:拱门前的婚纱照,
 * 新人脸部居中偏上,上方留给小标签、下方留给奶油文字带)。失败时返回 null(降级为纯色背景)。
 */
async function loadCover(): Promise<string | null> {
  try {
    const buf = await readFile(path.join(process.cwd(), "public/photos/wedding/og.jpg"))
    return `data:image/jpeg;base64,${buf.toString("base64")}`
  } catch {
    return null
  }
}

/**
 * 邀请函微信/OG 分享封面(1200×630,2026-12-26 改版):
 * 上半是现有婚纱照(拱门前的婚纱照,温暖大气),下半是奶油文字带:
 * 新郎 & 新娘(与分享标题一致,新郎在前)、主题句、婚期与城市,右侧一枚小面积红色「囍」印章。
 * 注意:Satori 不支持 inset 简写(会塌成 0x0),绝对定位必须写全 top/left/width/height。
 */
export default async function InviteOpengraphImage() {
  const [font, cover] = await Promise.all([loadOgFont(), loadCover()])
  const fontFamily = font ? "NotoSerifOG" : undefined

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#faf6ef",
          fontFamily,
        }}
      >
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            width={1200}
            height={424}
            alt=""
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 1200,
              height: 424,
              objectFit: "cover",
              objectPosition: "50% 45%",
            }}
          />
        ) : null}

        {/* 相片左上角小标签:奶油底 + 香槟金描边 + 古铜字 */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 30,
            height: 38,
            display: "flex",
            alignItems: "center",
            paddingLeft: 22,
            paddingRight: 13,
            background: "rgba(250,246,239,0.92)",
            border: "1px solid rgba(201,180,141,0.75)",
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: 8,
            lineHeight: 1,
            color: "#8a6a3e",
          }}
        >
          WEDDING INVITATION
        </div>

        {/* 奶油文字带 + 顶部香槟金细线 */}
        <div
          style={{
            position: "absolute",
            top: 424,
            left: 0,
            width: 1200,
            height: 206,
            background: "#faf6ef",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 424,
            left: 0,
            width: 1200,
            height: 2,
            background: "#c9b48d",
          }}
        />

        {/* 左侧文字:姓名(新郎在前,与分享标题一致)/ 主题句 / 婚期与城市 */}
        <div
          style={{
            position: "absolute",
            top: 452,
            left: 56,
            width: 900,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 58,
              fontWeight: 600,
              letterSpacing: 8,
              lineHeight: 1.1,
              color: "#221e1a",
            }}
          >
            {`${groomName} & ${invite.bride}`}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 13,
              fontSize: 21,
              fontWeight: 600,
              letterSpacing: 7,
              lineHeight: 1.2,
              color: "#8a6a3e",
            }}
          >
            {invitation.coverTitle}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 9,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: 5,
              lineHeight: 1.2,
              color: "#6b6152",
            }}
          >
            {`${weddingDotted} · ${weddingWeekday} · ${venue.city}`}
          </div>
        </div>

        {/* 右侧小面积喜庆红色印章:囍 */}
        <div
          style={{
            position: "absolute",
            top: 481,
            left: 1052,
            width: 92,
            height: 92,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#a3372c",
            borderRadius: 9,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 7,
              left: 7,
              width: 76,
              height: 76,
              border: "1.5px solid rgba(250,246,239,0.72)",
              borderRadius: 4,
            }}
          />
          <div
            style={{
              display: "flex",
              marginTop: 3,
              fontSize: 52,
              fontWeight: 600,
              lineHeight: 1,
              color: "#faf6ef",
            }}
          >
            囍
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      ...(font
        ? {
            fonts: [
              { name: "NotoSerifOG", data: font, style: "normal" as const, weight: 600 as const },
            ],
          }
        : {}),
    }
  )
}
