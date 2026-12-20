"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"
import { Reveal, RevealItem } from "@/components/effects/Reveal"
import { SectionShell } from "@/components/layout/SectionShell"
import { DraftTag, DRAFT_LABEL } from "@/components/ui/draft-tag"
import {
  anniversaries,
  eyebrowOf,
  loveStats,
  site,
  togetherYearsCn,
  type Anniversary,
  type LoveStat,
} from "@/data/site"
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion"
import {
  anniversaryStatus,
  daysSince,
  formatDotted,
  formatMonthDay,
  todayYMD,
  type AnniversaryStatus,
  type YMD,
} from "@/lib/dates"
import { cn } from "@/lib/utils"

/**
 * 其四 · 爱的数据(朝夕)——
 * 编辑式数字账页:一条细线分隔各栏,不用卡片墙。
 * ① 主角:相爱的日子(实时,按本地日历日计算)
 * ② 注脚:四个数字(真实派生的「一起跨的年」+ 三个带「示例数字」标签的占位)
 * ③ 纪念日:仅使用已确认的日期(相识纪念日 / 求婚日),并标出下一个纪念日倒数。
 * 专属动效:数字滚动计数(easeOutCubic);减少动态时直接显示最终数字。
 */
export function DataSection() {
  const today = useToday()

  return (
    <SectionShell
      id="data"
      eyebrow={eyebrowOf("data")}
      title={
        <>
          {togetherYearsCn}年,
          <span className="font-display-cn font-semibold text-gold-gradient">换算成</span>
          每一个数字
        </>
      }
    >
      <div className="border-t border-border/70">
        <Reveal>
          <RevealItem>
            <DaysLedger today={today} />
          </RevealItem>
        </Reveal>

        <Reveal className="grid grid-cols-2 border-t border-border/70 md:grid-cols-4" stagger={0.08}>
          {loveStats.map((stat, i) => (
            <RevealItem key={stat.label} className="h-full">
              <StatCell stat={stat} index={i} />
            </RevealItem>
          ))}
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <RevealItem>
          <Anniversaries today={today} />
        </RevealItem>
      </Reveal>
    </SectionShell>
  )
}

/* ---------- 本地日期(挂载后才有值,每分钟刷新以跨过零点) ---------- */

function useToday(): YMD | null {
  const [today, setToday] = useState<YMD | null>(null)

  useEffect(() => {
    const update = () => setToday(todayYMD())
    update()
    const timer = setInterval(update, 60_000)
    return () => clearInterval(timer)
  }, [])

  return today
}

/* ---------- 主角:相爱的日子 ---------- */

function DaysLedger({ today }: { today: YMD | null }) {
  const days = today ? daysSince(site.anniversary, today) : null
  const display = days === null ? "····" : days.toLocaleString("zh-CN")

  return (
    <div className="grid gap-6 py-9 md:grid-cols-[1fr_auto] md:items-end md:gap-12 md:py-12">
      <div>
        <p className="text-sm text-muted-foreground md:text-base">
          自 <span className="text-foreground/80 tabular">{formatDotted(site.anniversary)}</span> 相识以来
        </p>
        <p className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-1 md:mt-5">
          <span className="font-display text-[4.25rem] font-semibold leading-[0.85] tracking-[-0.02em] text-gold-gradient tabular md:text-[8rem] lg:text-[9rem]">
            {display}
          </span>
          <span className="pb-1.5 text-base font-medium text-foreground md:pb-3 md:text-xl">
            个相爱的日子
          </span>
        </p>
      </div>
      <p className="max-w-[15em] text-sm leading-[1.9] text-muted-foreground md:pb-2 md:text-right md:text-base">
        时间在日历上只是数字,
        <br className="hidden md:block" />
        在我们身上,是越来越深的默契。
      </p>
    </div>
  )
}

/* ---------- 注脚:四个数字 ---------- */

