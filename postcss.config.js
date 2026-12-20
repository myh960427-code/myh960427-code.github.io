module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {
      // 显式传入,绕过 Turbopack 评估环境下 browserslist 配置加载的问题
      overrideBrowserslist: ["defaults", "not dead"],
    },
  },
}
