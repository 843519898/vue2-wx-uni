const ci = require('miniprogram-ci')

;(async () => {
  try {
    const project = new ci.Project({
      appid: 'wxfc7a235b6fcd3577',
      type: 'miniProgram',
      projectPath: 'dist/build/mp-weixin', // 打包文件路径
      privateKeyPath: 'scripts/private.key' // 秘钥路径，应该由构建环境注入
    })
    const previewResult = await ci.preview({
      project,
      desc: 'hello', // 此备注将显示在“小程序助手”开发版列表中
      setting: {
        es6: true
      },
      qrcodeFormat: 'image',
      qrcodeOutputDest: './qrcode.jpg', // 二维码生成路径
      onProgressUpdate: console.log
    // pagePath: 'pages/index/index', // 预览页面
    // searchQuery: 'a=1&b=2',  // 预览参数 [注意!]这里的`&`字符在命令行中应写成转义字符`\&`
    })
    console.log(previewResult)
  } catch (e) {
    console.log(`===================脚本报错↓===================`)
    console.log(e)
    console.log(`===================脚本报错↑===================`)
    process.exit(-1)
  }
})()
