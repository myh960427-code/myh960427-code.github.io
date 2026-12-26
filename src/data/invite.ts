import { daysBetween, parseYMD } from "@/lib/dates"

/* ============================================
   婚礼邀请函(/invite)全部文案与照片配置 —— 与主站 site.ts 独立
   --------------------------------------------
   文案来源:聊天记录(2025-12-24 → 2026-12-19,26,046 条)与
   materials/_生成稿_记忆清单.md v0.2,带「」的均为逐字核对过的原话;
   2026-12-26 全站文案升级为「把日子过成了我们」主题,午宴地点取自用户提供的高德短链。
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
  /** 婚期:2026-05-14 她说的「我们婚期5月3号吧」;婚礼在洛阳(2026-12-26 用户确认) */
  date: "2027-05-03",
  /** 婚期的中文写法 */
  cnDate: "二〇二七年五月三日",
  /** 婚礼午宴在洛阳礼豫东方宴宾客中心,开席时间 11:18(2026-12-26 用户确认) */
  timeNote: "11:18 开席",
} as const

/** 婚礼午宴地点(2026-12-26 用户提供高德短链 https://surl.amap.com/2mWrC1rQTew8,解析所得) */
export const venue = {
  city: "洛阳",
  /** 高德 POI 名称 */
  name: "礼豫东方宴宾客中心",
  /** 高德 POI 分店名 */
  branch: "704 青创园店",
  /** 高德 POI 原地址:建设路与周山大道交叉口704青创园内4排1号(园内东北角) */
  address: "洛阳市建设路与周山大道交叉口 704 青创园内 4 排 1 号（园内东北角）",
  mapLabel: "高德地图导航",
  mapUrl: "https://surl.amap.com/2mWrC1rQTew8",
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
  /** 首页主题(封面名字下方) */
  coverTitle: "把日子过成了我们",
  /** 封面底部的一句引子:引导往下看(封面不再放日期,日期在正式邀请段与 THE DAY 展示) */
  coverLine: "往下看，听我们讲七件小事。",
  /**
   * 邀请辞:按用户 2026-12-26 最终指定文案与标点逐字保留 ——
   * 第一行无句号、第二行无标点、第三行无逗号、「2022年10月1日」用阿拉伯数字、
   * 第四行「我们把日子，过成了「我们」。」保留逗号与句号、第五行「来」后为全角逗号并以感叹号收尾。
   * 婚期只在下方正式邀请段(formal)出现,邀请辞里不再写婚期;每行 ≤14 字,360px+ 整行显示。
   */
  lead: [
    "新郎马宇航，新娘黄茹茹",
    "我们在洛阳举行婚礼",
    "从2022年10月1日相识",
    "我们把日子，过成了「我们」。",
    "想请你来，见证我们的好日子！",
  ],
  formal: ["谨定于", "举行婚礼", "诚邀您拨冗莅临", "来喝一杯我们的喜酒"],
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

/** 信息卡只保留日期与时间;午宴地点在下方独立卡片(含地址与高德导航),不在这里重复 */
export const details: InviteDetail[] = [
  { key: "DATE 日期", title: "2027 年 5 月 3 日", sub: weddingWeekday },
  { key: "TIME 时间", title: "中午 · 午宴", sub: invite.timeNote },
]

/* ---------- 这一路(只取记忆清单里已核对的真实事件,写成小故事) ----------
   2026-12-26 用户要求:讲故事用易读的阿拉伯数字日期(2022年10月1日 / 2027年5月3日 / 7月22日…);
   「二〇二七年五月三日·星期一」这类正式写法只保留在正式邀请段与分享卡(cnDate / ogCopy)。 */

export const storySection = {
  label: "OUR STORY",
  title: "我们记得的那些小事",
  intro: "从初见那天说起吧。七件小事，按时间排好了。",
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
    text: "2022年10月1日，我们认识了。没有什么特别的开场，日子照常过着，只是从那天起，我们有了后来。",
  },
  {
    date: "2026.01.01",
    title: "一起跨进新的一年",
    text: "新年前，她发来一句：「答应我 2026要比2025更棒。」元旦前一天，她买好了第二天的早饭——两个黄油老面包；晚上我们吃了猪脚饭。元旦一早，七点出发，九点开跑。新的一年，是我们一起跑进去的。",
  },
  {
    date: "2026.03",
    title: "赛道上的陪伴",
    text: "3月，她跑了两场半马，又去徽州跑了人生第一场越野。我在 4 公里处、14 公里处举着相机，再赶去终点等她。越野赛那天，我发消息给她：「不要跟别人挤在一起，可以等下，你自己冲线。」那天她写下：「恐惧不会消失，但你可以带着它上路。」",
  },
  {
    date: "2026.05.02",
    title: "订婚",
    text: "订婚前一天，她在兰考家里布置到很晚，说：「以后再也不自己弄了。」第二天一早，我从洛阳开车过去，带着糖。她嘱咐我：「先去屋里说说话，一会再发糖，别先发糖。」傍晚她发来：「圆满结束！」晚上又补了一句：「真是幸福的一天！」",
  },
  {
    date: "2026.07.22",
    title: "异地奔赴",
    text: "7月22日一早，我送她去高铁站。刚进站，她发来：「已经开始想你了」「希望工作能让我分分心。」路上她吐槽：「果然上海到北京的班次是牛马班次哈哈哈。」三天后，我坐 G748 去北京看她，包里装着她点名要的刮痧板和按摩油。她来出站口接我，我们吃了卤煮，喝了北冰洋。回去以后，我们的话变得很简单：「到家了吗」「吃饭了吗」「早点睡」。",
  },
  {
    date: "2026.08–11",
    title: "婚纱照",
    text: "8月15日，我们蹲在群里抢婚纱照的名额。她嘱咐我：「你进那个群抢红包哈」「抢到就算。」还说：「上次我就没抢到。」10月7日，我们一起去看婚纱。11月9日晚上，她把照片发来，说「没问题就可以通过啦」。我看了，回她：「都没问题，我觉得。」月底，她染了拍婚纱照时的同款发色。",
    link: { label: "往下，看照片", href: "#gallery" },
  },
  {
    date: "2027.05.03",
    title: "走进婚姻",
    text: "2027年5月3日，洛阳。这一天，我们结婚。从2022年10月1日认识，到今天，一千六百七十五天。我们把日子一天一天过成了「我们」，往后的日子，也想这样一天一天过下去。这一天，请你来，看我们站在一起。",
    highlight: true,
  },
]

