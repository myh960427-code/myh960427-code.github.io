"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import { ChevronDown, MailOpen } from "lucide-react"
import { GlowOrb } from "@/components/effects/GlowOrb"
import { SparkleField } from "@/components/effects/SparkleField"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { hero, site } from "@/data/site"
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion"
import { daysSince, todayYMD } from "@/lib/dates"
import { EASE_SOFT } from "@/lib/motion"
import { cn } from "@/lib/utils"

/* ============================================================
   Hero 首页 —— Hero UI 规范 v1.0
   一封信的开场:见字如面
   图层:L0 纸面 → L0.5 胶片记忆(素材到位后启用)→ L1 光晕
        → L2 星尘 → L3 内容 → 落款 / 滚动提示
   ============================================================ */

/** 订阅媒体查询(挂载后生效,避免水合不一致) */
function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatches(mq.matches)
    onChange()
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [query])
  return matches
}

/** 实时相识天数(挂载后计算;每 60s 刷新,跨零点自动更新。与「朝夕」共用同一套本地日历日算法) */
function useTogetherDays(startDate: string) {
  const [days, setDays] = useState<number | null>(null)
  useEffect(() => {
    const update = () => setDays(daysSince(startDate, todayYMD()))
    update()
    const timer = setInterval(update, 60_000)
    return () => clearInterval(timer)
  }, [startDate])
  return days
}

/**
 * 受控平滑滚动(1100ms easeInOutCubic):起步柔、中段顺、落地轻;
 * 用户触摸或滚轮打断时立即交还控制权;减少动态时直接跳转。
 */
