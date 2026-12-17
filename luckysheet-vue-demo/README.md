# luckysheet Vue 组件模块化 Demo

演示在 Vue 2 项目里**不用 `index.html` 的 link/script 标签**，而是把 luckysheet 及其依赖全部作为 ES Module 引入。

```bash
npm install
npm run serve
```

关键点：

1. `src/components/Luckysheet.vue` 顶部先 `import '@/luckysheet-plugins'`，再 `import luckySheet from 'luckysheet'`；CSS 也从 npm 包 import。
2. `src/luckysheet-plugins.js` 用 npm 依赖注入 luckysheet 内部使用的全局变量（`jQuery/$`、`jStat`、`CryptoApi`、`html2canvas`、`localforage` 等）。
3. `src/plugins/jquery.sPage.js` 从原 `plugin.js` 中拆出，改为 ES Module 注册 `$.fn.sPage`。
4. `vue.config.js` 为 `.ico` 增加 loader，否则 `luckysheet.css` 中的 `paint_24px.ico` 会导致编译失败。

完整封装组件见 https://github.com/mvphjx/luckysheet-vue
