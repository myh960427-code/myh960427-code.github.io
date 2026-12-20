import { cn } from "@/lib/utils"

/**
 * 占位标签 —— 挂在 placeholder: true 的内容旁边,
 * 让「示例内容」和真实日期 / 真实数据一眼可分;换成真实资料后标签自动消失。
 *
 * 形状与颜色是唯一语义:虚线描边 + 金色圆点 + 金色文字(对比度 ≈ 5.8:1),
 * 不靠颜色单独表意(虚线 + 文字同时存在)。
 * tone="noir" 用于固定深色场景(相册灯箱、终章),不随主题变化。
 */
export const DRAFT_LABEL = {
  /** 正文 / 文案待替换 */
  text: "示例文案 · 待替换",
  /** 时间节点 / 相册配文待补全 */
  pending: "示例 · 待补全",
  /** 统计数字未经核实 */
  stat: "示例数字",
  /** 信件正文待替换 */
  letter: "示例信件",
  /** 照片未到位 */
  photo: "示例配图 · 待替换",
} as const

export function DraftTag({
  label = "示例 · 待替换",
  title = "占位内容,待替换为真实资料",
  tone = "default",
  className,
}: {
  label?: string
  title?: string
  tone?: "default" | "noir"
  className?: string
}) {
  return (
    <span
      title={title}
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-pill border border-dashed px-2.5 py-1 text-[11px] font-medium leading-none tracking-[0.06em]",
        tone === "noir"
          ? "border-gold-400/60 text-gold-200"
          : "border-gold-ink/55 text-gold-ink",
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-1 w-1 shrink-0 rounded-full",
          tone === "noir" ? "bg-gold-300/80" : "bg-gold-ink/70"
        )}
      />
      {label}
    </span>
  )
}
