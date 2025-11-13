/* eslint-disable no-unreachable */
export class UpdateManager {
  // #ifdef MP-WEIXIN
  static ins = uni.getUpdateManager()
  // #endif
  static run() {
    // #ifdef H5
    return null
    // #endif
    UpdateManager.ins.onCheckForUpdate((res) => {
      console.log(`onCheckForUpdate:`)
      console.log(res)
    })

    UpdateManager.ins.onUpdateReady((res) => {
      console.log(`onUpdateReady:`)
      console.log(res)
      uni.showModal({
        title: '更新提示',
        content: '新版本已经准备好，是否重启应用？',
        success(res) {
          if (res.confirm) {
            // 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
            UpdateManager.ins.applyUpdate()
            setTimeout(() => {
              uni.showTabBar()
            }, 1000)
          }
        }
      })
    })

    UpdateManager.ins.onUpdateFailed((res) => {
      console.log(`onUpdateFailed:`)
      console.log(res)
    })
  }
}
