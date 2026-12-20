"use client"

import { useRef, useState } from "react"
import { Music2, Pause } from "lucide-react"
import { music } from "@/data/site"
import { cn } from "@/lib/utils"

/**
 * 背景音乐开关(P1)——
 * 在 src/data/site.ts 的 music 里填好曲目后才会渲染;没有配置时不出现任何 DOM。
 * 不自动播放(浏览器会拦截,也打扰访客),由访客点击后循环播放。
 * 放在顶栏右侧、与主题切换同一规格的 40×40 glass-chrome 圆钮;播放时图标变为暂停并点亮文字金。
 */
export function MusicToggle() {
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
        aria-label={playing ? `暂停背景音乐:${title}` : `播放背景音乐:${title}`}
        className={cn(
          "glass-chrome flex h-10 w-10 items-center justify-center rounded-pill transition-[color,box-shadow] duration-fast ease-expo hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          playing ? "text-gold-ink" : "text-muted-foreground hover:text-gold-ink"
        )}
      >
        {playing ? (
          <Pause className="h-4 w-4" strokeWidth={1.5} aria-hidden />
        ) : (
          <Music2 className="h-4 w-4" strokeWidth={1.5} aria-hidden />
        )}
      </button>
    </>
  )
}
