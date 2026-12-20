# Love Story 项目状态

> 最后更新:2026-12-20 · 维护:AI 开发团队(PM / UI / Frontend / QA / Code Review)
> 详情见 [docs/ACCEPTANCE.md](./docs/ACCEPTANCE.md)(实测记录)· [docs/PRD_V2.md](./docs/PRD_V2.md)(需求)· [PROGRESS.md](./PROGRESS.md)(变更流水)

## 一句话状态

**P0 全部完成并通过质量门禁;P1 的音乐控制接口、灯箱、进度指示、纪念日提醒已完成,视频与真实曲目等素材;P2 未启动。** 网站当前可完整预览:七章连贯叙事、真实日期派生、占位内容全部可见标记、缺照片自动降级占位。

---

## 1. 优先级完成情况

### P0(必须)

| 项 | 状态 | 说明 |
| --- | --- | --- |
| 高质量首页 Hero | ✅ | 「见字如面」电影书信方向;逐字入场、光晕星尘、滚动退出、CTA 平滑滚动 |
| 连贯的故事叙事 | ✅ | 章节序列「其一…其五 + 终章」;起笔/年轮分工不重复;每章一种入场语法 |
| 时间轴 | ✅ | 「年轮」:桌面滚动驱动横移(ResizeObserver 重测),移动/SSR/reduced 纵向金线;真实/占位可辨 |
| 回忆相册 | ✅ | 三列视差瀑布 + 共享元素灯箱(固定 4:5 画框,占位与真实照片同尺寸);占位标签 |
| 相恋天数与纪念日 | ✅ | 实时相恋天数(`days.ts` 本地日历日);相识纪念日(每年)、求婚日(一次性)、「下一个纪念日」倒数;22 项单测 |
| 情书 | ✅ | 三张信纸(纸面 + 横线 + 称呼/正文/落款 + 蜡封);占位正文带「示例信件」 |
| 完整求婚交互 | ✅ | 黑金舞台 + 钻戒 + 撒娇按钮逐次升级(停在最后一句、无 emoji)+「我愿意」→ 祝贺层(Esc/焦点闭环) |
| 手机端适配 | ✅ | 375 / 390 / 768 / 1440 实测无横向溢出;玻璃与混合模式移动端降级 |
| 图片加载与错误处理 | ✅ | `Photo`:next/image + `onError` 降级金色占位 + 金线稿图标;灯箱/网格均验证 |

### P1

| 项 | 状态 | 说明 |
| --- | --- | --- |
| 照片灯箱 | ✅ | 回归通过(interact 20/20);占位尺寸缺陷已修 |
| 精致滚动动画 | ✅ | 分章动效语法;`EASE_SOFT` 滚动入场 / `EASE` 仅 Hero 与弹层 |
| 页面进度指示 | ✅ | 顶栏金色进度条 + 右侧圆点(对比度 ≥3:1,点击区 24px) |
| 重要纪念日提醒 | 🟡 部分 | 页面内「下一个纪念日」倒数已完成;跨设备推送属 P2 |
| 背景音乐控制 | 🟡 接口就绪,等曲目 | 顶栏 40×40 按钮 + `music` 配置;未配置不渲染;临时 WAV 实测 7/7,详见 ACCEPTANCE §5 |
| 视频播放 | ⏸ 等素材 | Hero `media.video` 配置与降级链沿用 12-19 实现,无素材未做本轮实测 |

### P2(明确不做,后续版本)

可视化后台、云端照片管理、AI 回忆搜索、旅行地图、3D 相册、长期家庭纪念馆、推送通知。

---

## 2. 三个公开 Skill(项目级 `.claude/skills/`)

| Skill | 版本 / 来源 | 许可 | 调用验证 | 采纳范围 |
| --- | --- | --- | --- | --- |
| UI UX Pro Max | 2.15.0 · nextlevelbuilder/ui-ux-pro-max-skill | MIT | ✅ 已通过 Skill 工具调用 | 只采纳可访问性/交互规则;其自动婚庆配色与手写体不采纳 |
| Frontend Design | anthropics/skills 的 `skills/frontend-design` | Apache-2.0 | ✅ 已通过 Skill 工具调用 | 反模板化审查(眉题、入场、卡片化)与视觉校准 |
| Addy Osmani Agent Skills | addyosmani/agent-skills(26 个,含 `code-review-and-quality`) | MIT(`ADDY_AGENT_SKILLS_LICENSE.txt`) | ✅ `code-review-and-quality` 本次已实际调用并完成审查闭环 | 工作流:规格→计划→增量→测试→审查 |

另有项目自有 skill `wedding-content-pipeline`(素材→初稿→上线流程)。未覆盖或改动任何已有 Skill / 全局配置。

