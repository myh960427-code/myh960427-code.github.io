import type { Metadata } from "next"
import Image from "next/image"
import { ChevronDown, MapPin } from "lucide-react"
import { Reveal, RevealItem } from "@/components/effects/Reveal"
import { DraftTag } from "@/components/ui/draft-tag"
import { InviteCountdown } from "@/components/invite/InviteCountdown"
import { InviteGallery } from "@/components/invite/InviteGallery"
import { InviteMusic } from "@/components/invite/InviteMusic"
import { InviteRsvp } from "@/components/invite/InviteRsvp"
import { InviteShare } from "@/components/invite/InviteShare"
import { InviteSunsetBackdrop } from "@/components/invite/InviteSunsetBackdrop"
import {
  daysTogetherAtWedding,
  details,
  gallerySection,
  groomName,
  groomPending,
  invitation,
  invite,
  metDotted,
  ogCopy,
  quote,
  rsvp,
  sealPhoto,
  shareCopy,
  story,
  storySection,
  venue,
  weddingDigits,
  weddingDotted,
  weddingWeekday,
} from "@/data/invite"
import { cn } from "@/lib/utils"

/*
 * 分享元数据(2026-12-26 微信分享体验升级):
 * - 标题/描述按用户指定文案逐字设置(见 ogCopy);
 * - og:image 由 metadataBase(NEXT_PUBLIC_SITE_URL)补全为 HTTPS 绝对地址,构建时生成 /invite-og.jpg(1200×630);
 * - 项目没有微信公众号 JS-SDK,分享卡片由微信客户端抓取 title / description / og:* 生成,不在前端伪造原生分享。
 */
export const metadata: Metadata = {
  title: ogCopy.title,
  description: ogCopy.description,
  openGraph: {
    title: ogCopy.title,
    description: ogCopy.description,
    url: "/invite/",
    siteName: ogCopy.title,
    type: "website",
    locale: "zh_CN",
    /* 分享卡:postbuild 阶段由 /invite/opengraph-image 转 JPEG(带扩展名,微信抓取友好) */
    images: [{ url: "/invite-og.jpg", width: 1200, height: 630, type: "image/jpeg", alt: ogCopy.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: ogCopy.title,
    description: ogCopy.description,
    images: ["/invite-og.jpg"],
  },
}

/** 小装饰:两条细线夹一枚菱形 */
function Ornament({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "mx-auto inline-flex items-center gap-2.5",
        tone === "dark" ? "[&>i:first-child]:bg-[#6d604d] [&>i:last-child]:bg-[#6d604d]" : "",
        className
      )}
    >
      <i className={cn("h-px w-10 md:w-14", tone === "dark" ? "bg-[#6d604d]" : "bg-[#c9b48d]")} />
      <i className="h-1.5 w-1.5 rotate-45 bg-[#b79a6c]" />
      <i className={cn("h-px w-10 md:w-14", tone === "dark" ? "bg-[#6d604d]" : "bg-[#c9b48d]")} />
    </span>
  )
}

