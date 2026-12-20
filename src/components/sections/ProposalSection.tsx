"use client"

import { useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Heart, X } from "lucide-react"
import { GlowOrb } from "@/components/effects/GlowOrb"
import { SparkleField } from "@/components/effects/SparkleField"
import { RingIcon } from "@/components/effects/RingIcon"
import { Button } from "@/components/ui/button"
import { proposal, site } from "@/data/site"
import { useDialogFocus } from "@/hooks/use-dialog-focus"
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion"
import { EASE, EASE_SOFT, SPRING_MODAL, SPRING_POP } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * 求婚终章 —— 永远保持深色 Noir 剧场氛围:
 * 黑金舞台、聚光灯下缓缓浮动的钻戒,
 * 「我愿意」点燃金色烟花,「再抱紧一点」会撒娇。
 */
export function ProposalSection() {
  const [accepted, setAccepted] = useState(false)
  const [burstKey, setBurstKey] = useState(0)
  const [begCount, setBegCount] = useState(0)
  const reduced = usePrefersReducedMotion()

  const accept = () => {
    if (accepted) return
    setAccepted(true)
    setBurstKey((k) => k + 1)
  }

  const beg = () => {
    setBegCount((c) => c + 1)
    setBurstKey((k) => k + 1)
  }

  // 文案不用 emoji 代替图标;撒娇按钮逐次升级,说完最后一句就停住(不绕回)
  const begTexts = [
    "再抱紧一点",
    "真的不再想想吗",
    "你忍心吗",
    "好吧,那我再问一次",
  ]

  return (
    <section
      id="proposal"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 py-24 text-center md:px-8 md:py-32"
    >
      {/* 黑金剧场背景(不随主题变化) */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "var(--gradient-noir-stage)" }}
      />
      {/* 聚光灯 */}
      <GlowOrb
        className="left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 opacity-70"
        size="w-[42rem] h-[42rem]"
      />
      <SparkleField count={28} className="opacity-80" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        {/* 戒指舞台 */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.25, ease: EASE_SOFT }}
          className="relative"
        >
          {/* 旋转光环 */}
          <motion.span
            aria-hidden
            className="absolute left-1/2 top-1/2 -z-10 h-[19rem] w-[19rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/30 md:h-[24rem] md:w-[24rem]"
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          />
          <motion.span
            aria-hidden
            className="absolute left-1/2 top-1/2 -z-10 h-[15rem] w-[15rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/15 md:h-[19rem] md:w-[19rem]"
          />
          <motion.div
            animate={reduced ? undefined : { y: [0, -14, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <RingIcon className="h-44 w-44 md:h-56 md:w-56" />
          </motion.div>
        </motion.div>

        {/* 文案 */}
        <motion.p
          initial={reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: EASE_SOFT, delay: 0.2 }}
          className="eyebrow mt-12 flex items-center gap-3 tracking-[0.4em] text-primary"
        >
          <span aria-hidden className="h-px w-8 bg-primary/50" />
          {proposal.eyebrow}
          <span aria-hidden className="h-px w-8 bg-primary/50" />
        </motion.p>
        <motion.h2
          initial={reduced ? undefined : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.15, ease: EASE_SOFT, delay: 0.35 }}
          className="font-display mt-5 text-balance text-4xl font-semibold leading-[1.15] tracking-[-0.01em] text-noir-text md:text-6xl"
        >
          Will You <span className="text-gold-gradient-noir italic">Marry Me?</span>
        </motion.h2>
        <motion.p
          initial={reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: EASE_SOFT, delay: 0.5 }}
          className="mt-6 max-w-xl text-balance text-base leading-[1.8] text-noir-muted md:text-lg"
        >
          {proposal.subtitle}
        </motion.p>

        {/* 按钮 */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: EASE_SOFT, delay: 0.65 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            type="button"
            size="lg"
            onClick={accept}
            style={
              begCount > 0
                ? { transform: `scale(${1 + Math.min(begCount, 3) * 0.06})` }
                : undefined
            }
          >
            <Heart className="h-5 w-5 fill-primary-foreground text-primary-foreground" strokeWidth={1.5} />
            {proposal.accept}
          </Button>
          <Button
            type="button"
            size="lg"
            variant="noir"
            onClick={beg}
            className={cn(begCount > 0 && "opacity-80")}
          >
            {begTexts[Math.min(begCount, begTexts.length - 1)]}
          </Button>
        </motion.div>

        {/* 引语 */}
        <motion.blockquote
          initial={reduced ? undefined : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE_SOFT, delay: 0.9 }}
          className="mt-14 max-w-lg"
        >
          <p className="font-display text-sm leading-relaxed text-noir-muted md:text-base">
            “{proposal.quote.text}”
          </p>
          <footer className="mt-3 text-xs text-noir-muted">
            —— {proposal.quote.author} · <span className="tabular">{site.proposalDate}</span>
          </footer>
        </motion.blockquote>
      </div>

      {/* 金色烟花(减少动态时不放:没有动画的粒子只是一团圆点) */}
      {burstKey > 0 && !reduced && <ParticleBurst key={burstKey} />}

      {/* YES 全屏祝贺 */}
      <AnimatePresence>
        {accepted && <YesOverlay onClose={() => setAccepted(false)} />}
      </AnimatePresence>
    </section>
  )
}

