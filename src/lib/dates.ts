/**
 * 纯日期工具 —— 全部按「本地日历日」计算。
 * 不直接对 new Date("YYYY-MM-DD") 做减法:它按 UTC 解析,在东八区会差 8 小时,
 * 导致天数在早上 8 点才跳变。这里统一用本地零点。
 */

export interface YMD {
  year: number
  /** 1–12 */
  month: number
  /** 1–31 */
  day: number
}

const DAY_MS = 86_400_000
const pad2 = (n: number) => String(n).padStart(2, "0")

export function parseYMD(iso: string): YMD {
  const [year, month, day] = iso.split("-").map(Number)
  return { year, month, day }
}

export function toISO({ year, month, day }: YMD): string {
  return `${year}-${pad2(month)}-${pad2(day)}`
}

/** 本地时区某一天零点的毫秒数 */
export function dayStart({ year, month, day }: YMD): number {
  return new Date(year, month - 1, day).getTime()
}

/** b − a 的整天数(按本地日历日;round 消除夏令时切换造成的一小时误差) */
export function daysBetween(a: YMD, b: YMD): number {
  return Math.round((dayStart(b) - dayStart(a)) / DAY_MS)
}

/** 当前本地日期 */
export function todayYMD(now: Date = new Date()): YMD {
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
}

/** 自 startISO 起已经过的整天数(不会为负) */
export function daysSince(startISO: string, today: YMD): number {
  return Math.max(0, daysBetween(parseYMD(startISO), today))
}

export interface AnniversaryStatus {
  /** 下一次(或本次)发生的日期 */
  next: YMD
  nextISO: string
  /** 距今天数:0 = 就是今天 */
  daysLeft: number
  isToday: boolean
  /** 每年重复的纪念日:这是第几个周年(相识 2022 → 2027 为第 5 个);一次性为 undefined */
  years?: number
}

/**
 * 纪念日状态:
 * - recurring = true:每年同月同日,今年已过则看明年
 * - recurring = false:一次性日期,已过去则返回 null
 */
export function anniversaryStatus(
  dateISO: string,
  recurring: boolean,
  today: YMD
): AnniversaryStatus | null {
  const origin = parseYMD(dateISO)
  let next: YMD
  if (recurring) {
    next = { year: today.year, month: origin.month, day: origin.day }
    if (daysBetween(today, next) < 0) {
      next = { year: today.year + 1, month: origin.month, day: origin.day }
    }
  } else {
    next = origin
    if (daysBetween(today, next) < 0) return null
  }
  const daysLeft = daysBetween(today, next)
  return {
    next,
    nextISO: toISO(next),
    daysLeft,
    isToday: daysLeft === 0,
    years: recurring ? next.year - origin.year : undefined,
  }
}

/** "2027-03-10" → "2027.03.10" */
export function formatDotted(iso: string): string {
  return iso.replace(/-/g, ".")
}

/** "2027-03-10" → "3 月 10 日" */
export function formatMonthDay(iso: string): string {
  const { month, day } = parseYMD(iso)
  return `${month} 月 ${day} 日`
}
