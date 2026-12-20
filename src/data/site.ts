import {
  BookOpen,
  Calendar,
  Clock,
  Heart,
  Home,
  MapPin,
  Music2,
  Stars,
  Sun,
  Sunset,
  Bird,
  type LucideIcon,
} from "lucide-react"

/* ============================================
   全站内容配置 —— 改这里即可替换成你们的故事
   --------------------------------------------
   占位约定:凡是「示例内容 / 编的数字 / 还没到位的照片」都标 placeholder: true,
   页面会自动显示虚线标签(示例 · 待替换 / 示例 · 待补全 / 示例数字 …);
   换成真实资料后把 placeholder 改成 false(或删掉),标签自动消失。
   ============================================ */

export const site = {
  /** 她的昵称(Hero 主视觉只出现这一次) */
  you: "茹茹",
  me: "我",
  /** 相识纪念日(用于实时计算「相识天数」) */
  anniversary: "2022-10-01",
  /** 求婚日期 */
  proposalDate: "2027-03-10",
}

/** 由求婚日期派生的落款文案,如「2027 年 3 月」 */
export const proposalMonthText = (() => {
  const [year, month] = site.proposalDate.split("-")
  return `${year} 年 ${Number(month)} 月`
})()

/** 相识到求婚日的整年数(向下取整):2022-10-01 → 2027-03-10 = 4 */
export const togetherYears = (() => {
  const start = new Date(site.anniversary)
  const end = new Date(site.proposalDate)
  let years = end.getFullYear() - start.getFullYear()
  const monthDiff = end.getMonth() - start.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && end.getDate() < start.getDate())) years--
  return Math.max(0, years)
})()

const CN_NUMBERS = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"]
/** 中文数字(0–10),用于「四年」「六个瞬间」这类标题 */
export const cnNumber = (n: number) => CN_NUMBERS[n] ?? String(n)
/** 中文年数文案,如「四年」 */
export const togetherYearsCn = cnNumber(togetherYears)

/* ---------- 页面章节(全站唯一顺序:导航 / 圆点 / 各章眉题共用) ---------- */

export const sections = [
  { id: "hero", label: "首页", chapter: "" },
  { id: "story", label: "我们的故事", chapter: "其一" },
  { id: "timeline", label: "时间轴", chapter: "其二" },
  { id: "album", label: "回忆相册", chapter: "其三" },
  { id: "data", label: "爱的数据", chapter: "其四" },
  { id: "letter", label: "写给你的信", chapter: "其五" },
  { id: "proposal", label: "求婚", chapter: "终章" },
] as const

export type SectionId = (typeof sections)[number]["id"]

/** 章节眉题:如「其一 · 我们的故事」(章节号是真实的阅读顺序,不是装饰编号) */
export const eyebrowOf = (id: SectionId) => {
  const s = sections.find((item) => item.id === id)!
  return s.chapter ? `${s.chapter} · ${s.label}` : s.label
}

/* ---------- 背景音乐(P1,素材到位即启用) ---------- */

export interface Music {
  /** 曲目路径:把文件放进 public/audio/ 后填写,如 "/audio/our-song.mp3";留空 = 不显示音乐按钮 */
  src: string
  /** 曲目名,用于按钮的无障碍标签,如 "我们的歌" */
  title: string
}

export const music: Music = {
  src: "",
  title: "",
}

/* ---------- 通用类型 ---------- */

export type PhotoTone = "ph-1" | "ph-2" | "ph-3"

/** 照片缺失时的优雅降级:金色系 duotone 渐变 + 金线稿图标 */
export interface PhotoFallback {
  tone: PhotoTone
  icon: LucideIcon
}

/* ---------- Hero ---------- */

export const hero = {
  eyebrow: "A LETTER FOR YOU",
  /** 主标题:中文衬线逐字入场 */
  title: "见字如面",
  subtitle: "我把我们的故事写成了一封信,第一行,在下面。",
  salutation: `致 ${site.you} · 展信佳`,
  cta: "拆开这封信",
  credit: `—— 写于 ${proposalMonthText} · ${site.me}`,
  scrollHint: "往下,是我们",
  /** P.S. 第二钩子:一句只有她看得懂的细节。留空则不显示、不占位 */
  postscript: "",
  /**
   * B 方案「胶片记忆」素材:把文件放进 public/photos/ 后填路径即可自动启用;
   * 全部留空时只显示纸面 + 光晕(当前状态)
   */
  media: {
    photo: "", // 例如 "/photos/hero.jpg"
    video: "", // 例如 "/photos/hero.mp4"(6–10s 无声循环)
    poster: "", // 视频首帧静帧
  },
}

