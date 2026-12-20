import type { Metadata } from "next"
import { Navbar } from "@/components/layout/Navbar"
import { SectionDots } from "@/components/layout/SectionDots"
import { Hero } from "@/components/sections/Hero"
import { StorySection } from "@/components/sections/StorySection"
import { TimelineSection } from "@/components/sections/TimelineSection"
import { AlbumSection } from "@/components/sections/AlbumSection"
import { DataSection } from "@/components/sections/DataSection"
import { LetterSection } from "@/components/sections/LetterSection"
import { ProposalSection } from "@/components/sections/ProposalSection"

export const metadata: Metadata = {
  openGraph: {
    /* 分享卡:页面级显式指定(postbuild 转出的带扩展名静态图,微信抓取友好),
       会覆盖同段 app/opengraph-image.tsx 自动生成的无扩展名 URL */
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "见字如面" }],
  },
  twitter: {
    images: ["/og.png"],
  },
}

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <SectionDots />
      <Hero />
      <StorySection />
      <TimelineSection />
      <AlbumSection />
      <DataSection />
      <LetterSection />
      <ProposalSection />
    </main>
  )
}
