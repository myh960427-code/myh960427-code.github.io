"use client"

import { useState } from "react"
import Image, { type ImageProps } from "next/image"
import { Heart } from "lucide-react"
import type { PhotoFallback } from "@/data/site"
import { cn } from "@/lib/utils"

export type { PhotoFallback }

const DEFAULT_FALLBACK: PhotoFallback = { tone: "ph-2", icon: Heart }

interface PhotoProps extends Omit<ImageProps, "src" | "alt"> {
  src: string
  alt: string
  /** 照片缺失时的优雅占位(金色渐变 + 金线稿图标) */
  fallback?: PhotoFallback
}

/**
 * 智能照片组件:
 * - public/photos/ 下有真实照片 → 正常展示
 * - 缺失 → 降级为金色系占位,开箱即美
 */
export function Photo({
  src,
  alt,
  fallback = DEFAULT_FALLBACK,
  className,
  ...props
}: PhotoProps) {
  const [failed, setFailed] = useState(false)
  const { tone, icon: Icon } = fallback

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn("flex items-center justify-center", tone, className)}
      >
        <Icon className="h-11 w-11 text-gold-ink/55" strokeWidth={1.25} aria-hidden />
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
      {...props}
    />
  )
}
