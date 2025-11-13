/**
 * H5 异步组件兼容插件
 * 用于在 H5 平台处理异步组件的 webpack 插件
 */
class H5AsyncComponentsPlugin {
  apply(compiler) {
    // 只在 H5 平台生效
    if (process.env.UNI_PLATFORM !== 'h5') {
      return
    }

    compiler.hooks.compilation.tap('H5AsyncComponentsPlugin', (compilation) => {
      // 获取 normalModuleLoader hook
      compilation.hooks.normalModuleLoader.tap('H5AsyncComponentsPlugin', (loaderContext, module) => {
        const request = module.resource

        // 检查是否是 vue script 块
        if (request && request.includes('.vue') && module.resourceResolveData?.query?.includes('type=script')) {
          // 在 loaders 数组中插入 H5 异步组件 loader
          module.loaders.push({
            loader: require.resolve('./h5-async-components-loader.js')
          })
        }
      })
    })
  }
}

module.exports = H5AsyncComponentsPlugin
