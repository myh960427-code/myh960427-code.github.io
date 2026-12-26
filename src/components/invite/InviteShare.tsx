"use client"

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import {
  Check,
  ChevronLeft,
  Copy,
  Download,
  Heart,
  ImageDown,
  Link2,
  Loader2,
  Share2,
  X,
} from "lucide-react"
import { useDialogFocus } from "@/hooks/use-dialog-focus"
import { groomName, invite, shareCopy, shareTargetFor } from "@/data/invite"
import { cn } from "@/lib/utils"
import { renderSharePoster } from "./share-poster"

type CopyKind = "text" | "link"

type PosterState =
  | { state: "idle" }
  | { state: "loading" }
  | { state: "ready"; url: string }
  | { state: "error" }

/**
 * 复制到剪贴板:
 * 1) 优先 navigator.clipboard(需要安全上下文与权限);
 * 2) 失败或被微信等内置浏览器禁用时,退回隐藏 textarea + execCommand("copy");
 * 3) 仍失败返回 false,由界面提示用户手动长按复制。
 */
async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* 继续走 textarea 兜底 */
  }
  let ta: HTMLTextAreaElement | null = null
  try {
    ta = document.createElement("textarea")
    ta.value = text
    ta.setAttribute("readonly", "")
    ta.style.position = "fixed"
    ta.style.top = "0"
    ta.style.left = "-9999px"
    ta.style.fontSize = "16px"
    ta.style.opacity = "0"
    document.body.appendChild(ta)
    ta.focus({ preventScroll: true })
    ta.select()
    ta.setSelectionRange(0, text.length)
    return document.execCommand("copy")
  } catch {
    return false
  } finally {
    ta?.remove()
  }
}

/** 把链接拆成可在「/」后换行的片段(wbr 不改变 textContent 与选中复制的内容) */
function urlWithBreaks(url: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let start = 0
  for (let i = 0; i < url.length; i++) {
    if (url[i] === "/" && url[i + 1] !== "/" && i + 1 < url.length) {
      nodes.push(url.slice(start, i + 1))
      nodes.push(<wbr key={i} />)
      start = i + 1
    }
  }
  if (start < url.length) nodes.push(url.slice(start))
  return nodes
}

/**
 * 邀请亲友 / 分享这份喜悦:
 * - 点击页面上的「邀请亲友」打开对话框(手机为底部抽屉,桌面居中);
 * - 复制邀请文字、复制婚礼邀请链接、展示邀请二维码、生成并保存邀请海报;
 * - 项目没有微信公众号 JS-SDK,不伪造原生分享,面板内给出清晰的微信手动转发指引。
 * - 复用全站 useDialogFocus(初始焦点 / Tab 循环 / Esc 关闭 / 关闭后焦点回退)与背景滚动锁。
 */
