"use client"

import { useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Expand, X } from "lucide-react"
import { Parallax } from "@/components/effects/Parallax"
import { Photo } from "@/components/effects/Photo"
import { Reveal, RevealItem } from "@/components/effects/Reveal"
import { SectionShell } from "@/components/layout/SectionShell"
import { DraftTag, DRAFT_LABEL } from "@/components/ui/draft-tag"
import { album, eyebrowOf, type Photo as PhotoType } from "@/data/site"
import { useDialogFocus } from "@/hooks/use-dialog-focus"
import { EASE } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * 其三 · 回忆相册 ——
 * 三列照片墙,桌面端各自以不同速度视差滚动,点击进入全屏 Lightbox(共享元素动画)。
 * 照片 / 配文为示例时挂「示例配图」标签;灯箱支持 Esc 关闭与焦点还原。
 */
export function AlbumSection() {
  const [selected, setSelected] = useState<PhotoType | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  useDialogFocus(selected !== null, () => setSelected(null), dialogRef)

  const columns = [
    [album[0], album[3]],
    [album[1], album[4]],
    [album[2], album[5]],
  ]
  const speeds = [0.1, -0.06, 0.14]
  const aspects = ["aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[3/4]", "aspect-[4/5]", "aspect-square"]
  const hasDraft = album.some((photo) => photo.placeholder)

  return (
    <SectionShell
      id="album"
      eyebrow={eyebrowOf("album")}
      title={
        <>
          每一帧,
          <span className="font-display-cn font-semibold text-gold-gradient">都是心动</span>
        </>
      }
    >
      {hasDraft && (
        <Reveal className="mb-5 flex">
          <RevealItem>
            <DraftTag label={DRAFT_LABEL.photo} />
          </RevealItem>
        </Reveal>
      )}

      <Reveal className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6" stagger={0.08}>
        {columns.map((photos, colIndex) => (
          <Parallax
            key={colIndex}
            speed={speeds[colIndex]}
            className={cn("space-y-4 md:space-y-6", colIndex === 2 && "hidden md:block")}
          >
            {photos.map((photo) => {
              const aspect = aspects[album.indexOf(photo)]
              return (
                <RevealItem key={photo.id}>
                  <motion.button
                    type="button"
                    layoutId={`photo-${photo.id}`}
                    onClick={() => setSelected(photo)}
                    aria-label={`放大查看:${photo.alt}`}
                    aria-haspopup="dialog"
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-card shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <Photo
                      src={photo.src}
                      alt={photo.alt}
                      fallback={photo.fallback}
                      width={600}
                      height={800}
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className={cn(
                        "w-full object-cover transition-transform duration-slow ease-expo group-hover:scale-[1.04]",
                        aspect
                      )}
                    />
                    {/* 悬停遮罩 */}
                    <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-noir-bg/55 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-base ease-expo group-hover:opacity-100">
                      <span className="text-left text-sm text-noir-text/90">
                        {photo.alt}
                      </span>
                      <Expand className="h-4 w-4 text-noir-muted" strokeWidth={1.5} aria-hidden />
                    </span>
                  </motion.button>
                </RevealItem>
              )
            })}
          </Parallax>
        ))}
      </Reveal>

      {/* 全屏 Lightbox —— 共享元素动画,固定 Noir 深色场景 */}
      <AnimatePresence>
        {selected && (
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-noir-bg/80 p-5 backdrop-blur-md md:p-12"
            role="dialog"
            aria-modal="true"
            aria-label={selected.alt}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="关闭"
              className="noir-glass absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-pill text-noir-text transition-[transform,background-color] duration-fast ease-expo hover:scale-105 hover:bg-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-noir-bg"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden />
            </button>

            <motion.figure
              layoutId={`photo-${selected.id}`}
              transition={{ duration: 0.5, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-full max-w-full flex-col items-center"
            >
              {/* 固定 4:5 画框:真实照片 object-contain 居中;占位状态填满同一尺寸,不会缩成一条小胶囊 */}
              <div className="relative aspect-[4/5] max-h-[min(82vh,680px)] w-[min(88vw,544px)] max-w-full overflow-hidden rounded-card bg-white/[0.04] shadow-lift">
                <Photo
                  src={selected.src}
                  alt={selected.alt}
                  fallback={selected.fallback}
                  fill
                  sizes="(max-width: 768px) 88vw, 544px"
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-sm text-noir-muted">
                {selected.alt}
                {selected.placeholder && (
                  <DraftTag label={DRAFT_LABEL.pending} tone="noir" />
                )}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  )
}

export default AlbumSection
