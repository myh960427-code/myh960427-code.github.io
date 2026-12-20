import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** 毛玻璃小徽章(统一高度 32px) */
export function Badge({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex h-8 items-center gap-2 rounded-pill border border-primary/25 bg-primary/10 px-4 text-sm text-foreground backdrop-blur-md",
        className
      )}
    >
      {children}
    </span>
  )
}
