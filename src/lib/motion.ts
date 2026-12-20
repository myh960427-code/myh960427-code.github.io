import type { Transition, Variants } from "framer-motion"

/** 全站唯一缓动:expo out(与 Tailwind ease-expo 同一曲线),用于 Hero 登场与弹层 */
export const EASE = [0.22, 1, 0.36, 1] as const

/**
 * 柔和缓出(easeOutQuad):起步不冲、减速铺满整段,用于滚动入场。
 * expo out 前 20% 时间就走完约 3/4 位移,手机上显得「快且顿」,换成这条更从容。
 */
export const EASE_SOFT = [0.25, 0.46, 0.45, 0.94] as const

/** 全站仅此两种 spring:弹层(Modal / 弹入)与弹跳(图标弹出) */
export const SPRING_MODAL: Transition = { type: "spring", stiffness: 200, damping: 24 }
export const SPRING_POP: Transition = { type: "spring", stiffness: 220, damping: 18 }

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease: EASE_SOFT },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.0, ease: EASE_SOFT },
  },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.05, ease: EASE_SOFT },
  },
}

/** 内容交错:默认 0.1s */
export const staggerContainer = (stagger = 0.1, delay = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
})

export const viewportOnce = { once: true, margin: "-80px" } as const
