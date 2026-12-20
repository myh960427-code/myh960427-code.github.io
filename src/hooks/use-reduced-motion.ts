"use client"

import { useEffect, useState } from "react"

/**
 * 是否开启系统「减少动态」。
 *
 * 不用 framer 的 useReducedMotion():它在客户端首次渲染时就读取 matchMedia,
 * 而 SSR 时恒为 false —— 一旦渲染结果依赖它(initial / style),开启减少动态的用户
 * 就会水合不一致。这里与 useMediaQuery 同一思路:首屏两端都返回 false,挂载后再同步。
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  return reduced
}
