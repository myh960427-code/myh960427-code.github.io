"use client"

import { useEffect, useRef, useState } from "react"
import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion"
import { Reveal, RevealItem } from "@/components/effects/Reveal"
import { SectionShell } from "@/components/layout/SectionShell"
import { DraftTag } from "@/components/ui/draft-tag"
import {
  cnNumber,
  eyebrowOf,
  TIMELINE_PLACEHOLDER_LABEL,
  timeline,
  togetherYearsCn,
  type TimelineItem,
} from "@/data/site"
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion"
import { EASE_SOFT, viewportOnce } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * 其二 · 时间轴(年轮)——
 * 桌面端:章节占 2.6 屏高,内部 sticky,纵向滚动驱动年份长卷横向平移;
 * 移动端 / SSR / 减少动态:纵向金线时间线。
 * 真实节点:金色实心年份 + 具体日期;占位节点:空心描边年份 + 「示例 · 待补全」。
 */
export function TimelineSection() {
  // null / false = 移动端纵向时间线(SSR 默认,手机不会闪桌面结构);
  // 挂载后确认是桌面断点、且系统未开启「减少动态」才切换到横移长卷
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    setIsDesktop(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  if (isDesktop !== true || reduced) {
    return <TimelineMobile />
  }

  return <TimelineDesktop />
}

/* ---------- 共用零件 ---------- */

/** 年份即版面:真实 = 金色渐变实心;占位 = 空心描边 */
function YearMark({ item, className }: { item: TimelineItem; className?: string }) {
  return (
    <p
      className={cn(
        "font-display font-semibold leading-none tracking-[-0.01em] tabular",
        item.placeholder ? "text-transparent" : "text-gold-gradient",
        className
      )}
      style={
        item.placeholder
          ? { WebkitTextStroke: "1px hsl(var(--gold-ink) / 0.55)" }
          : undefined
      }
    >
      {item.year}
    </p>
  )
}

/** 节点图标:真实 = 实心浅金圆底;占位 = 虚线圆底 */
function NodeIcon({ item }: { item: TimelineItem }) {
  const Icon = item.icon
  return (
    <span
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-gold-ink",
        item.placeholder
          ? "border border-dashed border-gold-ink/45"
          : "bg-primary/10"
      )}
    >
      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
    </span>
  )
}

/* ---------- 桌面:滚动驱动横向长卷 ---------- */

function TimelineDesktop() {
  // ref 与 useScroll 放在同一组件内,避免「target ref not yet hydrated」警告
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [maxX, setMaxX] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    const viewport = track?.parentElement
    if (!track || !viewport) return
    // 以内容容器(而非整屏)为右边界:最后一列停在容器右缘内,不会被屏幕切掉。
    // 用 ResizeObserver 同时盯内容宽度(字体会晚加载导致重排)与容器宽度(窗口缩放)
    const measure = () =>
      setMaxX(Math.max(0, track.scrollWidth - viewport.clientWidth))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })
  const x = useTransform(scrollYProgress, [0.08, 0.92], [0, -maxX])
  const lineScaleX = useTransform(scrollYProgress, [0.08, 0.92], [0.06, 1])

  return (
    <section ref={sectionRef} id="timeline" className="relative h-[260vh]">
      <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden">
        {/* 背景装饰 */}
        <span
          aria-hidden
          className="font-display pointer-events-none absolute -left-6 top-6 select-none text-[14rem] font-bold leading-none text-primary/[0.06] md:text-[20rem]"
        >
          Timeline
        </span>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-24 md:px-8 md:py-32">
          <Reveal className="mb-12 md:mb-14">
            <RevealItem>
              <p className="eyebrow mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-gold-ink/50" />
                {eyebrowOf("timeline")}
              </p>
            </RevealItem>
            <RevealItem>
              <h2 className="text-balance text-4xl font-semibold leading-[1.15] tracking-[-0.01em] md:text-6xl">
                {togetherYearsCn}年,
                <span className="font-display-cn font-semibold text-gold-gradient">
                  {cnNumber(timeline.length)}个
                </span>
                瞬间
              </h2>
            </RevealItem>
          </Reveal>

          <div className="overflow-hidden">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex w-max items-stretch pr-16 md:pr-24"
            >
              {timeline.map((item) => (
                <article
                  key={item.year}
                  className="flex w-[78vw] shrink-0 flex-col border-l border-border/70 pl-7 pr-6 first:border-l-0 first:pl-0 md:w-[360px] md:pl-10 md:pr-8"
                >
                  {/* 第一行:真实节点写日期;占位节点挂标签 */}
                  {item.placeholder ? (
                    <DraftTag label={TIMELINE_PLACEHOLDER_LABEL} />
                  ) : (
                    <p className="font-display text-sm italic tracking-[0.06em] text-secondary tabular md:text-base">
                      {item.date}
                    </p>
                  )}

                  <YearMark
                    item={item}
                    className="mt-5 text-7xl md:mt-6 md:text-[6.25rem]"
                  />

                  <span aria-hidden className="mt-6 block h-px w-12 bg-gold-ink/45 md:mt-7" />

                  <div className="mt-6 flex items-center gap-3.5 md:mt-7">
                    <NodeIcon item={item} />
                    <h3 className="text-xl font-medium md:text-2xl">{item.title}</h3>
                  </div>

                  <p className="mt-4 max-w-[20em] text-sm leading-[1.8] text-muted-foreground md:text-base">
                    {item.description}
                  </p>
                </article>
              ))}
            </motion.div>
          </div>

          {/* 金色进度线 */}
          <div className="mt-10 h-px w-full bg-border/60">
            <motion.div
              style={{ scaleX: lineScaleX }}
              className="h-px origin-left bg-gold-fill"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 移动端:纵向金线时间线 ---------- */

const listStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

/** 金线自上而下画出来 */
const railDraw: Variants = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 1.6, ease: EASE_SOFT } },
}

/** 节点从左侧轻轻滑入 */
const nodeSlide: Variants = {
  hidden: { opacity: 0, x: -18 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: EASE_SOFT } },
}

function TimelineMobile() {
  return (
    <SectionShell
      id="timeline"
      eyebrow={eyebrowOf("timeline")}
      title={
        <>
          {togetherYearsCn}年,
          <span className="font-display-cn font-semibold text-gold-gradient">
            {cnNumber(timeline.length)}个
          </span>
          瞬间
        </>
      }
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={listStagger}
        className="relative"
      >
        {/* 纵向金线 */}
        <motion.span
          aria-hidden
          variants={railDraw}
          data-reveal
          className="absolute bottom-8 left-[1.4rem] top-2 w-px origin-top bg-gradient-to-b from-primary/60 via-border to-transparent"
        />
        {timeline.map((item) => (
          <motion.div
            key={item.year}
            variants={nodeSlide}
            data-reveal
            className="relative flex pb-10 pl-14"
          >
            <span className="absolute left-[1.4rem] top-0 -translate-x-1/2">
              <NodeIcon item={item} />
            </span>
            <div className="min-w-0 pt-0.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <YearMark item={item} className="text-4xl" />
                {item.placeholder ? (
                  <DraftTag label={TIMELINE_PLACEHOLDER_LABEL} />
                ) : (
                  <span className="font-display text-sm italic text-secondary tabular">
                    {item.date}
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-xl font-medium">{item.title}</h3>
              <p className="mt-2 max-w-[24em] text-base leading-[1.8] text-muted-foreground">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionShell>
  )
}

export default TimelineSection
