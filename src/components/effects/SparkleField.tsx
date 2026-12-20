import { seededRandom, cn } from "@/lib/utils"

/** 取整到 2 位小数:服务端与客户端序列化精度一致,避免水合警告 */
const round2 = (n: number) => Math.round(n * 100) / 100

/**
 * 确定性星尘场 —— 位置由 seed 计算,SSR/CSR 渲染一致,
 * 纯 CSS 动画,闪烁节奏各不相同。
 */
export function SparkleField({
  count = 36,
  className,
}: {
  count?: number
  className?: string
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {Array.from({ length: count }, (_, i) => {
        const x = round2(seededRandom(i * 7 + 1) * 100)
        const y = round2(seededRandom(i * 13 + 5) * 100)
        const size = round2(3 + seededRandom(i * 3 + 2) * 7)
        const delay = round2(seededRandom(i * 17 + 9) * 4)
        const duration = round2(2.2 + seededRandom(i * 5 + 3) * 2.6)
        return (
          <span
            key={i}
            className="absolute animate-sparkle rounded-full bg-primary"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: size,
              height: size,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        )
      })}
    </div>
  )
}
