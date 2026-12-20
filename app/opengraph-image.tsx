import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import path from "node:path"

export const alt = "见字如面 —— 有一封信,写了很多年,等你拆开。"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
/** output: export 要求显式声明:分享卡在构建期生成,不依赖运行时 */
export const dynamic = "force-static"

/**
 * 读取本地化字体:Noto Serif SC 600 全量 woff(从 Google Fonts 下载后入库,
 * 见 src/fonts/)。部署平台的构建环境访问不了 Google Fonts,分享卡不再联网取字体。
 * 失败时返回 null(降级为纯色背景 + 拉丁眉题)。
 */
async function loadOgFont(): Promise<ArrayBuffer | null> {
  try {
    const buf = await readFile(path.join(process.cwd(), "src/fonts/NotoSerifSC-600.woff"))
    return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer
  } catch {
    return null
  }
}

const GOLD_INK = "rgb(140, 78, 23)"
const INK_MUTED = "rgb(112, 101, 92)"

export default async function OpengraphImage() {
  const font = await loadOgFont()
  const fontFamily = font ? "NotoSerifOG" : undefined

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "linear-gradient(160deg, hsl(42 40% 98%), hsl(38 36% 94%))",
          fontFamily,
        }}
      >
        {/* 弥散金光 */}
        <div
          style={{
            position: "absolute",
            left: -180,
            top: -240,
            width: 760,
            height: 760,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(233, 168, 20, 0.26), rgba(233, 168, 20, 0) 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -200,
            bottom: -260,
            width: 760,
            height: 760,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(233, 168, 20, 0.22), rgba(233, 168, 20, 0) 65%)",
          }}
        />
        {/* 细金框 */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            right: 28,
            bottom: 28,
            border: "1px solid rgba(140, 78, 23, 0.30)",
            borderRadius: 24,
          }}
        />

        {font ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ fontSize: 22, letterSpacing: 9, color: GOLD_INK, fontWeight: 600 }}>
              A LETTER FOR YOU
            </div>
            <div
              style={{
                marginTop: 34,
                paddingLeft: 20,
                fontSize: 168,
                letterSpacing: 20,
                fontWeight: 600,
                color: GOLD_INK,
              }}
            >
              见字如面
            </div>
            <div style={{ marginTop: 38, fontSize: 26, color: INK_MUTED, fontWeight: 600 }}>
              —— 写于 2027 年 3 月 · 我
            </div>
          </div>
        ) : (
          /* 离线构建降级:无中文字体时只保留拉丁眉题与金框 */
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ fontSize: 28, letterSpacing: 12, color: GOLD_INK, fontWeight: 600 }}>
              A LETTER FOR YOU
            </div>
          </div>
        )}

        {/* 蜡封爱心 */}
        <div
          style={{
            position: "absolute",
            right: 92,
            bottom: 84,
            width: 68,
            height: 68,
            borderRadius: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(120deg, hsl(42 95% 60%), hsl(38 92% 50%) 50%, hsl(32 84% 42%))",
          }}
        >
          <div style={{ position: "relative", display: "flex", width: 26, height: 24 }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 14, height: 14, borderRadius: 9999, background: "rgb(36, 25, 18)" }} />
            <div style={{ position: "absolute", right: 0, top: 0, width: 14, height: 14, borderRadius: 9999, background: "rgb(36, 25, 18)" }} />
            <div style={{ position: "absolute", left: 5, top: 5, width: 16, height: 16, borderRadius: 4, background: "rgb(36, 25, 18)", transform: "rotate(45deg)" }} />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      ...(font
        ? { fonts: [{ name: "NotoSerifOG", data: font, style: "normal" as const, weight: 600 as const }] }
        : {}),
    }
  )
}
