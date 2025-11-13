<template>
  <view>
    <web-view v-if="showWebview" :src="webViewUrl" @message="onMessage" />
    <u-loading-page v-else loading />
  </view>
</template>

<script>
import { reportWxEvent, trackEvent } from '@/common/event'
import store from '@/store'
import { generatePoster, getAppInlineH5Url, solveCdnImgUrlResize } from '@/utils/tools'
export default {
  name: 'TaskCenter',
  onShareAppMessage() {
    if (this.shareData.promiseFn) {
      this.shareData.promise = this.shareData.promiseFn()
    }
    return this.shareData
  },
  data() {
    return {
      formSrc: '',
      showWebview: false
    }
  },
  computed: {
    webViewUrl() {
      if (this.formSrc) {
        // 如果有 formSrc，使用它作为基础 URL 并拼接参数
        const separator = this.formSrc.includes('?') ? '&' : '?'
        return `${this.formSrc}${separator}token=${store.state.user.token}&env=cx-mini#wechat_redirect`
      }
      // 默认使用原来的 URL
      const url = `${getAppInlineH5Url()}/wx/task-center?token=${
        store.state.user.token
      }&env=cx-mini#wechat_redirect`
      return url
    }
  },
  onLoad(option) {
    if (option?.fromWithEncode) {
      this.formSrc = `${decodeURIComponent(option.fromWithEncode)}`
    }
    setTimeout(() => {
      this.showWebview = true
    }, 400)
  },
  onShow() {
    uni.showTabBar()
  },
  onTabItemTap() {
    console.log('onTabItemTap')

    trackEvent('BottomNavigation', 'Click', 'TaskCenter')
    reportWxEvent('bottomnavigation_click_taskcenter')
  },
  methods: {
    onMessage(e) {
      console.log('from webview message:')
      console.log(e)
      const messageList = e?.detail?.data ?? []
      messageList.forEach((e) => {
        switch (e.cmd) {
          case 'setShare':
            this.shareData = e.shareData
            break
          case 'setShareDetail':
            const { title, imageUrl, path, productUrl, price } = e.shareData
            this.shareData = {
              title,
              imageUrl,
              path,
              promiseFn: () =>
                new Promise(async (resolve, reject) => {
                  uni.showLoading({ title: '加载中' })
                  try {
                    const {
                      data: { data, errCode }
                    } = await generatePoster({
                      path: `missionShareCard?imageUrl=${productUrl}&price=${price}`,
                      disableCache: true,
                      viewport: {
                        width: 375,
                        height: 300,
                        deviceScaleFactor: 2
                      }
                    })
                    if (errCode !== 0) {
                      reject()
                      return
                    }
                    resolve({
                      title,
                      path,
                      imageUrl: solveCdnImgUrlResize(400, data.fullPath)
                    })
                  } catch (e) {
                    reject()
                  } finally {
                    uni.hideLoading()
                  }
                })
            }
            break
        }
      })
    }
  }
}
</script>
