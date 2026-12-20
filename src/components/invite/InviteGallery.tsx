"use client"

import Image from "next/image"
import { useCallback, useRef, useState, type KeyboardEvent } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { gallery } from "@/data/invite"
import { useDialogFocus } from "@/hooks/use-dialog-focus"
import { cn } from "@/lib/utils"

/**
 * 婚纱照相册:错落网格(通栏大图 + 两列并排)+ 点击放大灯箱。
 * 灯箱复用全站 useDialogFocus(焦点移入 / Tab 循环 / Esc 关闭 / 还原触发元素),
 * 另支持左右方向键与左右按钮切换。
 */
export function InviteGallery() {
  const [index, setIndex] = useState<number | null>(null)
  const open = index !== null
  const dialogRef = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setIndex(null), [])
  useDialogFocus(open, close, dialogRef)

  const step = useCallback((dir: 1 | -1) => {
    setIndex((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length))
  }, [])

  const onDialogKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      step(1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      step(-1)
    }
  }

  const current = index !== null ? gallery[index] : null

  return (
    <>
      <div className="grid grid-cols-2 gap-2.5 md:gap-4">
        {gallery.map((p, i) => (
          <figure
            key={p.src}
            className={cn("flex flex-col", p.span === "full" ? "col-span-2" : "col-span-1")}
          >
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`查看大图：${p.alt}`}
              className="group relative block w-full overflow-hidden rounded-[3px] bg-[#ece4d6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ef]"
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                sizes={
                  p.span === "full"
                    ? "(min-width: 1024px) 960px, 100vw"
                    : "(min-width: 1024px) 472px, 50vw"
                }
                className="h-auto w-full object-cover transition-transform duration-1000 ease-expo group-hover:scale-[1.025]"
              />
            </button>
            {p.caption && (
              <figcaption className="mt-3 text-center font-display-cn text-[13px] tracking-[0.18em] text-[#5f5648] md:text-sm">
                {p.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {current && index !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="婚纱照大图"
          onKeyDown={onDialogKeyDown}
          className="fixed inset-0 z-[70] flex flex-col bg-[#14110e]/95 text-[#f5efe4] backdrop-blur-sm"
        >
          <div className="flex items-center justify-between px-4 py-3 md:px-6">
            <span className="tabular text-[11px] tracking-[0.3em] text-[#b9ae9b]">
              {String(index + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="关闭大图"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#f5efe4] transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a876]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* 点击图片以外的空白处关闭 */}
          <div
            className="relative flex flex-1 items-center justify-center px-3 md:px-20"
            onClick={close}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(-1)
              }}
              aria-label="上一张"
              className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/35 text-[#f5efe4] transition-colors duration-200 hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a876] md:left-5 md:h-12 md:w-12"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="92vw"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[76svh] w-auto max-w-full rounded-[2px] object-contain"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(1)
              }}
              aria-label="下一张"
              className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/35 text-[#f5efe4] transition-colors duration-200 hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a876] md:right-5 md:h-12 md:w-12"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <p className="min-h-[68px] px-6 pb-6 pt-4 text-center font-display-cn text-sm tracking-[0.12em] text-[#d8cdb8]">
            {current.caption ?? current.alt}
          </p>
        </div>
      )}
    </>
  )
}
