import { cn } from "@/lib/utils"

/** 弥散金色光晕 —— 营造柔和的电影级光线 */
export function GlowOrb({
  className,
  size = "w-[32rem] h-[32rem]",
}: {
  className?: string
  size?: string
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-[100px]",
        size,
        className
      )}
      style={{
        background:
          "radial-gradient(circle at center, hsl(var(--primary) / 0.28), transparent 65%)",
      }}
    />
  )
}
