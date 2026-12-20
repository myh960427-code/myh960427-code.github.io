"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Heart } from "lucide-react"
import { EASE } from "@/lib/motion"
import { rsvp } from "@/data/invite"

/**
 * 结尾的小互动:「好,我会来」→「那就 5 月 3 日见」。
 * 纯页面内回应(不收集、不上传任何数据),给宾客一个小小的参与感。
 */
export function InviteRsvp() {
  const [accepted, setAccepted] = useState(false)

  return (
    <div className="mt-9 flex flex-col items-center">
      <motion.button
        type="button"
        onClick={() => setAccepted(true)}
        disabled={accepted}
        whileTap={accepted ? undefined : { scale: 0.96 }}
        className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#221e1a] px-8 text-[14px] tracking-[0.24em] text-[#f5efe4] transition-colors duration-300 hover:bg-[#3a332b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf6ef] disabled:cursor-default disabled:bg-[#8a6a3e]"
      >
        <Heart
          className="h-4 w-4"
          strokeWidth={1.5}
          fill={accepted ? "currentColor" : "none"}
          aria-hidden
        />
        {accepted ? rsvp.accepted : rsvp.button}
      </motion.button>

      <div aria-live="polite" className="min-h-[32px]">
        {accepted && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mt-4 text-[13px] tracking-[0.22em] text-[#8a6a3e]"
          >
            {rsvp.acceptedNote}
          </motion.p>
        )}
      </div>
    </div>
  )
}
