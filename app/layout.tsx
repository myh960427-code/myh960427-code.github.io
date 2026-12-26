import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { ThemeProvider } from "@/components/layout/ThemeProvider"
import "./globals.css"

/* 字体:原为 next/font/google(Playfair Display + Noto Serif SC)。
   部署平台构建环境访问不了 Google Fonts,已整体本地化:
   woff2 与 @font-face 规则在 app/fonts.css(见 .preview/vendor-fonts.mjs),
   --font-playfair / --font-noto-serif-sc 在 globals.css 的 :root 里。 */

/* 部署时设置 NEXT_PUBLIC_SITE_URL(如 https://wedding.example.com),微信分享卡才能拿到绝对地址。
   用 || 而非 ??:CI 中未配置该变量时环境变量为空字符串,空串也要回退默认值而不是让 new URL("") 抛错 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "见字如面",
  description: "有一封信,写了很多年,等你拆开。",
  openGraph: {
    title: "见字如面",
    description: "有一封信,写了很多年,等你拆开。",
    type: "website",
    locale: "zh_CN",
    /* 分享卡:postbuild 阶段由 /opengraph-image 转出的带扩展名静态图(微信抓取按扩展名识别) */
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "见字如面" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "见字如面",
    description: "有一封信,写了很多年,等你拆开。",
    images: ["/og.png"],
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  /* iOS Safari / 微信内置浏览器:允许内容顶到刘海与圆角屏幕边缘,由页面自行留安全区 */
  viewportFit: "cover",
  /* 状态栏颜色跟随系统明暗:浅色取邀请函奶油底,深色取主站炭黑 */
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6ef" },
    { media: "(prefers-color-scheme: dark)", color: "#171411" },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="min-h-dvh">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
