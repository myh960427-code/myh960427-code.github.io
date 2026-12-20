"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { Heart } from "lucide-react"
import { ThemeToggle } from "./ThemeToggle"
import { MusicToggle } from "./MusicToggle"
import { site, sections } from "@/data/site"
import { cn } from "@/lib/utils"

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

/**
 * 毛玻璃顶栏 + 滚动进度条。
 * 初始透明,滚动后浮现磨砂玻璃(glass-bar)并淡入章节锚点。
 */
export function Navbar() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>("hero")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  /* 当前章节高亮:与 SectionDots 同一判定带 */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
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

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* 滚动进度条 */}
      <motion.div
        style={{ scaleX: progress }}
        className="h-[2px] origin-left bg-gold-fill"
      />

      <div
        className={cn(
          "transition-[background-color,border-color,backdrop-filter] duration-base ease-expo",
          scrolled ? "glass-bar" : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:px-8">
          {/* 品牌 */}
          <a
            href="#hero"
            className={cn(
              "flex items-center gap-2 rounded-pill py-1 text-sm font-medium tracking-wide text-foreground transition-colors duration-fast ease-expo hover:text-gold-ink",
              FOCUS_RING
            )}
          >
            <Heart className="h-4 w-4 fill-primary text-primary" strokeWidth={1.5} />
            <span>
              {site.me} &amp; {site.you}
            </span>
          </a>

          {/* 桌面锚点导航:未滚动时隐藏,滚动后淡入并高亮当前章节 */}
          <nav
            className={cn(
              "hidden items-center gap-1 transition-opacity duration-fast ease-expo md:flex",
              scrolled ? "opacity-100" : "invisible opacity-0"
            )}
            aria-label="页面导航"
          >
            {sections.map((s) => {
              const isActive = active === s.id
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "rounded-pill px-3 py-1.5 text-xs transition-colors duration-fast ease-expo",
                    isActive
                      ? "bg-muted/60 text-foreground"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                    FOCUS_RING
                  )}
                >
                  {s.label}
                </a>
              )
            })}
          </nav>

          {/* 右侧控件:背景音乐(配置曲目后才出现)+ 主题切换 */}
          <div className="flex items-center gap-2">
            <MusicToggle />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
