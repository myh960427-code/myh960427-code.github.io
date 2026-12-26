import { daysBetween, parseYMD } from "@/lib/dates"

/* ============================================
   婚礼邀请函(/invite)全部文案与照片配置 —— 与主站 site.ts 独立
   --------------------------------------------
   文案来源:聊天记录(2025-12-24 → 2026-12-19,26,046 条)与
   materials/_生成稿_记忆清单.md v0.2,带「」的均为逐字核对过的原话。
   占位约定:凡是真的还没定的内容标 pending,页面显示虚线「待补 / 待定」标签,
   补全后删掉 pending 标签自动消失。
   婚纱照原图在 materials/06-婚纱照/(仅本地),网页用图在 public/photos/wedding/。
   ============================================ */

export const invite = {
  /** 新娘 */
  bride: "黄茹茹",
  /** 新郎姓名(2026-12-20 用户提供);留空时页面显示「新郎姓名」+ 待补标签 */
  groom: "马宇航",
  /** 相识日(用于「相识第 N 天」与「在一起多少天」派生) */
  met: "2022-10-01",
  /** 婚期:2026-05-14 她说的「我们婚期5月3号吧」 */
  date: "2027-05-03",
  /** 婚期的中文写法 */
  cnDate: "二〇二七年五月三日",
  /** 婚礼时间 / 场地:聊天里只到「看酒店、7 个宴会厅候选」,尚未确定 */
  timeNote: "具体时间确定后更新",
  venueNote: "场地确定后第一时间更新",
} as const

/** 新郎姓名(留空时的占位显示) */
export const groomName = invite.groom || "新郎姓名"
/** 新郎姓名是否仍是占位 */
export const groomPending = !invite.groom

const WEEKDAYS_CN = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"]

/** 婚期是星期几(本地日历日):2027-05-03 → 星期一 */
export const weddingWeekday = (() => {
  const { year, month, day } = parseYMD(invite.date)
  return WEEKDAYS_CN[new Date(year, month - 1, day).getDay()]
})()

/** "2027-05-03" → "2027.05.03" */
export const weddingDotted = invite.date.replace(/-/g, ".")

/** "2027-05-03" → "2027.05.03" 的大字拆分 */
export const weddingDigits = invite.date.split("-")

/** 从相识到婚礼当天一共多少天:2022-10-01 → 2027-05-03 = 1,675 */
export const daysTogetherAtWedding = daysBetween(parseYMD(invite.met), parseYMD(invite.date))

/** "2022-10-01" → "2022.10.01" */
export const metDotted = invite.met.replace(/-/g, ".")

/* ---------- 邀请辞 ---------- */

export const invitation = {
  label: "INVITATION",
  /** 封面底部的一句故事引子 */
  coverLine: "从一顿饭开始的故事，今天想讲给你听。",
  /**
   * 邀请辞(故事版):按记忆清单 v0.2 写,引号内均为原话 ——
   * 2026 年大年初六(2/22)我开车去她家吃饭,她「我们等你一起吃」
   * 2026-05-14 她「我们婚期5月3号吧」
   */
  lead: [
    "2026 年大年初六，我开车去她家吃饭。她发来消息：「我们等你一起吃。」",
    "那顿饭，我记了很久。",
    "后来，她说：「我们婚期5月3号吧。」",
    "从一顿饭，到一辈子。",
  ],
  formal: ["谨定于", "举行婚礼", "诚邀您拨冗莅临", "见证我们从一顿饭开始的以后"],
  signoff: "敬邀",
}

/* ---------- 婚礼信息卡 ---------- */

export interface InviteDetail {
  key: string
  title: string
  sub: string
  /** true = 还没定,显示「待定」标签 */
  pending?: boolean
}

export const details: InviteDetail[] = [
  { key: "DATE 日期", title: "2027 年 5 月 3 日", sub: weddingWeekday },
  { key: "TIME 时间", title: "敬请期待", sub: invite.timeNote, pending: true },
  { key: "VENUE 地点", title: "敬请期待", sub: invite.venueNote, pending: true },
]

/* ---------- 这一路(只取记忆清单里已核对的真实事件,写成小故事) ---------- */

export const storySection = {
  label: "OUR STORY",
  title: "这一路，都是些好日子",
  intro: "挑了几件我们记得最清楚的小事，讲给你听。",
}

