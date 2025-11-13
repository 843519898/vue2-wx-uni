const config = require('../package.json')
// 从package.json 获取版本号和描述
const { miniDes: desc } = config

const ci = require('miniprogram-ci')

;(async () => {
  try {
    const project = new ci.Project({
      appid: 'wxfc7a235b6fcd3577', // 小程序AppID
      type: 'miniProgram',
      projectPath: 'dist/build/mp-weixin', // 打包文件路径
      privateKeyPath: 'scripts/private.key' // 秘钥路径，应该由构建环境注入
    })

    const uploadResult = await ci.upload({
      project,
      version: process.env.npm_config_ci_version, // 版本号 npm run mp-weixin:upload --ci_version=V15.10
      desc, // 自定义备注
      setting: {
        minify: true,
        minifyJS: true,
        minifyWXSS: true,
        minifyWXML: true
      },
      onProgressUpdate: console.log,
      robot: process.env.npm_config_robot ?? 1
    })

    console.log(uploadResult)
    // post({ version, desc })
  } catch (e) {
    console.log(`===================脚本报错↓===================`)
    // post({ version, desc, success: false, failedReason: e })
    console.log(e)
    console.log(`===================脚本报错↑===================`)
    process.exit(-1)
  }
})()
