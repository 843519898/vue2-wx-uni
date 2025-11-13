import { reportWxEvent } from '@/common/event'
import { setShareContentNeedPath } from '@/utils/js-bridge'
import { gls } from '@/utils/storage'
import Vue from 'vue'
// #ifdef H5
import wx from 'weixin-js-sdk'
// #endif

export default {
  data() {
    return {
      shareData: {
        title: '100万+达人都在用的选品服务平台',
        imageUrl: require('@cdn?306b4175c920'),
        path: 'pages/index/index',
        query: ''
      }
    }
  },
  async onShow() {
    // #ifdef H5
    const isInApp = Vue.prototype.isInApp
    const isInMiniProgram = Vue.prototype.isInMiniProgram
    const path = window.location.href
    if (isInApp) {
      setShareContentNeedPath(
        `/pages/goods/commont-more?url=${encodeURIComponent(path)}`,
        this.shareData.title,
        '',
        this.shareData.imageUrl,
        ''
      )
      return
    }
    if (isInMiniProgram) {
      wx.miniProgram.postMessage({
        data: {
          cmd: 'setShare',
          shareData: {
            title: this.shareData.title,
            path: `/pages/goods/commont-more?url=${encodeURIComponent(path)}`,
            imageUrl: this.shareData.imageUrl
          }
        }
      })
    }
    // #endif
  },
  onShareAppMessage(res) {
    //发送给朋友
    reportWxEvent('share_click')
    let path = this.shareData.path
    if (path.indexOf('?') !== -1) {
      path = `${path}&user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    } else {
      path = `${path}?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    }
    console.log('Mixin-onShareAppMessage-path：')
    console.log(path)
    return {
      title: this.shareData.title,
      imageUrl: this.shareData.imageUrl,
      path,
      query: this.shareData.query
    }
  },
  onShareTimeline(res) {
    //分享到朋友圈
    return {
      title: this.shareData.title,
      imageUrl: this.shareData.imageUrl,
      path: this.shareData.path,
      query: this.shareData.query
    }
  }
}