export interface InviteStoryItem {
  date: string
  title: string
  text: string
  /** 终点节点(婚礼当天)高亮 */
  highlight?: boolean
  /** 节点内的小链接(如「婚纱照」节点指向下方相册,形成时间线与照片的视觉关联) */
  link?: { label: string; href: string }
}

export const story: InviteStoryItem[] = [
  {
    date: "2022.10.01",
    title: "初见",
    text: "故事从这一天写起。那天我们只是遇见了彼此，还不知道往后会一起走过这么多路。",
  },
  {
    date: "2026.01.01",
    title: "跨年",
    text: "「答应我 2026要比2025更棒。」——新年前，她这样约定。元旦一早，我们七点出发，一起跑进了新的一年。",
  },
  {
    date: "2026.03",
    title: "赛道",
    text: "三月，她跑了两场半马，又跑了人生第一场越野。我在 4 公里处、14 公里处举着相机，再去终点等她。她说：「恐惧不会消失，但你可以带着它上路。」",
  },
  {
    date: "2026.05.02",
    title: "订婚 · 兰考",
    text: "订婚前一天，她在兰考家里布置到很晚；第二天一早，我从洛阳开车过去，带着糖。傍晚她发来：「圆满结束！」晚上又补了一句：「真是幸福的一天！」",
  },
  {
    date: "2026.07.22",
    title: "北京 · 异地",
    text: "她坐早班高铁去了北京：「上海到北京的班次是牛马班次哈哈哈。」三天后，我飞去看她。从那以后，「到家了吗」「吃饭了吗」「早点睡」成了我们每天的三句话。",
  },
  {
    date: "2026.11",
    title: "婚纱照",
    text: "八月蹲群抢名额，十月一起挑婚纱，十一月等来照片——「以后」的样子，比想象中还要好看。",
    link: { label: "往下，看照片", href: "#gallery" },
  },
  {
    date: "2027.05.03",
    title: "婚礼",
    text: "故事写到这里，该请你来现场了。来吃杯喜酒，我们在这一天等你。",
    highlight: true,
  },
]

/* ---------- 引言(炭黑区块) ---------- */

export const quote = {
  /** 2026-02-13 春节自驾回河南路上她说的原话 */
  text: "一望无际的大平原，可以看到夕阳最美的样子。",
  /** 当时的场景(2026-02-13 先送她到兰考,我再回洛阳) */
  context: "那天先送她回兰考，我再掉头回洛阳。这句话，我一直记得。",
  source: "2026 年 2 月 13 日 · 春节回家的路上",
}

/* ---------- 婚纱照相册 ---------- */

export const gallerySection = {
  label: "OUR WEDDING PHOTOS",
  title: "往后的日子，先拍给你看",
  tag: "2026 · 婚纱照",
}

export interface InvitePhoto {
  src: string
  alt: string
  width: number
  height: number
  /** full = 通栏大图;half = 两列并排 */
  span: "full" | "half"
  caption?: string
}

export const gallery: InvitePhoto[] = [
  {
    src: "/photos/wedding/gallery-01.jpg",
    alt: "逆光里我们额头相抵，她捧着白色小花束",
    width: 1400,
    height: 2099,
    span: "full",
    caption: "把「以后」试穿了一下",
  },
  {
    src: "/photos/wedding/gallery-02.jpg",
    alt: "灰色影棚里我们并肩站着，她捧着花，我抱着手臂笑",
    width: 900,
    height: 1349,
    span: "half",
  },
  {
    src: "/photos/wedding/gallery-03.jpg",
    alt: "灰色影棚里她穿着白色大裙摆婚纱",
    width: 900,
    height: 1349,
    span: "half",
  },
  {
    src: "/photos/wedding/gallery-04.jpg",
    alt: "雪山和木屋前，我们靠在一辆复古老爷车旁",
    width: 1600,
    height: 2399,
    span: "full",
    caption: "下一站，婚礼",
  },
  {
    src: "/photos/wedding/gallery-05.jpg",
    alt: "她捂嘴笑，我举着白色蛋糕",
    width: 900,
    height: 1349,
    span: "half",
  },
  {
    src: "/photos/wedding/gallery-06.jpg",
    alt: "拱门前我把她抱起，她高高举起手捧花",
    width: 900,
    height: 1349,
    span: "half",
  },
  {
    src: "/photos/wedding/gallery-07.jpg",
    alt: "白色尖顶教堂门前，我们并肩站着",
    width: 1300,
    height: 1949,
    span: "full",
    caption: "白色的门前，白色的我们",
  },
  {
    src: "/photos/wedding/gallery-08.jpg",
    alt: "复古老爷车旁，她撑着一把黑伞",
    width: 900,
    height: 1349,
    span: "half",
  },
  {
    src: "/photos/wedding/gallery-11.jpg",
    alt: "奶油色纱幔前，她举起手里的小白花",
    width: 900,
    height: 1349,
    span: "half",
  },
  {
    src: "/photos/wedding/gallery-09.jpg",
    alt: "窗前逆光里，我们牵着手对望",
    width: 1300,
    height: 1949,
    span: "full",
    caption: "光落下来的时候，你在",
  },
]

