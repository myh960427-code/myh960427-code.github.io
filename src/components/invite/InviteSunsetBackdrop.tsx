"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import { quote } from "@/data/invite"
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion"

/**
 * 引言区背景:2026-02-13 春节回家路上的夕阳短片(用户提供,已去音轨与定位元数据)。
 * - 静音、循环、自动播放,纯装饰(aria-hidden、无控件),压在文字下层;
 * - 画面四周用径向遮罩渐隐进炭黑底(遮罩作用在画面自己的盒子上,不是整个区块),
 *   整体压低不透明度并叠一层深色蒙层,保证前景文字对比度;
 * - 手机竖屏铺满(轻微裁切);宽屏按 320/568 原比例居中,不把 320px 素材放大糊成一片;
 * - 区块离开视口时暂停解码,进入视口再播,省流量与电量;
 * - prefers-reduced-motion 时只留静帧海报,不播放动态影像;视频加载前也先显示海报。
 */
export function InviteSunsetBackdrop() {
  const reduced = usePrefersReducedMotion()
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const box = boxRef.current
    const video = box?.querySelector("video")
    if (!box || !video || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.01 }
    )
    io.observe(box)
    return () => io.disconnect()
  }, [reduced])

  if (!quote.video) return null
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 select-none overflow-hidden">
      <div
        ref={boxRef}
        className="absolute inset-0 md:inset-x-auto md:left-1/2 md:aspect-[320/568] md:-translate-x-1/2"
        style={{
          WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 36%, transparent 100%)",
          maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 36%, transparent 100%)",
        }}
      >
        {reduced ? (
          <Image
            src={quote.poster}
            alt=""
            fill
            sizes="(min-width: 768px) 380px, 100vw"
            className="object-cover object-center opacity-40"
          />
        ) : (
          <video
            className="h-full w-full object-cover object-center opacity-40"
            src={quote.video}
            poster={quote.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        )}
        {/* 深色蒙层:再压一档亮度,夕阳高光不会顶到前景文字 */}
        <div className="absolute inset-0 bg-[#1c1814]/35" />
      </div>
    </div>
  )
}
