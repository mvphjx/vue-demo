# vue框架学习

想要解决的问题：是什么？为什么要用？怎么用？如何在项目中落地？

这里按主题收集 Vue 练习示例：既有可直接打开的单个 HTML（CDN 引入 Vue），也有完整的 Vue CLI / Vite 工程。**纯 HTML 示例双击即可打开**（部分依赖 CDN，需联网）；工程示例进入对应目录后按其 README 运行。

## 目录导览

### basic 基础

- [mvvm.html](basic/mvvm.html)、[lifecycle.html](basic/lifecycle.html)、[exception.html](basic/exception.html)、[exception-v3.html](basic/exception-v3.html)
- [render.html](basic/render.html)、[render-jsx.html](basic/render-jsx.html)、[vdom.html](basic/vdom.html)

### component 组件使用

- [BlogComponent.html](component/BlogComponent.html)、[DynamicComponent.html](component/DynamicComponent.html)
- [slot/](other/slot/) —— 作用域插槽
- [template/ComponentTemplate.js](template/ComponentTemplate.js) —— 组件模板

### router 路由插件

- [base.html](router/base.html)、[simple.html](router/simple.html)、[common.html](router/common.html)、[History.html](router/History.html)
- [导航守卫_Guards.html](router/导航守卫_Guards.html)

### test 测试插件 / 语法试验

- [demo.html](test/demo.html)、[基础语法.html](test/基础语法.html)、[v-model.html](test/v-model.html)、[过渡动画.html](test/过渡动画.html)
- [ArrayDemo.html](test/ArrayDemo.html)、[IterableDemo.html](test/IterableDemo.html)、[numTest.html](test/numTest.html)、[sort.html](test/sort.html)
- [jsencrypt/](test/jsencrypt/) —— 加密/解密
- [wasm/readme.md](test/wasm/readme.md) —— WebAssembly 试验说明
- [temp/SearchInList.html](test/temp/SearchInList.html) —— 早期 luckysheet 检索组件（配合 `search_inlist.js/css`）

### ui-framework UI 框架

- [demo-form-element.html](ui-framework/demo-form-element.html) —— Element UI 表单
- [dialog/](ui-framework/dialog/) —— element / iview 弹窗
- [select/](ui-framework/select/)、[table/](ui-framework/table/) —— 选择器与表格（含 [响应式失效分析](ui-framework/table/响应式失效分析.md)）

### vue-cli / vue2-cli4 / vite 工程

- [vue-cli/simple/](vue-cli/simple/) —— 早期 vue-cli 简单工程（含 [README.md](vue-cli/simple/README.md)）
- [vue2-cli4/](vue2-cli4/) —— Vue 2 + CLI 4 工程（含路由、权限、mock、element-ui；[README.md](vue2-cli4/README.md)）
  - 注意：该工程的 `public/index.html` 仍用 `<script src="luckysheet/plugin.js">` 的旧方式引入 luckysheet。
- [vue2-vite4-demo/](vue2-vite4-demo/) —— Vue 2 + Vite 4（含 [readme.md](vue2-vite4-demo/readme.md)）
- [vue-press/](vue-press/) —— VuePress 文档站点骨架

### vuex 状态管理插件

- [simple.html](vuex/simple.html)、[common.html](vuex/common.html)、[module.html](vuex/module.html)

### vue3

- [WatchByOptionApi.html](vue3/WatchByOptionApi.html)、[WatchBySetup.html](vue3/WatchBySetup.html)

### algorithm / learn-demo / other

- [algorithm/](algorithm/) —— 排序、搜索、图算法示例
- [learn-demo/canvas/fabiric2word.html](learn-demo/canvas/fabiric2word.html) —— fabric.js 示例
- [other/](other/)、[test/jsencrypt/](test/jsencrypt/) 等其他零碎知识

## luckysheet 模块化引入（新增）

- [luckysheet-vue-demo/](luckysheet-vue-demo/) —— Vue 2 组件里用 ES Module 引入 luckysheet 及全部依赖，`index.html` 不再需要 link/script 标签。运行：
  ```bash
  cd luckysheet-vue-demo
  npm install
  npm run serve
  ```
- 旧版 link/script 方式示例见 [test/Luckysheet.html](test/Luckysheet.html)。
- 完整封装组件见 [mvphjx/luckysheet-vue](https://github.com/mvphjx/luckysheet-vue)。

## 运行方式小结

| 类型 | 运行方式 |
| --- | --- |
| `basic/` `component/` `router/` `test/` 等单 HTML | 浏览器直接打开，或静态服务器 |
| `vue2-cli4/` `vue-cli/simple/` | `npm install` → `npm run serve` |
| `vue2-vite4-demo/` | `npm install` → `npm run dev` |
| `luckysheet-vue-demo/` | `npm install` → `npm run serve` |
