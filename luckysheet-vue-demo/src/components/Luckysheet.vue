<template>
  <div class="luckysheet-demo">
    <div class="toolbar">
      <button @click="readRange">读取选中区域</button>
      <button @click="appendRow">追加一行</button>
      <button @click="clear">清空</button>
    </div>
    <div :id="containerId" class="sheet"></div>
    <pre class="output">{{ output }}</pre>
  </div>
</template>

<script>
// 1. 先注入 luckysheet 依赖的全局变量（替代 index.html 里的 plugin.js）
import '@/luckysheet-plugins'

// 2. CSS 也走模块化 import，不再需要页面 link 标签
import 'luckysheet/dist/plugins/css/pluginsCss.css'
import 'luckysheet/dist/plugins/plugins.css'
import 'luckysheet/dist/css/luckysheet.css'
import 'luckysheet/dist/assets/iconfont/iconfont.css'

import luckySheet from 'luckysheet'

const emptyData = [{
  name: 'Sheet1',
  color: '',
  status: '1',
  order: '0',
  data: [
    ['姓名', '身份证号', '备注'],
    ['张三', '110101199001011234', '示例数据'],
    ['李四', '110101199202022345', '示例数据']
  ],
  config: {},
  index: 0
}]

export default {
  name: 'Luckysheet',
  data () {
    return {
      containerId: 'luckysheet-demo-' + this._uid,
      output: '点击单元格后读取选区'
    }
  },
  mounted () {
    this.createSheet()
  },
  beforeDestroy () {
    if (luckySheet && typeof luckySheet.destroy === 'function') {
      luckySheet.destroy()
    }
  },
  methods: {
    createSheet () {
      luckySheet.create({
        container: this.containerId,
        lang: 'zh',
        showinfobar: false,
        data: JSON.parse(JSON.stringify(emptyData))
      })
      this.output = '加载完成，点击单元格后读取选区'
    },
    readRange () {
      this.output = JSON.stringify(luckySheet.getRange(), null, 2)
    },
    appendRow () {
      // luckysheet 没有 addRow；公开 API 是 insertRow(index, { number })
      const row = luckySheet.getSheetData().length
      luckySheet.insertRow(row, { number: 1 })
      luckySheet.setCellValue(row, 0, { v: '新增行' })
      this.output = `已在第 ${row + 1} 行追加一行`
    },
    clear () {
      luckySheet.destroy()
      this.createSheet()
    }
  }
}
</script>

<style scoped>
.toolbar { margin-bottom: 8px; }
.toolbar button { margin-right: 8px; }
.sheet { width: 100%; height: 480px; }
.output { background: #f6f8fa; padding: 8px; min-height: 32px; white-space: pre-wrap; }
</style>
