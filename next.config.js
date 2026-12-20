/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  /**
   * 静态导出:整站(首页 / 邀请函 / OG 分享图)全部构建期生成,
   * 部署到 EdgeOne Pages 等静态托管即可,无服务器运行时。
   */
  output: "export",
  /** /invite → /invite/index.html,任何静态托管平台都能直接打开,分享链接稳定 */
  trailingSlash: true,
  /**
   * Next 16 开发模式默认拦截非 localhost 来源的 /_next 资源(JS / HMR),
   * 导致手机通过局域网 IP(如 http://192.168.0.102:3000)访问时拿不到 JS、页面无法水合。
   * 仅影响开发模式;若你的局域网网段不是 192.168.0.x,把这里改成实际网段。
   */
  allowedDevOrigins: ["192.168.0.102", "192.168.0.*"],
  /** 隐藏 dev 模式左下角悬浮指示标(仅 dev;错误提示仍会显示),预览截图更干净 */
  devIndicators: false,
  images: {
    /** 静态导出没有图片优化服务,直接输出 public/ 里的原图(总量约 2.3MB,已压缩) */
    unoptimized: true,
  },
}

module.exports = nextConfig
