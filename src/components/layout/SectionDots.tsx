"use client"

import { useEffect, useState } from "react"
import { sections } from "@/data/site"
import { cn } from "@/lib/utils"

/**
 * 右侧章节圆点导航 —— 当前章节金色高亮,
 * 悬停 / 键盘聚焦显示章节名,点击平滑滚动。
 */
export function SectionDots() {
  const [active, setActive] = useState<string>("hero")
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav
      aria-label="章节导航"
      className={cn(
        "fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-0.5 transition-opacity duration-base ease-expo lg:flex",
        visible ? "opacity-100" : "pointer-events-none invisible opacity-0"
      )}
    >
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-label={s.label}
          aria-current={active === s.id ? "location" : undefined}
          className="group relative flex h-6 w-6 items-center justify-center rounded-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span
            className={cn(
              "glass-chrome pointer-events-none absolute right-7 whitespace-nowrap rounded-pill px-3 py-1.5 text-xs text-muted-foreground opacity-0 transition-opacity duration-fast ease-expo group-hover:opacity-100 group-focus-visible:opacity-100",
              active === s.id && "text-gold-ink"
            )}
          >
            {s.label}
          </span>
          <span
            className={cn(
              "block rounded-pill transition-all duration-base ease-expo",
              // 激活 / 未激活圆点都保证与纸面 ≥ 3:1(WCAG 1.4.11 非文字对比度)
              active === s.id
                ? "h-7 w-1.5 bg-gold-ink"
                : "h-1.5 w-1.5 bg-muted-foreground/75 group-hover:bg-muted-foreground"
            )}
          />
        </a>
      ))}
    </nav>
  )
}
