"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * 逐项浮现容器 —— 内容统一节奏入场(默认交错 0.1s)。
 * mode="inView" 滚动进入视口才触发(默认);mode="mount" 挂载即播放,
 * 用于首屏顶部元素:距视口顶不足 viewportOnce 的 -80px 内缩边距,whileInView 永远不触发。
 */
export function Reveal({
  children,
  className,
  stagger = 0.1,
  delay = 0,
  as = "div",
  mode = "inView",
}: {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
  as?: "div" | "section" | "ul"
  mode?: "inView" | "mount"
}) {
  const MotionTag = motion[as]
  const base = {
    initial: "hidden" as const,
    variants: staggerContainer(stagger, delay),
    className: cn(className),
  }
  return mode === "mount" ? (
    <MotionTag {...base} animate="visible">
      {children}
    </MotionTag>
  ) : (
    <MotionTag {...base} whileInView="visible" viewport={viewportOnce}>
      {children}
    </MotionTag>
  )
}

/** 单个可浮现元素 */
export function RevealItem({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <motion.div variants={fadeUp} className={className}>
      {children}
    </motion.div>
  )
}