export default function InvitePage() {
  /** 引言在逗号处固定断行,避免宽屏下把「样子。」单独甩到下一行 */
  const [quoteLine1, quoteLine2] = quote.text.split("，")
  return (
    <main className="invite-root min-h-dvh font-display-cn">
      {/* 背景音乐开关:music.src 留空时不渲染(配置在 src/data/invite.ts) */}
      <InviteMusic />
      {/* ============ 1 · 封面 ============ */}
      <section className="relative flex h-[100svh] min-h-[600px] flex-col overflow-hidden md:max-h-[1000px]">
        <div className="absolute inset-0">
          <Image
            src="/photos/wedding/hero.jpg"
            alt="欧式拱门前，我吻她的手，头纱在阳光里飘起"
            fill
            priority
            sizes="100vw"
            className="animate-kenburns object-cover object-[58%_50%] md:object-[58%_62%]"
          />
          {/* 顶部轻奶油渐层:让顶部小字在亮色建筑上也清晰 */}
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#faf6ef]/75 to-transparent" />
          {/* 底部奶油渐层:与下一段无缝衔接,承载名字与引子 */}
          <div className="absolute inset-x-0 bottom-0 h-[54%] bg-gradient-to-t from-[#faf6ef] via-[#faf6ef]/90 via-45% to-transparent" />
        </div>

        <Reveal mode="mount" stagger={0.12} className="relative z-10 flex flex-col items-center px-6 pt-7 text-center md:pt-10">
          <RevealItem>
            <p className="text-[11px] font-medium tracking-[0.46em] text-[#221e1a]/80 md:text-xs">
              WEDDING INVITATION
            </p>
          </RevealItem>
          <RevealItem>
            <p className="mt-2 text-[12px] tracking-[0.5em] text-[#221e1a]/70">婚礼邀请函</p>
          </RevealItem>
        </Reveal>

        <div className="relative z-10 mt-auto px-5 pb-9 text-center md:pb-14">
          <Reveal mode="mount" stagger={0.12} delay={0.15} className="flex flex-col items-center">
            <RevealItem>
              <h1 className="flex flex-wrap items-center justify-center gap-x-2.5 font-display-cn text-[30px] font-semibold leading-tight tracking-[0.14em] text-[#221e1a] md:gap-x-4 md:text-[52px]">
                <span>{invite.bride}</span>
                <span className="font-display text-[0.72em] font-normal italic tracking-normal text-[#8a6a3e]">
                  &amp;
                </span>
                <span className="inline-flex items-center gap-2">
                  {groomName}
                  {groomPending && <DraftTag label="待补" className="translate-y-[2px]" />}
                </span>
              </h1>
            </RevealItem>
            <RevealItem>
              <p className="mt-5 font-display-cn text-[16px] font-semibold tracking-[0.3em] text-[#221e1a] md:text-[20px]">
                {invitation.coverTitle}
              </p>
            </RevealItem>
            <RevealItem>
              <p className="mt-3 text-[13px] tracking-[0.2em] text-[#6b6152] md:text-[14px]">
                {invitation.coverLine}
              </p>
            </RevealItem>
            <RevealItem>
              <ChevronDown
                aria-hidden
                strokeWidth={1.5}
                className="mt-4 h-4 w-4 animate-bounce text-[#8a6a3e]"
              />
            </RevealItem>
          </Reveal>
        </div>
      </section>

      {/* ============ 2 · 邀请辞 ============ */}
      <section className="px-6 py-20 md:py-28">
        <Reveal stagger={0.1} className="mx-auto flex max-w-[640px] flex-col items-center text-center">
          <RevealItem>
            <Ornament />
          </RevealItem>
          <RevealItem>
            <p className="inv-label mt-7">{invitation.label}</p>
          </RevealItem>
          <RevealItem>
            <div className="mt-8 max-w-[560px] font-display-cn text-[20px] leading-[1.95] tracking-[0.05em] text-[#221e1a] md:text-[25px]">
              {invitation.lead.map((line, i) => (
                <p
                  key={line}
                  className={cn(
                    i > 0 && "mt-3.5",
                    i === invitation.lead.length - 1 && "mt-5 text-[#8a6a3e]"
                  )}
                >
                  {line}
                </p>
              ))}
            </div>
          </RevealItem>
          <RevealItem>
            <div className="my-10 h-px w-12 bg-[#c9b48d]" />
          </RevealItem>
          <RevealItem>
            <div className="font-display-cn text-[17px] leading-[2.15] tracking-[0.14em] text-[#221e1a] md:text-[19px]">
              <p>{invitation.formal[0]}</p>
              <p className="mt-1 font-semibold">
                {invite.cnDate}·{weddingWeekday}
              </p>
              <p>{invitation.formal[1]}</p>
              <p className="mt-4">{invitation.formal[2]}</p>
              <p>{invitation.formal[3]}</p>
            </div>
          </RevealItem>
          <RevealItem>
            <p className="mt-10 text-[13px] tracking-[0.28em] text-[#6b6152]">
              {invite.bride}
              <span className="mx-2 font-display italic text-[#8a6a3e]">&amp;</span>
              {groomName}
              {groomPending && <DraftTag label="待补" className="ml-2 align-middle" />}
              <span className="ml-3">{invitation.signoff}</span>
            </p>
          </RevealItem>
        </Reveal>
      </section>

      {/* ============ 3 · 婚礼信息 + 倒计时 ============ */}
      <section className="bg-[#f2ebde] px-5 py-20 md:px-6 md:py-24">
        <div className="mx-auto max-w-[860px]">
          <Reveal stagger={0.1} className="flex flex-col items-center text-center">
            <RevealItem>
              <p className="inv-label">THE DAY</p>
            </RevealItem>
            <RevealItem>
              <p className="tabular mt-5 font-display text-[54px] leading-none tracking-[0.06em] text-[#221e1a] sm:text-[72px] md:text-[88px]">
                {weddingDigits[0]}
                <span className="text-[#b79a6c]">.</span>
                {weddingDigits[1]}
                <span className="text-[#b79a6c]">.</span>
                {weddingDigits[2]}
              </p>
            </RevealItem>
            <RevealItem>
              <p className="mt-4 text-[13px] tracking-[0.34em] text-[#6b6152]">
                2027 年 5 月 3 日 · {weddingWeekday}
              </p>
            </RevealItem>
          </Reveal>

          <Reveal
            stagger={0.08}
            delay={0.1}
            className={cn(
              "mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-[#dcd0bb] bg-[#dcd0bb]",
              details.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
            )}
          >
            {details.map((d) => (
              <RevealItem key={d.key} className="flex flex-col items-center bg-[#f2ebde] px-4 py-7 text-center">
                <p className="text-[10px] tracking-[0.34em] text-[#8a6a3e]">{d.key}</p>
                <p className="mt-3 font-display-cn text-[18px] font-semibold tracking-[0.1em] text-[#221e1a]">
                  {d.title}
                </p>
                <p className="mt-1.5 text-[12px] tracking-[0.12em] text-[#6b6152]">{d.sub}</p>
                {d.pending && <DraftTag label="待定" className="mt-3" />}
              </RevealItem>
            ))}
          </Reveal>

          {/* 午宴地点与高德导航:地点已定(礼豫东方宴宾客中心 704 青创园店),午宴 11:18 开席 */}
          <Reveal delay={0.16} className="mt-4">
            <div className="flex flex-col items-center gap-4 rounded-[4px] border border-[#dcd0bb] bg-[#f2ebde] px-5 py-5 text-center sm:flex-row sm:justify-between sm:text-left">
              <div className="min-w-0">
                <p className="text-[10px] tracking-[0.34em] text-[#8a6a3e]">午宴地点 · LUNCH VENUE</p>
                <p className="mt-2 font-display-cn text-[16px] font-semibold tracking-[0.08em] text-[#221e1a]">
                  {venue.name}（{venue.branch}）
                </p>
                <p className="mt-1.5 text-[12px] leading-relaxed tracking-[0.06em] text-[#6b6152]">
                  {venue.address}
                </p>
              </div>
              <a
                href={venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#8a6a3e] px-5 text-[12px] tracking-[0.18em] text-[#8a6a3e] transition-colors duration-300 hover:bg-[#8a6a3e] hover:text-[#f5efe4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2ebde]"
              >
                <MapPin aria-hidden strokeWidth={1.5} className="h-3.5 w-3.5" />
                {venue.mapLabel}
              </a>
            </div>
          </Reveal>

          <InviteCountdown wedding={invite.date} met={invite.met} />

          <p className="mt-6 text-center text-[12px] leading-relaxed tracking-[0.16em] text-[#8a6a3e]">
            从 {metDotted} 走到 {weddingDotted}，
            <br className="sm:hidden" />
            是我们一起走过的第
            <span className="tabular mx-1.5 font-display text-[15px] text-[#221e1a]">
              {daysTogetherAtWedding.toLocaleString("en-US")}
            </span>
            天
          </p>
        </div>
      </section>

      {/* ============ 4 · 这一路 ============ */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-[640px]">
          <Reveal stagger={0.1} className="flex flex-col items-center text-center">
            <RevealItem>
              <p className="inv-label">{storySection.label}</p>
            </RevealItem>
            <RevealItem>
              <h2 className="mt-4 font-display-cn text-[26px] font-semibold tracking-[0.14em] text-[#221e1a] md:text-[34px]">
                {storySection.title}
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="mt-4 text-[13px] leading-relaxed tracking-[0.08em] text-[#6b6152] md:text-[14px]">
                {storySection.intro}
              </p>
            </RevealItem>
          </Reveal>

          <ol className="mt-12">
            {story.map((item) => (
              <li key={item.date} className="flex gap-4 md:gap-6">
                <div className="w-[86px] shrink-0 pt-[3px] text-right md:w-[122px]">
                  <Reveal>
                    <RevealItem>
                      <span
                        className={cn(
                          "tabular font-display text-[15px] tracking-[0.02em] md:text-[19px]",
                          item.highlight ? "font-semibold text-[#221e1a]" : "text-[#8a6a3e]"
                        )}
                      >
                        {item.date}
                      </span>
                    </RevealItem>
                  </Reveal>
                </div>
                <div
                  className={cn(
                    "relative flex-1 pl-5 md:pl-7",
                    item.highlight ? "border-l border-transparent pb-0" : "border-l border-[#dcd0bb] pb-9"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-[7px] h-[7px] w-[7px] rounded-full",
                      item.highlight
                        ? "-left-[4px] bg-[#8a6a3e] ring-4 ring-[#e9dcc4]"
                        : "-left-[4px] bg-[#c2ab84]"
                    )}
                  />
                  <Reveal>
                    <RevealItem>
                      <h3 className="font-display-cn text-[18px] font-semibold tracking-[0.12em] text-[#221e1a] md:text-[20px]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.9] tracking-[0.03em] text-[#5f5648] md:text-[15px]">
                        {item.text}
                      </p>
                      {/* 节点内小链接:把「婚纱照」节点与下方相册连起来 */}
                      {item.link && (
                        <a
                          href={item.link.href}
                          className="group mt-3 inline-flex items-center gap-1.5 text-[12px] tracking-[0.2em] text-[#8a6a3e] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a6a3e]"
                        >
                          {item.link.label}
                          <ChevronDown
                            aria-hidden
                            strokeWidth={1.5}
                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                          />
                        </a>
                      )}
                    </RevealItem>
                  </Reveal>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ 5 · 引言(炭黑区块) ============ */}
      <section className="relative overflow-hidden bg-[#1c1814] px-6 py-24 text-center text-[#f5efe4] md:py-32">
        {/* 当天回家路上的夕阳短片:淡化铺在文字背后,四周渐隐进炭黑底 */}
        <InviteSunsetBackdrop />
        <Reveal stagger={0.12} className="relative mx-auto flex max-w-[700px] flex-col items-center">
          <RevealItem>
            <Ornament tone="dark" />
          </RevealItem>
          <RevealItem>
            <blockquote className="mt-10 font-display-cn text-[24px] leading-[1.9] tracking-[0.1em] text-[#f5efe4] md:text-[34px]">
              {quoteLine1}，<br />
              {quoteLine2}
            </blockquote>
          </RevealItem>
          <RevealItem>
            <p className="mt-8 max-w-[520px] text-[13px] leading-[2] tracking-[0.06em] text-[#cfc5b3] md:text-[14px]">
              {quote.context}
            </p>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 text-[11px] tracking-[0.3em] text-[#b9ae9b] md:text-xs">
              —— {quote.source}
            </p>
          </RevealItem>
        </Reveal>
      </section>

      {/* ============ 6 · 婚纱照 ============ */}
      <section id="gallery" className="scroll-mt-6 px-4 py-20 md:px-6 md:py-28">
        <div className="mx-auto max-w-[960px]">
          {/* 时间线的延续:上一段「婚纱照」节点的「往下,看照片」指到这里 */}
          <div aria-hidden className="mx-auto flex w-px flex-col items-center gap-2 pb-12">
            <span className="h-14 w-px bg-gradient-to-b from-transparent to-[#dcd0bb]" />
            <span className="h-[7px] w-[7px] rounded-full bg-[#c2ab84]" />
            <span className="h-8 w-px bg-gradient-to-b from-[#dcd0bb] to-transparent" />
          </div>

          <Reveal stagger={0.1} className="flex flex-col items-center text-center">
            <RevealItem>
              <p className="inv-label">{gallerySection.label}</p>
            </RevealItem>
            <RevealItem>
              <h2 className="mt-4 font-display-cn text-[26px] font-semibold tracking-[0.14em] text-[#221e1a] md:text-[34px]">
                {gallerySection.title}
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="mt-3 text-[11px] tracking-[0.34em] text-[#8a6a3e]">{gallerySection.tag}</p>
            </RevealItem>
          </Reveal>

          <div className="mt-12">
            <InviteGallery />
          </div>
        </div>
      </section>

      {/* ============ 7 · 结尾 + RSVP + 落款 ============ */}
      <section className="border-t border-[#e3d9c8] px-6 pb-16 pt-20 text-center md:pb-20 md:pt-28">
        <Reveal stagger={0.1} className="mx-auto flex max-w-[560px] flex-col items-center">
          <RevealItem>
            <p className="inv-label">{rsvp.label}</p>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-4 font-display-cn text-[26px] font-semibold tracking-[0.14em] text-[#221e1a] md:text-[34px]">
              {rsvp.title}
            </h2>
          </RevealItem>
          <RevealItem>
            <InviteRsvp />
          </RevealItem>

          <RevealItem>
            <figure className="mt-16 w-full max-w-[420px]">
              <div className="overflow-hidden rounded-[3px] bg-[#ece4d6]">
                <Image
                  src={sealPhoto.src}
                  alt={sealPhoto.alt}
                  width={sealPhoto.width}
                  height={sealPhoto.height}
                  sizes="(min-width: 640px) 420px, 90vw"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3.5 text-[12px] tracking-[0.22em] text-[#6b6152]">
                {sealPhoto.caption}
              </figcaption>
            </figure>
          </RevealItem>

          {/* 邀请亲友 / 分享这份喜悦:复制文字、复制链接、二维码、邀请海报(面板为客户端组件) */}
          <RevealItem>
            <div className="mt-16 w-full border-t border-[#e3d9c8] pt-14">
              <p className="inv-label">{shareCopy.label}</p>
              <h2 className="mt-4 font-display-cn text-[21px] font-semibold tracking-[0.12em] text-[#221e1a] md:text-[26px]">
                {shareCopy.title}
              </h2>
              <p className="mt-3 text-[13px] tracking-[0.16em] text-[#6b6152]">{shareCopy.intro}</p>
              <InviteShare />
            </div>
          </RevealItem>

          <RevealItem>
            <p className="mt-14 font-display-cn text-[16px] tracking-[0.24em] text-[#221e1a] md:text-[18px]">
              {invite.bride}
              <span className="mx-2 font-display italic text-[#8a6a3e]">&amp;</span>
              {groomName}
              {groomPending && <DraftTag label="待补" className="ml-2 align-middle" />}
              <span className="ml-3 text-[#6b6152]">{invitation.signoff}</span>
            </p>
          </RevealItem>
          <RevealItem>
            <p className="tabular mt-2.5 font-display text-[13px] tracking-[0.3em] text-[#8a6a3e]">
              {weddingDotted} · {weddingWeekday}
            </p>
          </RevealItem>
        </Reveal>
      </section>

      <footer className="border-t border-[#e3d9c8] px-6 py-8 text-center">
        <p className="text-[10px] tracking-[0.42em] text-[#8a6a3e]">
          <span className="block sm:inline">WEDDING INVITATION</span>
          <span className="hidden sm:inline"> · </span>
          <span className="tabular mt-1.5 block sm:mt-0 sm:inline">
            {weddingDotted} · MONDAY
          </span>
        </p>
      </footer>

      {/* Netlify Forms 静态注册表单:部署时 Netlify 扫描 HTML 里的 data-netlify 表单并启用。
          真实提交走 InviteRsvp 里的同源 fetch,这里只负责注册、不参与交互。 */}
      <form name={rsvp.formName} data-netlify="true" hidden>
        <input type="text" name="name" />
        <input type="text" name="party" />
        <textarea name="wish" />
        <input type="tel" name="phone" />
      </form>
    </main>
  )
}