---

## 3. 质量门禁(2026-12-20 最终状态)

| 检查 | 结果 |
| --- | --- |
| `npm run lint` | ✅ exit 0 |
| `npm run build` | ✅ exit 0,5/5 静态页,无警告 |
| 交互 CDP(`interact.mjs`) | ✅ 20/20,dev 与生产构建各一次;`console issues: none` |
| 对比度(`contrast.mjs`) | ✅ 38/38(1 项装饰性进度条例外已文档化) |
| 日期单测(`test-dates.mjs`) | ✅ 22 项 |
| 音乐接口(`music-test.mjs`) | ✅ 未配置 1/1;临时配置 7/7(测后已还原) |
| 截图矩阵 | ✅ 1440 浅/深、390 浅/深、375 浅、reduced(dev+生产)、灯箱、祝贺层、时间轴末列三档视口 —— 全部 `overflowX: false` |
| Code Review | ✅ 发现 4 项已修(Critical 1 / Required 2 / Nit 1),3 项记录在案(Optional 1 / Nit 1 / FYI 1) |

完整命令与原始输出见 [docs/ACCEPTANCE.md](./docs/ACCEPTANCE.md)。

---

## 4. 已知问题与限制(非阻塞)

1. 浅色主题顶栏滚动进度条 `bg-gold-fill` 对比 1.57:1 —— 纯装饰性进度提示,按 WCAG 1.4.11 豁免并在文档注明。
2. 弹层(Lightbox / 祝贺层)打开时未锁定背景滚动;已声明 `aria-modal="true"` 并完成焦点闭环,列为可选增强。
3. 真实照片到位后,无头程序化滚动测试可能看到 Next dev 的 LCP `loading="eager"` 提示(懒加载图在滚动中成为 LCP 候选);真实用户手动滚动不会触发。
4. `anniversaryStatus` 对 2 月 29 日的周年会顺延到 3 月 1 日(当前纪念日不涉及)。
5. 本轮改动未做真实 iPhone 真机复测(上一轮真机修复仍在:玻璃降级、SSR 移动时间轴、`allowedDevOrigins`)。
6. Next 16 dev 图片缓存(`.next/dev/cache/images/`)在替换/删除 `public/photos/` 照片后可能仍返回旧图 —— 停 dev、删缓存目录、重启即可。

---

## 5. 等本人提供 / 确认

| 类别 | 具体内容 | 到位后动作 |
| --- | --- | --- |
| 照片 | 相册 6 张(`photo-1..6.jpg`)、起笔配图(复用 `photo-1.jpg`) | 放入 `public/photos/` → 改 `site.ts` 的 `alt` 与 `placeholder: false` |
| 主视觉 | Hero 照片或 6–10 秒无声循环视频 | 放入 `public/photos/` → 填 `hero.media.photo / video / poster` |
| 音乐 | 一首真实曲目 | 放入 `public/audio/` → 填 `music.src / title` |
| 文案 | 起笔两段正文、三封信正文、相册配文 | 改 `site.ts` → `placeholder: false` |
| 年轮 | 2023–2026 每年的真实节点(日期 + 一句话) | 改 `timeline` → `placeholder: false` |
| 数字 | 一起的旅行 / 共进的晚餐 / 看过的日落 | 改 `loveStats` → 去掉 `placeholder` |
| 待确认线索 | 聊天记录中的订婚、婚期、生日、工作、求婚梗等 | **未确认不上线**;待本人挑选初稿 `materials/_生成稿_记忆清单.md` v0.2 |

---

## 6. 下一步自动执行的任务(素材到位或继续迭代时)

1. **素材落地(最高优先)**:用户提供照片/音乐/文案后 → 放入 `public/` → 更新 `site.ts`(去掉 `placeholder`、改 `alt`/正文/节点) → `lint` + `build` + `interact`/截图复验 → 清 `.next/dev/cache/images` → 更新 ACCEPTANCE / PROGRESS / 记忆。
2. **真实照片后的首屏性能评估**:评估是否给起笔照片加 `preload`,复测 LCP 与 dev console 无警告。
3. **P1 收尾**:真实曲目到位后按 `music-test --expect` 实测;视频到位后实测降级链与 iOS 静音自动播放策略。
4. **可选增强**:弹层背景滚动锁定;统一 `togetherYears` 与 `dates.ts` 的日期解析;真机 iPhone 逐章走查。
5. **部署**:设置 `NEXT_PUBLIC_SITE_URL` 后部署到 Vercel,用微信内置浏览器打开分享卡实测(见 README)。
6. **P2 仅在用户明确要求后评估**,不主动扩展。