/* ---------- 其一 · 我们的故事(起笔) ---------- */

export interface StoryParagraph {
  text: string
  /** true = 示例文案,页面显示「示例文案 · 待替换」;换成真实内容改 false */
  placeholder?: boolean
}

export interface Story {
  eyebrow: string
  title: [string, string]
  /** 这封信横跨的日子(由真实日期派生) */
  dateline: string
  paragraphs: StoryParagraph[]
  quote: { text: string; author: string }
  photo: {
    src: string
    alt: string
    caption: string
    fallback: PhotoFallback
    /** true = 示例配图(照片还没到位) */
    placeholder?: boolean
  }
}

export const story: Story = {
  eyebrow: eyebrowOf("story"),
  title: [`${togetherYearsCn}年`, "相伴"],
  dateline: `${site.anniversary.replace(/-/g, ".")} – ${site.proposalDate.replace(/-/g, ".")}`,
  paragraphs: [
    {
      text: `在这漫长的${togetherYearsCn}年里,我遇见了最懂我的人。每一个清晨的第一缕阳光,每一个下班回家的路,都有你的影子陪伴。${togetherYearsCn}年相爱,是我这辈子最明智的决定。`,
      placeholder: true,
    },
    {
      text: "相识于大学图书馆的偶然相遇,青梅竹马的校园时光,以及无数个一起看日落的夜晚。",
      placeholder: true,
    },
  ],
  quote: {
    text: "爱不是凝视彼此,而是一起望向同一个方向。",
    author: "安托万·德·圣埃克苏佩里",
  },
  photo: {
    src: "/photos/photo-1.jpg",
    alt: "我们的第一张合照(示例配图)",
    caption: "我们的第一张合照",
    fallback: { tone: "ph-1", icon: BookOpen },
    placeholder: true,
  },
}

/* ---------- 其二 · 时间轴(年轮) ---------- */

export interface TimelineItem {
  year: string
  /** 该节点已确认的具体日期文字(如「10 月 1 日」);占位节点留空 */
  date: string
  title: string
  description: string
  icon: LucideIcon
  /** true = 示例节点,页面改用空心年份 + 「示例 · 待补全」 */
  placeholder?: boolean
}

export const timeline: TimelineItem[] = [
  { year: "2022", date: "10 月 1 日", title: "初遇", description: "10 月 1 日,我们的故事从这一天开始", icon: Calendar },
  { year: "2023", date: "", title: "相知", description: "从陌生到熟悉,慢慢走进彼此的生活", icon: Sun, placeholder: true },
  { year: "2024", date: "", title: "相伴", description: "两周年,把平凡的日子过成了习惯", icon: Heart, placeholder: true },
  { year: "2025", date: "", title: "同行", description: "一起走过的路,看过的风景", icon: MapPin, placeholder: true },
  { year: "2026", date: "", title: "相守", description: "第四个年头,依然每天都有心动", icon: Stars, placeholder: true },
  { year: "2027", date: "3 月 10 日", title: "求婚", description: "3 月 10 日,想把余生正式交给你", icon: Clock },
]

/** 占位节点统一标签 */
export const TIMELINE_PLACEHOLDER_LABEL = "示例 · 待补全"

/* ---------- 其三 · 回忆相册 ---------- */

export interface Photo {
  id: number
  /** 把照片命名为 photo-1.jpg … photo-6.jpg 放进 public/photos/ 即可自动替换 */
  src: string
  /** 照片到位后改成真实配文,并把 placeholder 改为 false */
  alt: string
  fallback: PhotoFallback
  /** true = 配文与照片均为示例 */
  placeholder?: boolean
}