/* ---------- 引言(炭黑区块) ---------- */

export const quote = {
  /** 2026-02-13 春节自驾回河南路上她说的原话 */
  text: "一望无际的大平原，可以看到夕阳最美的样子。",
  /** 当时的场景(2026-02-13 先送她到兰考,我再回洛阳;傍晚隔空聊夕阳,到家我妈热了牛肉汤) */
  context: "那天春节自驾回河南，先送她回兰考，我再掉头回洛阳。傍晚她问：「夕阳会不会很刺眼？」我回：「不刺眼」「好美」。那天到家，我妈给我热了一碗牛肉汤。",
  source: "2026 年 2 月 13 日 · 春节回家的路上",
  /** 当天路上拍的夕阳短片(用户 2026-12-26 提供;已去音轨、去除含定位的元数据,320×568 约 107KB) */
  video: "/photos/wedding/sunset-road.mp4",
  /** 静帧海报:视频加载前与 prefers-reduced-motion 时显示 */
  poster: "/photos/wedding/sunset-road-poster.jpg",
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
  /** 微信/OG 分享标题(2026-12-26 用户指定,逐字保留:新郎在前,全角竖线) */
  title: `${groomName} & ${invite.bride}｜我们的婚礼邀请函`,
  /** 微信/OG 分享描述(2026-12-26 用户指定,逐字保留) */
  description: "从一顿饭开始的故事，今天想讲给你听。2027年5月3日，期待与你分享我们的幸福。",
  /** OG 图片里会渲染到的汉字(供字体子集用);拉丁字母与数字在 opengraph-image.tsx 里另拼 */
  chars: `${groomName}${invite.bride}婚礼邀请函囍`,
}

/* ---------- 邀请亲友 / 分享这份喜悦 ---------- */

/**
 * 分享面板与站内海报文案(2026-12-26 新增)。
 * 说明:项目没有微信公众号 JS-SDK(也不伪造 AppID / 签名 / 接口),分享走标准 Web:
 * 复制邀请文字、复制链接、二维码、保存海报,并明确提示在微信里手动转发。
 */
