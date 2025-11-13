const fs = require('fs')

// 执行 apply-patches.js 脚本
require('./fix-uni/apply-patches.js')

// fs.copyFileSync(
//   require.resolve('./fix/@dcloudio/uni-cli-shared/lib/platform.js'),
//   require.resolve('@dcloudio/uni-cli-shared/lib/platform.js')
// )

fs.copyFileSync(
  require.resolve('./fix/u-search.vue'),
  require.resolve('uview-ui/components/u-search/u-search.vue')
)

fs.copyFileSync(require.resolve('./fix/u-tabs.vue'), require.resolve('uview-ui/components/u-tabs/u-tabs.vue'))
