"use client"

import { useRef, useState } from "react"
import { Music2, Pause } from "lucide-react"
import { music } from "@/data/invite"
import { cn } from "@/lib/utils"

/**
 * 邀请函背景音乐开关——
 * 与主站 MusicToggle 同款模式:invite.ts 的 music.src 留空时不渲染任何 DOM;
 * 填好曲目后出现右上角悬浮圆钮(避开安全区),点击播放 / 暂停,循环播放。
 * 不自动播放:浏览器与微信内置浏览器都拦截,首次播放必须由宾客手势触发。
 */
export function InviteMusic() {
  if (!music.src) return null
  return <MusicButton />
}

function MusicButton() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const title = music.title || "背景音乐"

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      return
    }
    try {
      await audio.play()
    } catch {
      // 浏览器拦截播放 / 文件缺失:保持暂停态,不抛错
      setPlaying(false)
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={music.src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? `暂停背景音乐：${title}` : `播放背景音乐：${title}`}
        style={{ top: "max(1rem, env(safe-area-inset-top))" }}
        className={cn(
          "fixed right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#dcd0bb] bg-[#faf6ef]/85 shadow-[0_4px_18px_rgba(34,30,26,0.12)] backdrop-blur transition-[color,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e]",
          playing ? "text-[#8a6a3e]" : "text-[#6b6152] hover:text-[#8a6a3e]"
        )}
      >
        {playing ? (
          <Pause className="h-5 w-5" strokeWidth={1.5} aria-hidden />
        ) : (
          <Music2 className="h-5 w-5" strokeWidth={1.5} aria-hidden />
        )}
      </button>
    </>
  )
}
