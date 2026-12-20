"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/**
 * 滚动视差包装 —— Apple 式:背景元素随滚动以不同速度移动。
 * 仅在桌面端(≥768px)启用;移动端与 SSR 默认静态渲染,
 * 减少滚动时的逐帧计算,手机滚动更顺滑。
 * 系统开启「减少动态」时同样退化为静态布局。
 */
export function Parallax({
  children,
  speed = 0.2,
  className,
}: {
  children: ReactNode
  speed?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], [speed * 160, -speed * 160])

  return (
    <div ref={ref} className={cn("relative", className)}>
      {reduced || !enabled ? children : <motion.div style={{ y }}>{children}</motion.div>}
    </div>
  )
}