function smoothScrollTo(target: HTMLElement, duration = 1100) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const startY = window.scrollY
  const targetY = target.getBoundingClientRect().top + startY
  if (reduce) {
    window.scrollTo(0, targetY)
    return
  }
  // 临时关闭 CSS 平滑滚动,避免与逐帧滚动互相打架
  const html = document.documentElement
  const prev = html.style.scrollBehavior
  html.style.scrollBehavior = "auto"
  const t0 = performance.now()
  let raf = 0
  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  const stop = () => {
    cancelAnimationFrame(raf)
    html.style.scrollBehavior = prev
    window.removeEventListener("wheel", stop)
    window.removeEventListener("touchstart", stop)
  }
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / duration)
    window.scrollTo(0, startY + (targetY - startY) * easeInOutCubic(p))
    if (p < 1) raf = requestAnimationFrame(step)
    else stop()
  }
  window.addEventListener("wheel", stop, { passive: true })
  window.addEventListener("touchstart", stop, { passive: true })
  raf = requestAnimationFrame(step)
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const isDesktop = useMediaQuery("(min-width: 768px)")
  const days = useTogetherDays(site.anniversary)

  /* ---------- 状态:呼吸金光 / P.S. 第二钩子 ---------- */
  const [breathing, setBreathing] = useState(false)
  const [showPs, setShowPs] = useState(false)
  const interactedRef = useRef(false)
  const lastScrollAt = useRef(0)

  /* 首次交互(滚动 / 点击 / 触摸 / 按键):停止呼吸金光;指针移动仅取消 P.S. 计时 */
  useEffect(() => {
    let breathTimer: ReturnType<typeof setTimeout> | undefined
    if (!reduced) {
      breathTimer = setTimeout(() => {
        if (!interactedRef.current) setBreathing(true)
      }, 1500)
    }
    const stopBreath = () => {
      if (breathTimer) {
        clearTimeout(breathTimer)
        breathTimer = undefined
      }
      setBreathing(false)
    }
    const markInteracted = () => {
      interactedRef.current = true
    }
    const stopEvents = ["scroll", "pointerdown", "touchstart", "keydown"] as const
    stopEvents.forEach((e) => window.addEventListener(e, stopBreath, { passive: true }))
    stopEvents.forEach((e) => window.addEventListener(e, markInteracted, { passive: true }))
    window.addEventListener("pointermove", markInteracted, { passive: true })
    return () => {
      if (breathTimer) clearTimeout(breathTimer)
      stopEvents.forEach((e) => window.removeEventListener(e, stopBreath))
      stopEvents.forEach((e) => window.removeEventListener(e, markInteracted))
      window.removeEventListener("pointermove", markInteracted)
    }
  }, [reduced])

  /* P.S. 第二钩子:空闲 8s 后出现;任何交互都会取消;减少动态时 1.8s 后纯淡入 */
  useEffect(() => {
    if (!hero.postscript) return
    if (reduced) {
      const t = setTimeout(() => setShowPs(true), 1800)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      if (!interactedRef.current) setShowPs(true)
    }, 8000)
    return () => clearTimeout(t)
  }, [reduced])

  /* ---------- 鼠标视差(L1 光晕:±24px / ∓16px,仅鼠标) ---------- */
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const orbAx = useSpring(mx, { stiffness: 50, damping: 20 })
  const orbAy = useSpring(my, { stiffness: 50, damping: 20 })
  const orbBx = useTransform(orbAx, (v) => -v * (16 / 24))
  const orbBy = useTransform(orbAy, (v) => -v * (16 / 24))

  useEffect(() => {
    if (reduced) return
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      mx.set(nx * 24)
      my.set(ny * 24)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [mx, my, reduced])

  /* ---------- 滚动退出 ---------- */
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])
  const bodyY = useTransform(scrollYProgress, [0, 1], [0, -40])
  const bodyOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const metaOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const hintOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const orbScrollY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const starsOpacity = useTransform(scrollYProgress, [0.5, 1], [1, 0])

  /* ---------- 入场:柔和缓出,整体节奏放缓,不抢不顿 ---------- */
  const rise = (delay: number, y = 16, duration = 0.9) => ({
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration, ease: EASE_SOFT, delay },
  })

  /* ---------- CTA:拆开这封信 → #story ---------- */
  const handleStart = useCallback(() => {
    const now = performance.now()
    if (now - lastScrollAt.current < 800) return // 防连点
    lastScrollAt.current = now
    interactedRef.current = true
    setBreathing(false)
    const target = document.getElementById("story")
    if (target) smoothScrollTo(target)
  }, [])

  const titleChars = Array.from(hero.title)
  const daysText = days !== null ? days.toLocaleString("zh-CN") : "····"

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 pt-14 md:px-8"
    >
      {/* L0 纸面 + 纸纹 */}
      <div aria-hidden className="paper-grain pointer-events-none absolute inset-0 z-0" />

      {/* L0.5 胶片记忆:素材到位后自动启用;缺失时回到纸面光晕 */}
      <MemoryLayer />

      {/* L1 光晕:滚动下移 + 鼠标视差 + 12s 极缓漂浮 */}
      <motion.div
        aria-hidden
        className="absolute inset-0 z-0"
        style={reduced ? undefined : { y: orbScrollY }}
      >
        <motion.div
          className="absolute inset-0"
          style={reduced ? undefined : { x: orbAx, y: orbAy }}
        >
          <GlowOrb className="left-[-10%] top-[-6rem] animate-float-slow" />
        </motion.div>
        <motion.div
          className="absolute inset-0"
          style={reduced ? undefined : { x: orbBx, y: orbBy }}
        >
          <GlowOrb className="bottom-[-15%] right-[-8%] animate-float-slow opacity-80 [animation-delay:-4s]" />
        </motion.div>
      </motion.div>

      {/* L2 星尘:桌面 32 / 移动 18,滚动过半后淡出 */}
      <motion.div
        aria-hidden
        className="absolute inset-0 z-0"
        style={reduced ? undefined : { opacity: starsOpacity }}
      >
        <SparkleField count={isDesktop ? 32 : 18} />
      </motion.div>

      {/* L3 内容 */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center pb-20 text-center md:pb-12">
        {/* 标题组:眉题 + 逐字主标题 */}
        <motion.div
          className="flex w-full flex-col items-center"
          style={reduced ? undefined : { y: titleY, opacity: titleOpacity }}
        >
          {/* 眉题:A LETTER FOR YOU */}
          <motion.p {...rise(0.1, 8, 0.7)} className="eyebrow flex items-center gap-3">
            <motion.span
              aria-hidden
              className="h-px w-8 origin-right bg-gold-ink/50"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, ease: EASE_SOFT, delay: 0.1 }}
            />
            {hero.eyebrow}
            <motion.span
              aria-hidden
              className="h-px w-8 origin-left bg-gold-ink/50"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, ease: EASE_SOFT, delay: 0.1 }}
            />
          </motion.p>

          {/* 主标题:见 字 如 面 —— 逐字上浮,0.9em 光学居中补偿 */}
          <h1
            aria-label={hero.title}
            className="-mr-[0.08em] mt-5 flex justify-center font-display-cn text-[60px] font-semibold leading-[1.12] tracking-[0.08em] sm:text-[84px] md:mt-6 md:text-[108px]"
          >
            {titleChars.map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden
                {...rise(0.25 + i * 0.09, 28, 1.0)}
                className="inline-block text-gold-gradient"
              >
                {ch}
              </motion.span>
            ))}
          </h1>
        </motion.div>

        {/* 正文组:副标题 → P.S. → 徽章 → CTA → 移动端落款 */}
        <motion.div
          className="flex w-full flex-col items-center"
          style={reduced ? undefined : { y: bodyY, opacity: bodyOpacity }}
        >
          {/* 副标题 */}
          <motion.p
            {...rise(0.45, 16, 0.9)}
            className="mt-5 max-w-xl text-balance text-xl font-medium leading-[1.6] text-foreground md:mt-6 md:text-2xl"
          >
            {hero.subtitle}
          </motion.p>

          {/* P.S. 第二钩子:预留 28px 槽位,出现时不引起布局位移 */}
          {hero.postscript && (
            <div className="mt-3 flex h-7 items-center justify-center">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={showPs ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.8, ease: EASE_SOFT }}
                className="font-display text-sm tracking-[0.04em] text-gold-ink md:text-base"
              >
                <span className="italic">P.S.</span> {hero.postscript}
              </motion.p>
            </div>
          )}

          {/* 徽章:称呼 + 实时相识天数 */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            <motion.div {...rise(0.6, 12, 0.8)}>
              <Badge>{hero.salutation}</Badge>
            </motion.div>
            <motion.div {...rise(0.7, 12, 0.8)}>
              <Badge>
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-primary"
                />
                <span className="tabular">相识 {daysText} 天</span>
              </Badge>
            </motion.div>
          </div>

          {/* CTA:拆开这封信(呼吸金光在首次交互后停止) */}
          <motion.div {...rise(0.85, 16, 0.9)} className="relative mt-9">
            <span
              aria-hidden
              className={cn(
                "absolute -inset-2 rounded-pill bg-primary/40 blur-2xl transition-opacity duration-base ease-expo",
                breathing ? "animate-breathe opacity-70" : "opacity-0"
              )}
            />
            <Button type="button" size="lg" onClick={handleStart} className="relative">
              <MailOpen className="h-5 w-5" strokeWidth={1.5} />
              {hero.cta}
            </Button>
          </motion.div>

          {/* 落款(移动端:文档流) */}
          <motion.p
            {...rise(0.75, 0, 0.7)}
            className="mt-7 text-xs font-medium tracking-[0.04em] text-muted-foreground md:hidden"
          >
            {hero.credit}
          </motion.p>
        </motion.div>
      </div>

      {/* 落款(桌面:右下角) */}
      <motion.span
        {...rise(0.75, 0, 0.7)}
        className="absolute bottom-8 right-8 z-10 hidden md:block"
      >
        <motion.span
          className="block text-xs font-medium tracking-[0.04em] text-muted-foreground"
          style={reduced ? undefined : { opacity: metaOpacity }}
        >
          {hero.credit}
        </motion.span>
      </motion.span>

      {/* 滚动提示:往下,是我们 */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 md:bottom-8">
        <motion.div style={reduced ? undefined : { opacity: hintOpacity }}>
          <motion.a
            href="#story"
            aria-label="往下滚动,进入我们的故事"
            {...rise(1.1, 0, 0.7)}
            className="flex flex-col items-center gap-2.5 rounded-pill text-muted-foreground transition-colors duration-fast ease-expo hover:text-gold-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="text-xs font-medium uppercase tracking-[0.3em]">
              {hero.scrollHint}
            </span>
            {/* 桌面:鼠标轮廓 */}
            <span
              aria-hidden
              className="hidden h-10 w-6 items-start justify-center rounded-full border border-muted-foreground/40 p-1.5 md:flex"
            >
              <span className="h-1.5 w-1 animate-scrollwheel rounded-full bg-current" />
            </span>
            {/* 移动:圆形箭头 */}
            <span
              aria-hidden
              className="flex h-9 w-9 items-center justify-center rounded-full border border-muted-foreground/30 md:hidden"
            >
              <ChevronDown className="h-4 w-4 animate-scrollwheel" strokeWidth={1.5} />
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- L0.5 胶片记忆(B 方案素材层) ---------- */

function MemoryLayer() {
  const { photo, video, poster } = hero.media
  const [videoFailed, setVideoFailed] = useState(false)
  const [stillIndex, setStillIndex] = useState(0)

  const stillCandidates = [poster, photo].filter(Boolean) as string[]
  const showVideo = Boolean(video) && !videoFailed
  const stillSrc = !showVideo ? stillCandidates[stillIndex] : undefined

  if (!showVideo && !stillSrc) return null

  const maskStyle = {
    WebkitMaskImage: "radial-gradient(ellipse at center, transparent 25%, black 80%)",
    maskImage: "radial-gradient(ellipse at center, transparent 25%, black 80%)",
  }

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {showVideo ? (
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-15 [filter:sepia(0.2)_saturate(0.85)] motion-reduce:hidden"
          style={maskStyle}
          src={video}
          poster={poster || undefined}
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoFailed(true)}
        />
      ) : stillSrc ? (
        <img
          src={stillSrc}
          alt=""
          onError={() => setStillIndex((i) => i + 1)}
          className="absolute inset-0 h-full w-full animate-kenburns object-cover opacity-10 [filter:saturate(0.85)_sepia(0.15)]"
          style={maskStyle}
        />
      ) : null}
      {/* 纸色薄纱:保证文字区永远是纸 */}
      <div className="absolute inset-0 bg-background/30" />
    </div>
  )
}

export default Hero
