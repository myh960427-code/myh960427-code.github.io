import { cn } from "@/lib/utils"

/**
 * 手绘钻戒 —— 求婚页的主角。
 * 由圆环 + 爪镶钻石 + 高光构成;金色取色阶 gold-300 / 500 / 700。
 */
export function RingIcon({
  className,
  id = "ring-gradient",
}: {
  className?: string
  id?: string
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={cn("drop-shadow-[0_0_28px_hsl(var(--primary)/0.45)]", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="hsl(40 90% 68%)" />
          <stop offset="45%" stopColor="hsl(38 92% 50%)" />
          <stop offset="100%" stopColor="hsl(34 85% 36%)" />
        </linearGradient>
        <linearGradient id={`${id}-diamond`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(200 60% 96%)" />
          <stop offset="60%" stopColor="hsl(210 40% 82%)" />
          <stop offset="100%" stopColor="hsl(215 45% 70%)" />
        </linearGradient>
      </defs>

      {/* 指环 */}
      <circle
        cx="60"
        cy="72"
        r="34"
        stroke={`url(#${id})`}
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* 钻石 */}
      <g transform="translate(60 30)">
        {/* 亭部 */}
        <polygon points="0,34 -22,12 22,12" fill={`url(#${id}-diamond)`} />
        {/* 冠部 */}
        <polygon points="0,-6 -16,6 0,14 16,6" fill={`url(#${id}-diamond)`} />
        <polygon points="0,-6 -16,6 0,0" fill="hsl(200 60% 98%)" opacity="0.9" />
        {/* 台面 */}
        <polygon points="0,-6 -16,6 16,6" fill="hsl(200 55% 94%)" opacity="0.5" />
        {/* 星光 */}
        <path
          d="M-8 -2 L8 -2 M0 -10 L0 6"
          stroke="white"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.9"
        />
      </g>

      {/* 爪镶 */}
      <path
        d="M45 42 L47 34 M75 42 L73 34 M60 40 L60 32"
        stroke={`url(#${id})`}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}
