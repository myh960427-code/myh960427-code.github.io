"use client"

import { motion, type Variants } from "framer-motion"
import { Parallax } from "@/components/effects/Parallax"
import { Photo } from "@/components/effects/Photo"
import { SectionShell } from "@/components/layout/SectionShell"
import { DraftTag, DRAFT_LABEL } from "@/components/ui/draft-tag"
import { story } from "@/data/site"
import { EASE_SOFT, viewportOnce } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * 其一 · 我们的故事(起笔)——
 * 这封信的开头:不逐年记事,只交代「故事从哪一天开始」。
 * 专属动效:行遮罩上浮 + 首段首字下沉 + 照片冲印纸 clip-path 擦除。
 * 带 data-reveal 的元素在 prefers-reduced-motion 下由 globals.css 直接呈现最终态。
 */

const maskGroup: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}

/** 行遮罩:外层 overflow-hidden,内层从下往上推上来 */
const lineRise: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 1.0, delay: 0.25, ease: EASE_SOFT } },
}

const softFade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9, delay: 0.45, ease: EASE_SOFT } },
}

/** 照片冲印纸:自上而下擦除展开 */
const printUnveil: Variants = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.25, ease: EASE_SOFT },
  },
}

const printZoom: Variants = {
  hidden: { scale: 1.08 },
  visible: { scale: 1, transition: { duration: 1.6, ease: EASE_SOFT } },
}

export function StorySection() {
  const { eyebrow, title, dateline, paragraphs, quote, photo } = story
  const hasDraftText = paragraphs.some((p) => p.placeholder)

  return (
    <SectionShell id="story">
      <div className="grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-14 lg:gap-20">
        {/* 文字:信的开头 */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={maskGroup}
          className="max-w-[34em]"
        >
          <div className="-my-1 overflow-hidden py-1">
            <motion.p
              variants={lineRise}
              data-reveal
              className="eyebrow mb-5 flex items-center gap-3"
            >
              <span aria-hidden className="h-px w-8 bg-gold-ink/50" />
              {eyebrow}
            </motion.p>
          </div>

          <h2 className="text-balance text-4xl font-semibold leading-[1.15] tracking-[-0.01em] md:text-6xl">
            <span className="-my-1 block overflow-hidden py-1">
              <motion.span variants={lineRise} data-reveal className="block">
                {title[0]}
                <span className="font-display-cn font-semibold text-gold-gradient">
                  {" "}
                  {title[1]}
                </span>
              </motion.span>
            </span>
          </h2>

          <div className="-my-1 mt-4 overflow-hidden py-1 md:mt-5">
            <motion.p
              variants={lineRise}
              data-reveal
              className="font-display text-sm italic tracking-[0.08em] text-secondary tabular md:text-base"
            >
              {dateline}
            </motion.p>
          </div>

          {/* 正文:一段一行,各自从遮罩下方升起 */}
          <div className="mt-9 space-y-6 md:mt-12">
            {paragraphs.map((p, i) => (
              <div key={i} className="-my-1 overflow-hidden py-1">
                <motion.p
                  variants={lineRise}
                  data-reveal
                  className={cn(
                    "text-base leading-[1.95] text-foreground/85 md:text-[17px] md:leading-[2]",
                    i === 0 &&
                      "first-letter:float-left first-letter:mr-3 first-letter:mt-1.5 first-letter:font-display-cn first-letter:text-[3.2rem] first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-gold-ink md:first-letter:mr-4 md:first-letter:text-[3.8rem]"
                  )}
                >
                  {p.text}
                </motion.p>
              </div>
            ))}
          </div>

          {hasDraftText && (
            <motion.div variants={softFade} data-reveal className="mt-6 flex">
              <DraftTag label={DRAFT_LABEL.text} />
            </motion.div>
          )}

          {/* 引语 */}
          <motion.blockquote
            variants={softFade}
            data-reveal
            className="mt-10 border-l-2 border-gold-ink/50 pl-6"
          >
            <p className="font-display-cn text-lg leading-[1.8] text-foreground md:text-xl">
              “{quote.text}”
            </p>
            <footer className="mt-3 text-sm text-secondary">—— {quote.author}</footer>
          </motion.blockquote>
        </motion.div>

        {/* 照片:一张冲印出来的照片,纸边 + 图注 */}
        <div>
          <Parallax speed={0.1}>
            <motion.figure
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="relative mx-auto w-full max-w-[24rem] md:max-w-[26rem]"
            >
              <motion.div
                variants={printUnveil}
                data-reveal
                className="rounded-inner border border-border/80 bg-card p-2.5 shadow-lift md:p-3"
              >
                <div className="overflow-hidden rounded-[10px]">
                  <motion.div variants={printZoom} data-reveal>
                    <Photo
                      src={photo.src}
                      alt={photo.alt}
                      fallback={photo.fallback}
                      width={640}
                      height={800}
                      sizes="(max-width: 768px) 88vw, 44vw"
                      className="h-[400px] w-full object-cover md:h-[500px] lg:h-[560px]"
                    />
                  </motion.div>
                </div>
              </motion.div>
              <motion.figcaption
                variants={softFade}
                data-reveal
                className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1"
              >
                <span className="font-display text-sm italic text-secondary">
                  {photo.caption}
                </span>
                {photo.placeholder && <DraftTag label={DRAFT_LABEL.photo} />}
              </motion.figcaption>
            </motion.figure>
          </Parallax>
        </div>
      </div>
    </SectionShell>
  )
}

export default StorySection
