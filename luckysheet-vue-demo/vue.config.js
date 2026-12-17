module.exports = {
  lintOnSave: false,
  chainWebpack: config => {
    // luckysheet.css 引用了 paint_24px.ico，vue-cli 默认没有 ico loader
    config.module
      .rule('ico')
      .test(/\.ico$/)
      .use('url-loader')
      .loader('url-loader')
      .options({ limit: 4096, name: 'img/[name].[hash:8].[ext]' })
      .end()
  }
}
