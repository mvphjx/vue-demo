<template>
  <div id="app">
    <h2>luckysheet Vue 组件模块化引入 Demo</h2>
    <p class="tip">
      index.html 中没有 luckysheet 的 link / script 标签；
      依赖全部由组件通过 ES Module 引入（见 src/luckysheet-plugins.js）。
    </p>
    <Luckysheet />
  </div>
</template>

<script>
import Luckysheet from './components/Luckysheet.vue'

export default {
  name: 'App',
  components: { Luckysheet }
}
</script>

<style>
body { margin: 0; font-family: Arial, "Microsoft YaHei", sans-serif; }
#app { padding: 12px; }
.tip { color: #6b7280; font-size: 13px; }
</style>
