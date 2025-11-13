module.exports = function configCdn (config) {
  const placeholderPath = require.resolve('../loaders/cdn-loader/cdn.placeholder.js')
  config.resolve.alias
    .set('@cdn', `${placeholderPath}`)
  config.module
    .rule('cdn')
    .test(/\.placeholder.js/)
    .use('cdn-loader')
    .loader(require.resolve('../loaders/cdn-loader'))
    .options({
      baseUrl: 'https://cdn-static.chanmama.com/sub-module/static-file'
    })
}
