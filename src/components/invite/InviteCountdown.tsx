"use client"

import { useEffect, useState } from "react"
import { daysBetween, daysSince, parseYMD, todayYMD } from "@/lib/dates"
import { countdownCopy, weddingDotted } from "@/data/invite"

interface CountdownState {
  /** 距离婚礼还有多少天(已过则为 0) */
  daysLeft: number
  /** 相识以来第几天 */
  daysSince: number
  /** 今天是否就是婚礼当天 */
  isToday: boolean
  /** 婚礼是否已举行(今天已过婚期) */
  passed: boolean
}

const compute = (wedding: string, met: string): CountdownState => {
  const today = todayYMD()
  const daysLeftRaw = daysBetween(today, parseYMD(wedding))
  return {
    daysLeft: Math.max(0, daysLeftRaw),
    daysSince: daysSince(met, today),
    isToday: daysLeftRaw === 0,
    passed: daysLeftRaw < 0,
  }
}

/**
 * 邀请函实时数字:距离婚礼还有 N 天 / 相识第 N 天。
 * 婚礼当天显示「就是今天」;婚礼过后显示「婚礼已于 x 举行」,不再出现「还有 0 天」。
 * 首屏先渲染「—」,挂载后按本地日历日计算并每分钟校准,避免服务端与客户端跨天不一致。
 */
export function InviteCountdown({ wedding, met }: { wedding: string; met: string }) {
  const [state, setState] = useState<CountdownState | null>(null)

  useEffect(() => {
    const tick = () => setState(compute(wedding, met))
    tick()
    const id = window.setInterval(tick, 60_000)
    return () => window.clearInterval(id)
  }, [wedding, met])

  const daysLeft = state ? state.daysLeft.toLocaleString("zh-CN") : "—"
  const daysSince = state ? state.daysSince.toLocaleString("zh-CN") : "—"

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-center text-[13px] tracking-[0.16em] text-[#6b6152]">
      {state?.passed ? (
        <span>
          {countdownCopy.passedTitle}
          <span className="tabular mx-1.5 font-display text-[24px] leading-none text-[#221e1a]">
            {weddingDotted}
          </span>
          {countdownCopy.passedNote}
        </span>
      ) : state?.isToday ? (
        <span>
          <span className="font-display text-[24px] leading-none text-[#221e1a]">
            {countdownCopy.todayTitle}
          </span>
          <span className="mx-2">{countdownCopy.todayNote}</span>
        </span>
      ) : (
        <span>
          {countdownCopy.daysLeftLabel}
          <span className="tabular mx-1.5 font-display text-[24px] leading-none text-[#221e1a]">
            {daysLeft}
          </span>
          {countdownCopy.dayUnit}
        </span>
      )}
      <span aria-hidden className="hidden h-3.5 w-px bg-[#c9b48d] sm:block" />
      <span>
        {countdownCopy.metLabel}
        <span className="tabular mx-1.5 font-display text-[24px] leading-none text-[#221e1a]">
          {daysSince}
        </span>
        {countdownCopy.metUnit}
      </span>
    </div>
  )
}