function StatCell({ stat, index }: { stat: LoveStat; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const reduced = usePrefersReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setValue(stat.value)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / (stat.duration * 1000), 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(eased * stat.value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, stat.value, stat.duration])

  return (
    <div
      ref={ref}
      className={cn(
        "relative h-full py-7 md:py-9",
        // 移动端两列:左列右留白、右列左留白;桌面四列:等宽内边距,第一列贴左
        index === 0 ? "pr-4 md:pl-0 md:pr-8" : index % 2 === 1 ? "pl-5 md:px-8" : "pr-4 md:px-8"
      )}
    >
      {/* 列分隔线:移动端只在两列之间(i = 1、3);桌面端除第一列外都有 */}
      {index > 0 && (
        <span
          aria-hidden
          className={cn(
            "absolute left-0 top-0 h-full w-px bg-border/70",
            index % 2 === 0 && "hidden md:block"
          )}
        />
      )}

      <p className="flex items-baseline gap-1 font-display font-semibold leading-none tracking-[-0.01em] tabular">
        <span className="text-4xl text-foreground md:text-5xl lg:text-6xl">
          {value.toLocaleString("zh-CN")}
        </span>
        <span className="text-xl text-gold-ink md:text-2xl lg:text-3xl">{stat.suffix}</span>
      </p>
      <p className="mt-4 text-sm font-medium text-foreground md:text-base">{stat.label}</p>
      <p className="mt-1.5 text-pretty text-xs leading-relaxed text-muted-foreground md:text-sm">{stat.note}</p>
      {stat.placeholder && <DraftTag label={DRAFT_LABEL.stat} className="mt-3" />}
    </div>
  )
}

/* ---------- 纪念日 ---------- */

function Anniversaries({ today }: { today: YMD | null }) {
  const rows = anniversaries.map((anniversary) => ({
    anniversary,
    status: today ? anniversaryStatus(anniversary.date, anniversary.recurring, today) : null,
  }))

  // 下一个即将到来的纪念日:只在尚未过期的日期里找最近的一个
  const upcoming = rows
    .filter(
      (r): r is { anniversary: Anniversary; status: AnniversaryStatus } => r.status !== null
    )
    .sort((a, b) => a.status.daysLeft - b.status.daysLeft)[0]

  return (
    <div className="mt-16 md:mt-20">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <h3 className="font-display-cn text-2xl font-semibold md:text-3xl">纪念日</h3>
        <p aria-live="polite" className="text-sm text-muted-foreground md:text-base">
          {today === null ? (
            <span className="tabular">····</span>
          ) : upcoming ? (
            <>
              下一个纪念日 ·{" "}
              <span className="font-medium text-foreground">{upcoming.anniversary.label}</span>
              {" · "}
              <span className="font-medium text-gold-ink tabular">
                {upcoming.status.isToday
                  ? "就是今天"
                  : `还有 ${upcoming.status.daysLeft} 天`}
              </span>
            </>
          ) : (
            "纪念日都已在身后,往后的日子继续一起走"
          )}
        </p>
      </div>

      <div className="mt-6 border-t border-border/70">
        {rows.map(({ anniversary: a, status }) => {
          const isNext = upcoming?.anniversary.id === a.id
          return (
            <div
              key={a.id}
              className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1.5 border-b border-border/70 py-5 md:grid-cols-[11rem_1fr_auto] md:gap-x-8 md:py-6"
            >
              <p className="flex items-center gap-2.5 text-base font-medium md:text-lg">
                {a.label}
                {isNext && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-gold-ink">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold-ink" />
                    下一个
                  </span>
                )}
              </p>

              <p className="order-last col-span-2 text-sm text-muted-foreground md:order-none md:col-span-1 md:text-base">
                <span className="tabular">
                  {a.recurring ? `每年 ${formatMonthDay(a.date)}` : formatDotted(a.date)}
                </span>
                {" · "}
                {a.note}
              </p>

              <p className="text-right text-sm md:text-base">
                {today === null ? (
                  <span className="text-muted-foreground tabular">····</span>
                ) : status === null ? (
                  <span className="text-muted-foreground">已走过</span>
                ) : status.isToday ? (
                  <span className="font-medium text-gold-ink">就是今天</span>
                ) : (
                  <>
                    <span className="text-muted-foreground">还有 </span>
                    <span className="font-display text-2xl font-semibold leading-none text-foreground tabular md:text-3xl">
                      {status.daysLeft}
                    </span>
                    <span className="text-muted-foreground"> 天</span>
                  </>
                )}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default DataSection