export const album: Photo[] = [
  { id: 1, src: "/photos/photo-1.jpg", alt: "图书馆的初遇", fallback: { tone: "ph-1", icon: BookOpen }, placeholder: true },
  { id: 2, src: "/photos/photo-2.jpg", alt: "金色黄昏里并肩走", fallback: { tone: "ph-2", icon: Sunset }, placeholder: true },
  { id: 3, src: "/photos/photo-3.jpg", alt: "一起布置的家", fallback: { tone: "ph-3", icon: Home }, placeholder: true },
  { id: 4, src: "/photos/photo-4.jpg", alt: "远方的星空与海", fallback: { tone: "ph-1", icon: Stars }, placeholder: true },
  { id: 5, src: "/photos/photo-5.jpg", alt: "舞池中央的我们", fallback: { tone: "ph-2", icon: Music2 }, placeholder: true },
  { id: 6, src: "/photos/photo-6.jpg", alt: "第一支舞", fallback: { tone: "ph-3", icon: Bird }, placeholder: true },
]

/* ---------- 其四 · 爱的数据(朝夕) ---------- */

export interface LoveStat {
  label: string
  value: number
  suffix: string
  /** 计数动画时长(秒) */
  duration: number
  note: string
  /** true = 示例数字,页面显示「示例数字」 */
  placeholder?: boolean
}

export const loveStats: LoveStat[] = [
  // 天数由「相爱的日子」实时计算,这里用按真实日期派生的跨年次数
  // 2023–2027 共 5 个元旦(相识 2022-10-01 之后、求婚 2027-03-10 之前)
  { label: "一起跨的年", value: 5, suffix: "次", duration: 1.6, note: "从 2023 到 2027,每一年都算数" },
  { label: "一起的旅行", value: 12, suffix: "+", duration: 1.6, note: "每一座城都有我们的足迹", placeholder: true },
  { label: "共进的晚餐", value: 2190, suffix: "+", duration: 2.2, note: "最平凡的烟火气,最珍贵", placeholder: true },
  { label: "看过的日落", value: 480, suffix: "+", duration: 2.0, note: "每一次晚霞都像第一次心动", placeholder: true },
]

/* ---------- 纪念日(只用已确认的真实日期,不虚构) ---------- */

export interface Anniversary {
  id: string
  label: string
  /** YYYY-MM-DD */
  date: string
  /** true = 每年重复(如相识纪念日);false = 一次性(如求婚日) */
  recurring: boolean
  note: string
}

export const anniversaries: Anniversary[] = [
  { id: "met", label: "相识纪念日", date: site.anniversary, recurring: true, note: "故事开始的那一天" },
  { id: "proposal", label: "求婚日", date: site.proposalDate, recurring: false, note: "这封信想去到的那一天" },
]

/* ---------- 其五 · 写给你的信(信笺) ---------- */

export interface Letter {
  id: number
  date: string
  title: string
  salutation: string
  content: string
  signature: string
  /** true = 示例信件正文,页面显示「示例信件」 */
  placeholder?: boolean
}

export const letters: Letter[] = [
  {
    id: 1,
    date: "2022 年 10 月",
    title: "第一封信",
    salutation: `致 ${site.you}:`,
    content: "那天在图书馆,我第一次看到你,手里捧着的书,微笑的样子,从此成了我最美的回忆。",
    signature: `永远爱你的 ${site.me}`,
    placeholder: true,
  },
  {
    id: 2,
    date: "2024 年 10 月",
    title: "距离的考验",
    salutation: `致 ${site.you}:`,
    content: "即使相隔千里,我依然每天想念你。每一封来信,都是我心跳的倒计时。",
    signature: `永远爱你的 ${site.me}`,
    placeholder: true,
  },
  {
    id: 3,
    date: proposalMonthText,
    title: "此刻",
    salutation: `致 ${site.you}:`,
    content: "在这万千星辰中,我只想对你说一个词:我爱你。愿我们的爱像这永恒的星光,永不熄灭。",
    signature: `永远爱你的 ${site.me}`,
    placeholder: true,
  },
]

/* ---------- 终章 · 求婚 ---------- */

export const proposal = {
  eyebrow: "终章 · The Moment",
  title: "Will You Marry Me?",
  subtitle: "在这无数个日夜里憋足了勇气的时刻,我想向你跪下,递出这枚戒指。",
  quote: {
    text: "在漫长的岁月里,我找到了我的归宿。在那无尽的星海中,我只想和你一起乘风破浪。",
    author: "写给我最爱的人",
  },
  accept: "我愿意",
  later: "再抱紧一点",
  acceptedMessage: "她说了「我愿意」—— 我们的故事,才刚刚开始。",
}
