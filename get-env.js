const { gls } = require('./src/utils/storage')
const isRelease = require('./get-version-env')() === 'release'

module.exports = function () {
  // 如果不是 Release，那么从Storage取环境变量
  if (!isRelease) {
    const VUE_APP_MODE = gls('VUE_APP_MODE')
    if (VUE_APP_MODE) {
      return VUE_APP_MODE
    }
  }
  if (process.env.VUE_APP_MODE) {
    return process.env.VUE_APP_MODE
  } else {
    return 'dev'
  }
}
