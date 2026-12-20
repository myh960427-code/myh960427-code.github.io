"use client"

import { useEffect, useState } from "react"
import { daysBetween, daysSince, parseYMD, todayYMD } from "@/lib/dates"

interface CountdownState {
  /** 距离婚礼还有多少天(已过则为 0) */
  daysLeft: number
  /** 相识以来第几天 */
  daysSince: number
}

const compute = (wedding: string, met: string): CountdownState => {
  const today = todayYMD()
  return {
    daysLeft: Math.max(0, daysBetween(today, parseYMD(wedding))),
    daysSince: daysSince(met, today),
  }
}

/**
 * 邀请函实时数字:距离婚礼还有 N 天 / 相识第 N 天。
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
      <span>
        距离婚礼还有
        <span className="tabular mx-1.5 font-display text-[24px] leading-none text-[#221e1a]">
          {daysLeft}
        </span>
        天
      </span>
      <span aria-hidden className="hidden h-3.5 w-px bg-[#c9b48d] sm:block" />
      <span>
        相识第
        <span className="tabular mx-1.5 font-display text-[24px] leading-none text-[#221e1a]">
          {daysSince}
        </span>
        天
      </span>
    </div>
  )
}
