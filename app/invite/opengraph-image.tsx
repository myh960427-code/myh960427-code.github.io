import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import path from "node:path"
import { groomName, invite, ogCopy } from "@/data/invite"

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
 * 读 1200x630 分享卡底图(由 sharp 从封面照 hero.jpg 裁出:新人脸部在上、下方留给文字);
 * 失败时返回 null(降级为纯色背景)。
 */
async function loadCover(): Promise<string | null> {
  try {
    const buf = await readFile(path.join(process.cwd(), "public/photos/wedding/og.jpg"))
    return `data:image/jpeg;base64,${buf.toString("base64")}`
  } catch {
    return null
  }
}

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
          background: "#1c1814",
          fontFamily,
        }}
      >
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            width={1200}
            height={630}
            alt=""
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 1200,
              height: 630,
              objectFit: "cover",
            }}
          />
        ) : null}

        {/*
          底部压暗,承载文字。
          注意:Satori 不支持 inset 简写(会塌成 0x0),绝对定位必须写全 top/left/width/height。
        */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            background:
              "linear-gradient(180deg, rgba(20,16,12,0.10) 0%, rgba(20,16,12,0.18) 34%, rgba(20,16,12,0.55) 55%, rgba(20,16,12,0.88) 76%, rgba(20,16,12,0.95) 100%)",
          }}
        />
        {/* 细奶油框 */}
        <div
          style={{
            position: "absolute",
            top: 26,
            left: 26,
            right: 26,
            bottom: 26,
            border: "1px solid rgba(245,239,228,0.55)",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingBottom: 56,
          }}
        >
          {/* 末尾补 paddingLeft ≈ letterSpacing,抵消字距在末字后多占的宽度,保证视觉居中 */}
          <div
            style={{
              paddingLeft: 14,
              fontSize: 20,
              letterSpacing: 14,
              fontWeight: 600,
              color: "rgb(234,219,192)",
            }}
          >
            WEDDING INVITATION
          </div>
          <div
            style={{
              marginTop: 20,
              paddingLeft: 12,
              fontSize: 76,
              letterSpacing: 12,
              fontWeight: 600,
              color: "rgb(250,246,239)",
            }}
          >
            {`${invite.bride} & ${groomName}`}
          </div>
          <div
            style={{
              marginTop: 18,
              paddingLeft: 8,
              fontSize: 30,
              letterSpacing: 8,
              fontWeight: 600,
              color: "rgb(234,219,192)",
            }}
          >
            2027.05.03 · 星期一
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