export function InviteShare() {
  const [open, setOpen] = useState(false)
  /** SSR 与首帧用主通道正式地址,挂载后按当前域名换成对应正式地址 */
  const [target, setTarget] = useState(() => shareTargetFor(""))
  const [copied, setCopied] = useState<CopyKind | null>(null)
  const [copyFailed, setCopyFailed] = useState(false)
  const [status, setStatus] = useState("")
  const [posterView, setPosterView] = useState(false)
  const [poster, setPoster] = useState<PosterState>({ state: "idle" })

  const dialogRef = useRef<HTMLDivElement>(null)
  const posterBtnRef = useRef<HTMLButtonElement>(null)
  const posterBackRef = useRef<HTMLButtonElement>(null)
  const copyTimer = useRef<number | null>(null)
  const posterRun = useRef(0)
  const visitedPoster = useRef(false)

  useEffect(() => {
    setTarget(shareTargetFor(window.location.hostname))
  }, [])

  const close = useCallback(() => setOpen(false), [])
  useDialogFocus(open, close, dialogRef)

  /* 窄屏(320px)标题在逗号后换行、后半句连同 ❤️ 一起不拆开 */
  const titleComma = shareCopy.panelTitle.lastIndexOf("，") + 1
  const titleLead = titleComma > 0 ? shareCopy.panelTitle.slice(0, titleComma) : shareCopy.panelTitle
  const titleTail = titleComma > 0 ? shareCopy.panelTitle.slice(titleComma).trim() : ""

  /* 打开时锁背景滚动,关闭还原 */
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  /* 关闭后重置内部状态,下次打开回到主视图 */
  useEffect(() => {
    if (open) return
    visitedPoster.current = false
    posterRun.current += 1
    setCopied(null)
    setCopyFailed(false)
    setStatus("")
    setPosterView(false)
    setPoster({ state: "idle" })
    if (copyTimer.current) {
      window.clearTimeout(copyTimer.current)
      copyTimer.current = null
    }
  }, [open])

  /* 主视图 ↔ 海报视图切换时把焦点送到合理位置(避免焦点掉回 body) */
  useEffect(() => {
    if (!open) return
    if (posterView) posterBackRef.current?.focus()
    else if (visitedPoster.current) posterBtnRef.current?.focus()
  }, [posterView, open])

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
    },
    []
  )

  const copy = async (kind: CopyKind, value: string, doneText: string) => {
    const ok = await writeClipboard(value)
    if (copyTimer.current) window.clearTimeout(copyTimer.current)
    if (ok) {
      setCopyFailed(false)
      setCopied(kind)
      setStatus(doneText)
      copyTimer.current = window.setTimeout(() => {
        setCopied(null)
        setStatus("")
      }, 2400)
    } else {
      setCopied(null)
      setCopyFailed(true)
      setStatus(shareCopy.copyFailed)
    }
  }

  const openPoster = async () => {
    const run = ++posterRun.current
    visitedPoster.current = true
    setPosterView(true)
    setPoster({ state: "loading" })
    try {
      const url = await renderSharePoster({ qrSrc: target.qr })
      if (posterRun.current !== run) return
      setPoster({ state: "ready", url })
      setStatus("邀请海报已生成")
    } catch {
      if (posterRun.current !== run) return
      setPoster({ state: "error" })
      setStatus(shareCopy.posterError)
    }
  }

  return (
    <>
      <div className="mt-7 flex flex-col items-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[#8a6a3e] bg-[#fdfaf4] px-8 text-[14px] tracking-[0.24em] text-[#7a5c33] shadow-[0_10px_30px_rgba(34,30,26,0.06)] transition-colors duration-300 hover:bg-[#8a6a3e] hover:text-[#faf6ef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ef]"
        >
          <Share2 className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          {shareCopy.trigger}
        </button>
        <p className="mt-3.5 text-[12px] tracking-[0.16em] text-[#7a6d5a]">{shareCopy.triggerNote}</p>
      </div>

      {/*
        通过 Portal 挂到 body:页面区块用 framer-motion 的 RevealItem 做入场动画,
        动画期间祖先元素带 transform 会改变 position: fixed 的包含块,
        否则在入场动画没结束时打开面板,面板会被缩进内容列并错位。
      */}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex items-end justify-center bg-[#14110e]/60 backdrop-blur-[2px] sm:items-center sm:p-6"
            onClick={close}
          >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="invite-share-title"
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92svh] w-full max-w-[560px] flex-col overflow-hidden rounded-t-[22px] border border-[#e3d9c8] bg-[#faf6ef] text-left shadow-[0_-18px_60px_rgba(20,17,14,0.28)] sm:rounded-[18px] sm:shadow-[0_28px_80px_rgba(20,17,14,0.32)]"
            style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
          >
            {/* 固定头部:小标签 + 标题 + 关闭按钮(不随内容滚动,避免遮挡卡片) */}
            <div className="relative shrink-0 border-b border-[#ece3d3] px-4 pb-3.5 pt-5 sm:px-7 sm:pb-4 sm:pt-6">
              <div className="flex items-center gap-2 pr-12">
                <span
                  aria-hidden
                  className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[4px] bg-[#a3372c] font-display-cn text-[12px] leading-none text-[#faf6ef]"
                >
                  囍
                </span>
                <p className="inv-label">{shareCopy.label}</p>
              </div>
              <h2
                id="invite-share-title"
                className="mt-2.5 pr-10 font-display-cn text-[21px] font-semibold leading-[1.4] tracking-[0.06em] text-[#221e1a] sm:text-[24px]"
              >
                {titleLead}
                {titleTail ? <span className="inline-block whitespace-nowrap">{titleTail}</span> : null}
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="关闭分享面板"
                className="absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full border border-[#e3d9c8] bg-[#fdfaf4] text-[#6b6152] transition-colors duration-200 hover:bg-[#f2ebde] hover:text-[#221e1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e] sm:right-5 sm:top-5"
              >
                <X className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-6 pt-4 sm:px-7 sm:pb-7 sm:pt-5">
              {!posterView ? (
                <>
                  {/* 1 · 邀请文字 */}
                  <section className="mt-4 rounded-[10px] border border-[#e3d9c8] bg-[#fdfaf4] p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display-cn text-[14px] font-semibold tracking-[0.16em] text-[#221e1a]">
                        {shareCopy.textTitle}
                      </h3>
                      <span className="text-[10px] tracking-[0.24em] text-[#8a6a3e]">INVITE TEXT</span>
                    </div>
                    <p className="mt-2.5 max-h-[128px] select-text overflow-y-auto overscroll-contain whitespace-pre-line rounded-[6px] border border-[#ece3d3] bg-[#f7f2e8] px-3.5 py-3 text-[13px] leading-[1.85] tracking-[0.02em] text-[#4c443a]">
                      {shareCopy.inviteText}
                    </p>
                    <button
                      type="button"
                      onClick={() => copy("text", shareCopy.inviteText, shareCopy.copyTextDone)}
                      className={cn(
                        "mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-[13px] tracking-[0.2em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdfaf4]",
                        copied === "text"
                          ? "bg-[#8a6a3e] text-[#faf6ef]"
                          : "bg-[#221e1a] text-[#f5efe4] hover:bg-[#3a332b]"
                      )}
                    >
                      {copied === "text" ? (
                        <Check className="h-4 w-4" strokeWidth={1.8} aria-hidden />
                      ) : (
                        <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                      )}
                      {copied === "text" ? shareCopy.copyTextDone : shareCopy.copyText}
                    </button>
                  </section>

                  {/* 2 + 3 · 婚礼邀请二维码 + 复制邀请链接 */}
                  <section className="mt-3 rounded-[10px] border border-[#e3d9c8] bg-[#fdfaf4] p-4">
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      <div className="shrink-0 rounded-[8px] border border-[#e3d9c8] bg-white p-1.5 shadow-[0_6px_18px_rgba(34,30,26,0.06)]">
                        <img
                          src={target.qr}
                          alt={`婚礼邀请二维码：扫码打开 ${target.url}`}
                          width={656}
                          height={656}
                          draggable={false}
                          className="h-[104px] w-[104px] rounded-[4px] sm:h-[124px] sm:w-[124px]"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display-cn text-[14px] font-semibold tracking-[0.16em] text-[#221e1a]">
                          {shareCopy.qrTitle}
                        </h3>
                        <p className="mt-1.5 text-[12px] leading-[1.75] tracking-[0.03em] text-[#6b6152]">
                          {shareCopy.qrNote}
                        </p>
                      </div>
                    </div>
                    {/* 邀请链接单独一行展示(整行宽度,避免窄列把域名从中间折断) */}
                    <p className="mt-3 select-text rounded-[5px] border border-[#ece3d3] bg-[#f7f2e8] px-3 py-2 text-[11px] leading-[1.6] tracking-[0.02em] text-[#7a5c33]">
                      {urlWithBreaks(target.url)}
                    </p>
                    <div className="mt-3 h-px bg-[#ece3d3]" />
                    <button
                      type="button"
                      onClick={() => copy("link", target.url, shareCopy.copyLinkDone)}
                      className={cn(
                        "mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border text-[13px] tracking-[0.2em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdfaf4]",
                        copied === "link"
                          ? "border-[#8a6a3e] bg-[#8a6a3e] text-[#faf6ef]"
                          : "border-[#8a6a3e] text-[#7a5c33] hover:bg-[#8a6a3e] hover:text-[#faf6ef]"
                      )}
                    >
                      {copied === "link" ? (
                        <Check className="h-4 w-4" strokeWidth={1.8} aria-hidden />
                      ) : (
                        <Link2 className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                      )}
                      {copied === "link" ? shareCopy.copyLinkDone : shareCopy.copyLink}
                    </button>
                  </section>

                  {/* 4 · 保存邀请海报 */}
                  <section className="mt-3 rounded-[10px] border border-[#e3d9c8] bg-[#fdfaf4] p-4">
                    <div className="flex items-start gap-3.5">
                      <span
                        aria-hidden
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e3d9c8] bg-[#f7f2e8] text-[#8a6a3e]"
                      >
                        <ImageDown className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display-cn text-[14px] font-semibold tracking-[0.16em] text-[#221e1a]">
                          {shareCopy.posterTitle}
                        </h3>
                        <p className="mt-1.5 text-[12px] leading-[1.75] tracking-[0.03em] text-[#6b6152]">
                          {shareCopy.posterNote}
                        </p>
                      </div>
                    </div>
                    <button
                      ref={posterBtnRef}
                      type="button"
                      onClick={openPoster}
                      className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#8a6a3e] text-[13px] tracking-[0.2em] text-[#7a5c33] transition-colors duration-300 hover:bg-[#8a6a3e] hover:text-[#faf6ef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdfaf4]"
                    >
                      <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                      {shareCopy.posterButton}
                    </button>
                  </section>

                  {/* 手动转发指引(没有公众号 JS-SDK,如实说明网页不能直接呼出微信原生分享) */}
                  <div className="mt-4 rounded-[10px] border border-dashed border-[#d8c9b0] bg-[#f7f1e6] px-4 py-3.5">
                    <p className="flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.16em] text-[#6f5327]">
                      <Share2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
                      {shareCopy.manualTitle}
                    </p>
                    <p className="mt-1.5 text-[12px] leading-[1.8] tracking-[0.03em] text-[#4c443a]">
                      {shareCopy.manualStep}
                    </p>
                    <p className="mt-1 text-[11px] leading-[1.75] tracking-[0.02em] text-[#6b6152]">
                      {shareCopy.manualNote}
                    </p>
                  </div>

                  {copyFailed && (
                    <p
                      role="alert"
                      className="mt-3 text-center text-[12px] leading-relaxed tracking-[0.04em] text-[#a3372c]"
                    >
                      {shareCopy.copyFailed}
                    </p>
                  )}
                </>
              ) : (
                <div className="mt-3 flex flex-col items-center">
                  <div className="flex w-full items-center justify-between">
                    <button
                      ref={posterBackRef}
                      type="button"
                      onClick={() => setPosterView(false)}
                      className="-ml-2 inline-flex h-10 items-center gap-1 rounded-full px-2 text-[12px] tracking-[0.16em] text-[#6b6152] transition-colors duration-200 hover:text-[#221e1a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e]"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                      {shareCopy.posterBack}
                    </button>
                    <span className="text-[10px] tracking-[0.24em] text-[#8a6a3e]">WEDDING POSTER</span>
                  </div>

                  {poster.state === "loading" && (
                    <div className="flex h-[300px] flex-col items-center justify-center gap-3 text-[#8a6a3e]">
                      <Loader2 className="h-6 w-6 animate-spin" strokeWidth={1.5} aria-hidden />
                      <p className="text-[13px] tracking-[0.16em] text-[#6b6152]">
                        {shareCopy.posterGenerating}
                      </p>
                    </div>
                  )}

                  {poster.state === "error" && (
                    <div className="flex flex-col items-center py-10 text-center">
                      <p className="text-[13px] leading-[1.8] tracking-[0.04em] text-[#6b6152]">
                        {shareCopy.posterError}
                      </p>
                      <button
                        type="button"
                        onClick={openPoster}
                        className="mt-4 inline-flex h-10 items-center justify-center rounded-full border border-[#8a6a3e] px-6 text-[13px] tracking-[0.18em] text-[#7a5c33] transition-colors duration-300 hover:bg-[#8a6a3e] hover:text-[#faf6ef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e]"
                      >
                        {shareCopy.posterRetry}
                      </button>
                    </div>
                  )}

                  {poster.state === "ready" && (
                    <>
                      <img
                        src={poster.url}
                        alt={`${groomName} & ${invite.bride} 婚礼邀请海报`}
                        draggable={false}
                        className="mt-2 block h-auto max-h-[50svh] w-auto max-w-[240px] rounded-[6px] border border-[#e3d9c8] shadow-[0_16px_40px_rgba(34,30,26,0.16)] sm:max-h-[56svh] sm:max-w-[300px]"
                      />
                      <p className="mt-4 flex items-center gap-1.5 text-[13px] tracking-[0.14em] text-[#221e1a]">
                        <Heart
                          className="h-3.5 w-3.5 text-[#a3372c]"
                          fill="currentColor"
                          strokeWidth={0}
                          aria-hidden
                        />
                        {shareCopy.posterLongPress}
                      </p>
                      <p className="mt-1.5 text-center text-[11px] leading-[1.7] tracking-[0.03em] text-[#6b6152]">
                        {shareCopy.posterLongPressNote}
                      </p>
                      <a
                        href={poster.url}
                        download={shareCopy.posterFile}
                        className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#221e1a] px-8 text-[13px] tracking-[0.2em] text-[#f5efe4] transition-colors duration-300 hover:bg-[#3a332b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ef]"
                      >
                        <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden />
                        {shareCopy.posterDownload}
                      </a>
                    </>
                  )}
                </div>
              )}
            </div>

            <p role="status" aria-live="polite" className="sr-only">
              {status}
            </p>
          </div>
          </div>,
          document.body
        )}
    </>
  )
}
