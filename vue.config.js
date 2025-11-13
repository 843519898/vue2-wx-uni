const configCnd = require('./build/config-cdn')
// const configCache = require("./build/config-cache");
const UnoCSS = require('@unocss/webpack').default
const H5AsyncComponentsPlugin = require('./loaders/h5-async-components/h5-async-components-plugin.js')
const analyzeBundle = !!process.env.ANALYZE_MODE
const isDevH5 = process.env.NODE_ENV === 'development' && process.env.UNI_PLATFORM === 'h5'
console.log(`当前${analyzeBundle ? '' : '不'}是bundle分析模式`)

module.exports = {
  configureWebpack: (config) => {
    if (analyzeBundle) {
      const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin
      config.plugins.push(
        new BundleAnalyzerPlugin({
          analyzerMode: 'static',
          generateStatsFile: true
        })
      )
    }

    config.module.rules.push({
      test: /\.vue$/,
      use: {
        loader: 'vue-inset-loader'
      }
    })
    configUnoCSS(config)
    config.plugins.push(new H5AsyncComponentsPlugin())
  },

  chainWebpack: (config) => {
    disableESLint(config)
    // configCache(config);
    configCnd(config)
    config.plugin('define').tap((args) => {
      const time = new Date().getTime()
      console.log(`启动构建：${time}`)
      args[0].BUILD_TIME = JSON.stringify(time)
      return args
    })
    if (analyzeBundle) {
      // 分析打包时间
      const SpeedMeasurePlugin = require('speed-measure-webpack-plugin')
      config.plugin('speed-measure-webpack-plugin').use(SpeedMeasurePlugin).end()
    }
    config.resolve.symlinks(false)
  },
  transpileDependencies: ['@dcloudio/uni-ui', 'uview-ui', 'cx-common-lib']
}

function disableESLint(config) {
  // 让编译器检查eslint即可，loader关闭检查
  config.plugins.delete('eslint')
}

function configUnoCSS(config) {
  config.plugins.push(UnoCSS())
  config.optimization.realContentHash = true
}
