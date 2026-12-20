"use client"

import type { CSSProperties } from "react"
import { motion, type Variants } from "framer-motion"
import { Heart } from "lucide-react"
import { SectionShell } from "@/components/layout/SectionShell"
import { DraftTag, DRAFT_LABEL } from "@/components/ui/draft-tag"
import { eyebrowOf, letters } from "@/data/site"
import { EASE_SOFT, viewportOnce } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * 其五 · 写给你的信(信笺)——
 * 三张摊在桌上的信纸:信笺横线、称呼、正文、落款,蜡封是唯一点缀。
 * 专属动效:信纸一张张落下、微微回正(不再用玻璃卡片)。
 */

const sheetGroup: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
}

/** 信纸落下并回正 */
const sheetDrop: Variants = {
  hidden: { opacity: 0, y: 48, rotate: -2.2 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: 1.1, ease: EASE_SOFT },
  },
}

/** 信笺横线:间隔与正文 line-height(2.1em)对齐,画在每一行文字下方 */
const ruledPaper: CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(to bottom, transparent 0, transparent calc(2.1em - 1px), hsl(var(--border) / 0.7) calc(2.1em - 1px), hsl(var(--border) / 0.7) 2.1em)",
}

/** 桌面端三张信纸的轻微倾斜(CSS 旋转,与入场动画的 transform 分离) */
const tilts = ["md:-rotate-[1.1deg]", "md:rotate-[0.9deg]", "md:-rotate-[0.6deg]"]
/** 桌面端错落高度 */
const offsets = ["", "md:mt-10", "md:mt-5"]

export function LetterSection() {
  return (
    <SectionShell
      id="letter"
      eyebrow={eyebrowOf("letter")}
      title={
        <>
          有些话,
          <span className="font-display-cn font-semibold text-gold-gradient">写下来</span>
          才算数
        </>
      }
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={sheetGroup}
        className="grid gap-11 md:grid-cols-3 md:gap-7 md:pb-12 lg:gap-9"
      >
        {letters.map((letter, i) => (
          <motion.div
            key={letter.id}
            variants={sheetDrop}
            data-reveal
            className={cn("h-full", offsets[i % offsets.length])}
          >
            <article
              className={cn(
                "relative flex h-full flex-col rounded-[3px] border border-border/80 bg-card px-6 pb-10 pt-7 shadow-soft transition-[transform,box-shadow] duration-slow ease-expo hover:-translate-y-1 hover:rotate-0 hover:shadow-lift md:px-8 md:pt-8",
                tilts[i % tilts.length]
              )}
            >
              <header className="flex items-center justify-between gap-3 border-b border-border/70 pb-4">
                {letter.placeholder ? (
                  <DraftTag label={DRAFT_LABEL.letter} />
                ) : (
                  <span aria-hidden className="h-px w-7 bg-gold-ink/50" />
                )}
                <p className="font-display text-xs italic text-secondary tabular md:text-sm">
                  {letter.date}
                </p>
              </header>

              <h3 className="font-display-cn mt-5 text-2xl font-semibold">{letter.title}</h3>

              <div className="mt-5 flex-1">
                <p className="font-display-cn text-base leading-[1.9] text-foreground/85">
                  {letter.salutation}
                </p>
                <p
                  className="text-[15px] leading-[2.1] text-foreground/85 md:text-base"
                  style={ruledPaper}
                >
                  {letter.content}
                </p>
              </div>

              <footer className="mt-8 flex justify-end">
                <p className="font-display-cn text-base text-foreground/85">
                  {letter.signature}
                </p>
              </footer>

              {/* 金色蜡封:整张信纸唯一点缀 */}
              <span
                aria-hidden
                className="absolute -bottom-4 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-gold-fill shadow-glow ring-4 ring-background"
              >
                <Heart
                  className="h-4 w-4 fill-primary-foreground text-primary-foreground"
                  strokeWidth={1.5}
                />
              </span>
            </article>
          </motion.div>
        ))}
      </motion.div>
    </SectionShell>
  )
}

export default LetterSection
