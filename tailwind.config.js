/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        /* 文字金:浅色底上的金色文字与图标 */
        "gold-ink": "hsl(var(--gold-ink))",
        /* 固定深色场景(终章 / Lightbox / 祝贺层) */
        noir: {
          bg: "hsl(var(--noir-bg))",
          surface: "hsl(var(--noir-surface))",
          border: "hsl(var(--noir-border))",
          text: "hsl(var(--noir-text))",
          muted: "hsl(var(--noir-muted))",
          faint: "hsl(var(--noir-faint))",
        },
        /* 金色色阶:仅用于粒子 / 插画等需要多阶的场合 */
        gold: {
          50: "hsl(45 100% 97%)",
          100: "hsl(44 95% 90%)",
          200: "hsl(42 92% 80%)",
          300: "hsl(40 90% 68%)",
          400: "hsl(39 90% 58%)",
          500: "hsl(38 92% 50%)",
          600: "hsl(36 90% 44%)",
          700: "hsl(34 85% 36%)",
          800: "hsl(32 75% 30%)",
          900: "hsl(30 65% 24%)",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Text"',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          '"Segoe UI"',
          "system-ui",
          "sans-serif",
        ],
        /* 拉丁衬线:Playfair Display;中文回退到 Noto Serif SC */
        display: [
          "var(--font-playfair)",
          "var(--font-noto-serif-sc)",
          "Georgia",
          '"Times New Roman"',
          '"Songti SC"',
          '"STSong"',
          "serif",
        ],
        /* 中文衬线:Noto Serif SC(标题 / 年份 / 中文关键词) */
        "display-cn": [
          "var(--font-noto-serif-sc)",
          '"Songti SC"',
          '"STSong"',
          "SimSun",
          "serif",
        ],
      },
      borderRadius: {
        pill: "999px",
        card: "24px",
        frame: "32px",
        inner: "16px",
      },
      boxShadow: {
        soft: "0 8px 32px -12px hsl(var(--shadow-color) / 0.12)",
        lift: "0 24px 64px -20px hsl(var(--shadow-color) / 0.24)",
        glow: "0 0 48px -12px hsl(var(--primary) / 0.45)",
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.22, 1, 0.36, 1)",
        "in-out-soft": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      transitionDuration: {
        instant: "150ms",
        fast: "250ms",
        base: "400ms",
        slow: "700ms",
        reveal: "900ms",
        hero: "1000ms",
      },
      keyframes: {
        /* 光晕极缓漂浮(±12px / 12s) */
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(1.5deg)" },
        },
        sparkle: {
          "0%, 100%": { opacity: "0.15", transform: "scale(0.6)" },
          "50%": { opacity: "0.9", transform: "scale(1.15)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.8" },
        },
        scrollwheel: {
          "0%": { opacity: "1", transform: "translateY(0)" },
          "100%": { opacity: "0", transform: "translateY(14px)" },
        },
        /* CTA 呼吸金光(0.45 ↔ 0.7 / 3.2s) */
        breathe: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.7" },
        },
        /* 胶片记忆照片极缓推近 */
        kenburns: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.06)" },
        },
      },
      animation: {
        "float-slow": "float-slow 12s ease-in-out infinite",
        sparkle: "sparkle 2.8s ease-in-out infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        scrollwheel: "scrollwheel 1.8s ease-in-out infinite",
        breathe: "breathe 3.2s ease-in-out infinite",
        kenburns: "kenburns 30s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
