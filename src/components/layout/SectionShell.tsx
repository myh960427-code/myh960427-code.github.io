import type { ReactNode } from "react"
import { Reveal, RevealItem } from "@/components/effects/Reveal"
import { cn } from "@/lib/utils"

/**
 * 章节公共骨架:
 * - 每章至少占满一屏
 * - 统一的 eyebrow(金色小标签)+ 大标题节奏
 * - 内容区自动逐项浮现
 */
export function SectionShell({
  id,
  eyebrow,
  title,
  children,
  className,
  innerClassName,
}: {
  id: string
  eyebrow?: string
  title?: ReactNode
  children: ReactNode
  className?: string
  innerClassName?: string
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 py-24 md:px-8 md:py-32",
        className
      )}
    >
      <div className={cn("relative z-10 w-full max-w-6xl", innerClassName)}>
        {(eyebrow || title) && (
          <Reveal className="mb-12 md:mb-16">
            {eyebrow && (
              <RevealItem>
                <p className="eyebrow mb-4 flex items-center gap-3">
                  <span className="h-px w-8 bg-gold-ink/50" />
                  {eyebrow}
                </p>
              </RevealItem>
            )}
            {title && (
              <RevealItem>
                <h2 className="text-balance text-4xl font-semibold leading-[1.15] tracking-[-0.01em] md:text-6xl">
                  {title}
                </h2>
              </RevealItem>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
