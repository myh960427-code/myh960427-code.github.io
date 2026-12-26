"use client"

import { useEffect, useState, type FormEvent } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Heart, Loader2 } from "lucide-react"
import { EASE } from "@/lib/motion"
import { rsvp } from "@/data/invite"
import { cn } from "@/lib/utils"

type Phase = "closed" | "open" | "submitting" | "done"

/** 本地确认标记:同一设备重复打开不再打扰;换设备重访会再次邀请 */
const STORAGE_KEY = "wedding-rsvp-confirmed"

/**
 * 结尾赴宴确认:「好,我会来」→ 展开真实表单 → 提交到 Netlify Forms。
 * - 仅在 *.netlify.app 域名下真实提交(Netlify 平台原生表单,数据在其控制台 Forms 面板查看);
 *   其他域名(如 GitHub Pages 镜像)优雅降级为正式链接提示,不产生无效请求。
 * - 姓名必填;同行人数、祝福、手机号选填。
 * - 已确认过的宾客直接看到问候,不重复打扰。
 */
export function InviteRsvp() {
  const [phase, setPhase] = useState<Phase>("closed")
  /** null = 还没在客户端检测出当前域名是否支持提交 */
  const [netlify, setNetlify] = useState<boolean | null>(null)
  const [name, setName] = useState("")
  const [party, setParty] = useState(rsvp.partyOptions[0])
  const [wish, setWish] = useState("")
  const [phone, setPhone] = useState("")
  const [error, setError] = useState(false)

  useEffect(() => {
    setNetlify(/(^|\.)netlify\.app$/i.test(window.location.hostname))
    try {
      if (window.localStorage.getItem(STORAGE_KEY)) setPhase("done")
    } catch {
      /* 隐私模式等场景忽略 */
    }
  }, [])

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!netlify) return
    setError(false)
    setPhase("submitting")

    /* Netlify Forms 同源 AJAX:与构建产物里的静态注册表单共用 form-name */
    const body = new URLSearchParams()
    body.set("form-name", rsvp.formName)
    body.set("name", name.trim())
    body.set("party", party)
    body.set("wish", wish.trim())
    body.set("phone", phone.trim())

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      try {
        window.localStorage.setItem(STORAGE_KEY, "1")
      } catch {
        /* 忽略 */
      }
      setPhase("done")
    } catch {
      setError(true)
      setPhase("open")
    }
  }

  return (
    <div className="mt-9 flex w-full flex-col items-center">
      <AnimatePresence mode="wait">
        {phase === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            aria-live="polite"
            className="flex flex-col items-center"
          >
            <Heart className="h-6 w-6 text-[#8a6a3e]" fill="currentColor" strokeWidth={1.5} aria-hidden />
            <p className="mt-4 font-display-cn text-[15px] tracking-[0.18em] text-[#221e1a]">
              {rsvp.doneTitle}
            </p>
            <p className="mt-2 text-[13px] tracking-[0.22em] text-[#8a6a3e]">{rsvp.doneNote}</p>
          </motion.div>
        ) : phase === "open" || phase === "submitting" ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="w-full max-w-[400px]"
          >
            {netlify === false ? (
              <div className="rounded-[4px] border border-dashed border-[#dcd0bb] bg-[#fdfaf4] p-6 text-center">
                <p className="text-[13px] leading-relaxed tracking-[0.08em] text-[#6b6152]">
                  {rsvp.fallbackNote}
                </p>
                <a
                  href={rsvp.fallbackLink}
                  className="mt-4 inline-flex h-11 items-center justify-center rounded-full border border-[#8a6a3e] px-7 text-[13px] tracking-[0.2em] text-[#8a6a3e] transition-colors duration-300 hover:bg-[#8a6a3e] hover:text-[#f5efe4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ef]"
                >
                  {rsvp.fallbackLinkLabel}
                </a>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="rounded-[4px] border border-[#e0d5c0] bg-[#fdfaf4] p-6 text-left shadow-[0_12px_40px_rgba(34,30,26,0.06)]"
              >
                {/* 姓名(必填) */}
                <label className="block">
                  <span className="text-[11px] tracking-[0.3em] text-[#8a6a3e]">{rsvp.nameLabel}</span>
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    maxLength={30}
                    autoComplete="name"
                    placeholder={rsvp.namePlaceholder}
                    className="mt-2 h-12 w-full rounded-[3px] border border-[#dcd0bb] bg-white/80 px-4 text-[16px] text-[#221e1a] placeholder:text-[#b3a893] focus:border-[#8a6a3e] focus:outline-none focus:ring-2 focus:ring-[#8a6a3e]/20"
                  />
                </label>

                {/* 同行人数(按钮组,默认 1 人) */}
                <fieldset className="mt-5">
                  <legend className="text-[11px] tracking-[0.3em] text-[#8a6a3e]">{rsvp.partyLabel}</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {rsvp.partyOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setParty(opt)}
                        aria-pressed={party === opt}
                        className={cn(
                          "h-10 rounded-full border px-4 text-[14px] tracking-[0.08em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e]",
                          party === opt
                            ? "border-[#221e1a] bg-[#221e1a] text-[#f5efe4]"
                            : "border-[#dcd0bb] bg-transparent text-[#5f5648] hover:border-[#b79a6c]"
                        )}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* 祝福(选填) */}
                <label className="mt-5 block">
                  <span className="text-[11px] tracking-[0.3em] text-[#8a6a3e]">{rsvp.wishLabel}</span>
                  <textarea
                    name="wish"
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    rows={3}
                    maxLength={200}
                    placeholder={rsvp.wishPlaceholder}
                    className="mt-2 w-full resize-none rounded-[3px] border border-[#dcd0bb] bg-white/80 px-4 py-3 text-[16px] leading-relaxed text-[#221e1a] placeholder:text-[#b3a893] focus:border-[#8a6a3e] focus:outline-none focus:ring-2 focus:ring-[#8a6a3e]/20"
                  />
                </label>

                {/* 手机号(选填) */}
                <label className="mt-5 block">
                  <span className="text-[11px] tracking-[0.3em] text-[#8a6a3e]">{rsvp.phoneLabel}</span>
                  <input
                    type="tel"
                    name="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={20}
                    placeholder={rsvp.phonePlaceholder}
                    className="mt-2 h-12 w-full rounded-[3px] border border-[#dcd0bb] bg-white/80 px-4 text-[16px] text-[#221e1a] placeholder:text-[#b3a893] focus:border-[#8a6a3e] focus:outline-none focus:ring-2 focus:ring-[#8a6a3e]/20"
                  />
                </label>

                {error && (
                  <p role="alert" className="mt-4 text-[12px] leading-relaxed tracking-[0.08em] text-[#a05a3c]">
                    {rsvp.errorNote}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={phase === "submitting"}
                  className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#221e1a] text-[14px] tracking-[0.24em] text-[#f5efe4] transition-colors duration-300 hover:bg-[#3a332b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdfaf4] disabled:cursor-wait disabled:bg-[#3a332b]"
                >
                  {phase === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} aria-hidden />
                      {rsvp.submittingLabel}
                    </>
                  ) : (
                    rsvp.submitLabel
                  )}
                </button>
              </form>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="closed"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex flex-col items-center"
          >
            <motion.button
              type="button"
              onClick={() => setPhase("open")}
              whileTap={{ scale: 0.96 }}
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#221e1a] px-8 text-[14px] tracking-[0.24em] text-[#f5efe4] transition-colors duration-300 hover:bg-[#3a332b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ef]"
            >
              <Heart className="h-4 w-4" strokeWidth={1.5} aria-hidden />
              {rsvp.button}
            </motion.button>
            <p className="mt-4 text-[12px] tracking-[0.2em] text-[#9b8f7c]">{rsvp.formIntro}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
