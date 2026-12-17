import Vue from 'vue'
import App from './App.vue'

Vue.config.productionTip = false
Vue.config.errorHandler = function (error) {
  console.warn('VUE 抛出全局异常', error)
  alert(error)
}

new Vue({
  render: h => h(App)
}).$mount('#app')