/** 结尾彩蛋:红底登记照风的一组 */
export const sealPhoto = {
  src: "/photos/wedding/gallery-10.jpg",
  alt: "红底前我们并肩正装出镜",
  width: 1200,
  height: 800,
  caption: "P.S. 红底的这一张，是官方预告",
}

/* ---------- 结尾 RSVP(真实赴宴确认) ---------- */

export const rsvp = {
  label: "SEE YOU THERE",
  title: "这一次，换我们等你。",
  /** 收起状态下的唤起按钮 */
  button: "好，我会来",
  /**
   * 赴宴确认表单:通过 Netlify Forms 收集(平台原生、零依赖)。
   * 仅在 *.netlify.app 域名下真实提交;其他域名(如 GitHub Pages 镜像)优雅降级为提示正式链接。
   * 数据到 Netlify 控制台 Forms 面板查看、下载 CSV、配邮件通知。
   */
  formName: "wedding-rsvp",
  formIntro: "轻轻一点，告诉我们你会来。",
  nameLabel: "你的名字",
  namePlaceholder: "怎么称呼你",
  partyLabel: "同行人数",
  partyOptions: ["1 人", "2 人", "3 人", "4 人", "5 人及以上"],
  wishLabel: "想对我们说的话",
  wishPlaceholder: "一句祝福就好，我们都会认真看",
  phoneLabel: "手机号",
  phonePlaceholder: "方便提前联系你（选填）",
  submitLabel: "确认赴宴",
  submittingLabel: "正在送出…",
  /** 提交成功后替换表单区的文案 */
  doneTitle: "已收到你的赴宴确认",
  doneNote: "说好了，5 月 3 日见。",
  errorNote: "没有送出成功，请检查网络后重试。",
  /** 非 Netlify 域名下的降级提示(正式链接为 Netlify 地址) */
  fallbackNote: "此链接无法直接提交，请点下方正式邀请函链接确认赴宴",
  fallbackLinkLabel: "打开正式邀请函",
  fallbackLink: "https://myh960427-wedding.netlify.app/invite/",
}

/* ---------- 背景音乐(配置驱动) ---------- */

export const music = {
  /**
   * 背景音乐地址:放入 public/audio/ 后填写,如 "/audio/bgm.mp3"。
   * 留空 = 页面不渲染音乐按钮。
   * 自动播放:加载即尝试 play();被浏览器/微信拦截时,在宾客第一次触摸/点击/按键时自动开始;循环播放。
   */
  src: "/audio/bgm.mp3",
  /** 按钮的 aria-label(曲名) */
  title: "《终于等到你》— 张靓颖",
}

/* ---------- 倒计时区文案 ---------- */

export const countdownCopy = {
  /** 婚礼前:大字数字下方 */
  daysLeftLabel: "距离婚礼还有",
  dayUnit: "天",
  metLabel: "相识第",
  metUnit: "天",
  /** 婚礼当天 */
  todayTitle: "就是今天",
  todayNote: "我们在这一天等你。",
  /** 婚礼已过:显示「婚礼已于 x 举行」+ 相识天数 */
  passedTitle: "婚礼已于",
  passedNote: "举行 · 谢谢你的一路见证",
}

/* ---------- 分享卡(OG / metadata) ---------- */

export const ogCopy = {
  title: `${invite.bride} & ${groomName} · 婚礼邀请函`,
  description: `从「我们等你一起吃」，到「我们婚期5月3号吧」。2027 年 5 月 3 日（${weddingWeekday}），${invite.bride}与${groomName}举行婚礼，诚邀您拨冗莅临。`,
  /** OG 图片里会渲染到的汉字(供字体子集用);拉丁字母与数字在 opengraph-image.tsx 里另拼 */
  chars: `${invite.bride}${groomName}婚礼邀请函二〇二七年五月三日星期一`,
}