/* ---------- 金色烟花粒子 ---------- */

const PARTICLE_COLORS = [
  "hsl(40 90% 68%)", // gold-300
  "hsl(38 92% 50%)", // gold-500
  "hsl(42 92% 80%)", // gold-200
  "#ffffff",
  "hsl(18 70% 85%)", // blush
]

function ParticleBurst() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-[30%] z-20"
    >
      {Array.from({ length: 48 }, (_, i) => {
        const angle = (i / 48) * Math.PI * 2 + (i % 3) * 0.35
        const distance = 220 + (i % 5) * 60
        const color = PARTICLE_COLORS[i % PARTICLE_COLORS.length]
        return (
          <motion.span
            key={i}
            className="absolute h-2 w-2 rounded-full"
            style={{ background: color, boxShadow: `0 0 12px ${color}` }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance - 60,
              opacity: 0,
              scale: 0.2,
            }}
            transition={{
              duration: 1.4 + (i % 4) * 0.18,
              ease: "easeOut",
            }}
          />
        )
      })}
    </div>
  )
}

/* ---------- YES 祝贺层 ---------- */

function YesOverlay({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null)
  // Esc 关闭、焦点移入弹层并循环、关闭后回到触发按钮
  useDialogFocus(true, onClose, dialogRef)

  return (
    <motion.div
      ref={dialogRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-noir-bg/80 p-6 backdrop-blur-lg"
      role="dialog"
      aria-modal="true"
      aria-label="求婚成功"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ ...SPRING_MODAL, delay: 0.15 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-frame border border-primary/30 bg-noir-surface p-10 text-center shadow-lift md:p-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭"
          className="noir-glass absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-pill text-noir-muted transition-colors duration-fast ease-expo hover:text-noir-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-noir-surface"
        >
          <X className="h-5 w-5" strokeWidth={1.5} aria-hidden />
        </button>

        <motion.div
          initial={{ rotate: -20, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ ...SPRING_POP, delay: 0.3 }}
          className="mx-auto w-fit"
        >
          <RingIcon className="h-24 w-24" id="ring-gradient-overlay" />
        </motion.div>

        <p className="font-display mt-8 text-5xl font-semibold text-gold-gradient-noir md:text-6xl">
          She said
          <span className="block italic">YES</span>
        </p>
        <p className="mt-6 text-sm leading-relaxed text-noir-muted">
          {proposal.acceptedMessage}
        </p>
        <p className="mt-4 text-xs text-noir-muted">
          <span className="tabular">{site.proposalDate}</span> · {site.me} &amp; {site.you}
        </p>
      </motion.div>
    </motion.div>
  )
}

export default ProposalSection
