<template>
  <web-view v-if="showWebview" :src="webviewUrl" @message="onMessage" />
  <u-loading-page v-else :loading="true" />
</template>

<script>
import { exitLogin, gotoLogin } from '@/common/login.js'
import { setUrlParams, getUrlParam } from '@/utils/tools.js'
import store from '@/store'
import { mapActions, mapGetters } from 'vuex'
import { userInfo } from '@/services/module/user'
import lottery from '@/mixins/lottery'
import { gls } from '@/utils/storage'
import { getCXAddress } from '@/common/login'
export default {
  name: 'Index',
  mixins: [lottery],
  onShareAppMessage() {
    return this.shareData
  },
  async onLoad(option) {
    // #ifdef MP-WEIXIN
    const pages = getCurrentPages()
    const prevPage = pages[pages.length - 2]
    if (prevPage) {
      prevPage.setData({
        //直接给上移页面赋值
        needRefresh: true
      })
    }
    // #endif
    if (option['cx-token']) {
      await store.dispatch('user/clearToken', false)
      await store.dispatch('user/clearUserInfo', false)
      await this.updateToken(option['cx-token'])
      await this.getUserInfo()
    }
    // 建议使用fromWithEncode
    // if (option?.invite_uuid) {
    //   this.webviewUrl = setUrlParams(this.webviewUrl, 'invite_uuid', option.invite_uuid, true)
    // }
  },
  onShow() {
    const pages = getCurrentPages()
    const currPage = pages[pages.length - 1]
    console.log({ currPage })
    // 获取邀请页面完整地址
    let webUrl = decodeURIComponent(currPage?.options?.origin_url)
    console.log('webUrl', webUrl)
    // 如果有登录带入登录参数给this.webviewUrl
    if (store.state.user.token) {
      webUrl = setUrlParams(webUrl, 'cx-token', store.state.user.token)
    } else {
      gotoLogin()
      uni.navigateTo({
        url: `/pagesA/common/login/index`
      })
    }
    this.webviewUrl = webUrl
    console.log('this.webviewUrl', this.webviewUrl)
    if (currPage?.data?.refresh) {
      currPage.setData({
        refresh: false
      })
      // uni.redirectTo({
      //   url: `/pagesA/qiepian/index`
      // })
      this.showWebview = false
      this.$nextTick(() => {
        setTimeout(() => {
          this.showWebview = true
        }, 1000)
      })
    }
  },
  data() {
    return {
      showWebview: true,
      webviewUrl: ``,
      invite_uuid: ''
    }
  },
  methods: {
    ...mapActions('user', ['updateToken', 'updateUserInfo']),
    onMessage(e) {
      console.log('from webview message:')
      console.log(e)
      const messageList = e?.detail?.data ?? []
      messageList.forEach((e) => {
        switch (e.cmd) {
          case 'logout':
            exitLogin('', false)
            break
          case 'setShare':
            this.shareData = e.shareData
            break
        }
      })
    },
    async getUserInfo() {
      const {
        data: { data, errCode }
      } = await userInfo({}, false)
      if (errCode != 0) {
        uni.navigateTo({
          url: `/pagesA/common/login/index`
        })
        return
      }
      await this.updateUserInfo(data)
    }
  }
}
</script>