export const shareCopy = {
  label: "SHARE THE JOY",
  title: "把这份喜悦，分享给想见的人",
  intro: "邀请亲友，一起见证我们的好日子。",
  /** 页面上的唤起按钮 */
  trigger: "邀请亲友",
  triggerNote: "分享这份喜悦，让想见的人收到邀请",
  /** 分享面板标题(2026-12-26 用户指定,逐字保留,含 ❤️) */
  panelTitle: "我们的幸福，想与你分享 ❤️",
  /** 邀请文字(2026-12-26 用户指定,逐字保留:段落之间的空行、全角标点与末尾署名都算) */
  inviteText: [
    "亲爱的家人和朋友：",
    "",
    "我们要结婚啦！❤️",
    "",
    "从一次相遇，到决定共度余生，这一路有很多值得珍藏的小故事。",
    "",
    "2027年5月3日，我们想邀请你来洛阳，和我们一起分享这份喜悦。",
    "",
    "特意准备了一份小小的电子请柬，里面有我们的故事、照片，还有很多想对你说的话。",
    "",
    "点开看看吧，期待婚礼那天见到你！",
    "",
    `💌 ${groomName} & ${invite.bride}`,
  ].join("\n"),
  textTitle: "邀请文字",
  copyText: "复制邀请文字",
  copyTextDone: "邀请文字已复制",
  linkTitle: "婚礼邀请链接",
  copyLink: "复制婚礼邀请链接",
  copyLinkDone: "邀请链接已复制",
  qrTitle: "婚礼邀请二维码",
  qrNote: "微信扫一扫，或长按识别二维码，打开我们的电子请柬。",
  posterTitle: "保存邀请海报",
  posterNote: "海报里有我们的婚纱照、婚期和二维码，长按即可保存。",
  posterButton: "保存邀请海报",
  posterGenerating: "正在生成海报…",
  posterLongPress: "长按图片保存到相册",
  posterLongPressNote: "微信里长按图片 → 保存图片 / 发送给朋友",
  posterDownload: "下载海报",
  posterBack: "返回",
  posterRetry: "再试一次",
  posterError: "海报没有生成成功，请稍后再试，或直接保存二维码。",
  posterFile: `${groomName}-${invite.bride}-婚礼邀请函.jpg`,
  copyFailed: "复制没有成功，请长按选择上面的文字手动复制。",
  manualTitle: "在微信里分享",
  manualStep: "点右上角 ··· → 发送给朋友 / 分享到朋友圈",
  manualNote: "网页无法直接打开微信转发面板；把上面的文字、链接、二维码或海报发给亲友就可以啦。",
  /** 海报上的落款信息(均来自本文件里已核对的真实信息) */
  posterQrCaption: "长按识别二维码 · 查看邀请函",
} as const

/**
 * 正式邀请函地址与二维码(按当前域名选择):
 * - GitHub Pages 主通道 → 主通道地址与二维码;
 * - Netlify 备用通道 → Netlify 地址与二维码(该域名下赴宴确认可直接提交);
 * - 本地预览 / 未知域名 → 回退主通道正式地址。
 * 二维码为两张静态 PNG(qrcode 本地生成,zxing-cpp 解码校验,见 .preview/make-qr.py),
 * 分别编码下面两个真实的 HTTPS 邀请函地址。
 */
const shareUrlByHost: Record<string, string> = {
  "myh960427-code.github.io": "https://myh960427-code.github.io/invite/",
  "myh960427-wedding.netlify.app": "https://myh960427-wedding.netlify.app/invite/",
}
const shareQrByHost: Record<string, string> = {
  "myh960427-code.github.io": "/invite-qr-github.png",
  "myh960427-wedding.netlify.app": "/invite-qr-netlify.png",
}
/** 主通道正式地址(未知域名回退用) */
export const shareFallbackUrl = shareUrlByHost["myh960427-code.github.io"]
export const shareFallbackQr = shareQrByHost["myh960427-code.github.io"]

export function shareTargetFor(hostname: string): { url: string; qr: string } {
  return {
    url: shareUrlByHost[hostname] ?? shareFallbackUrl,
    qr: shareQrByHost[hostname] ?? shareFallbackQr,
  }
}
