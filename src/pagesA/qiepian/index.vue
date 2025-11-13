<template>
  <web-view v-if="showWebview" :src="webviewUrl" @message="onMessage" />
  <u-loading-page v-else :loading="true" />
</template>

<script>
import { exitLogin } from '@/common/login.js'
import { urlAddParameter } from '@/utils/tools.js'
import store from '@/store'
import { mapActions, mapGetters } from 'vuex'
import { userInfo } from '@/services/module/user'
import lottery from '@/mixins/lottery'
import { gls, sls } from '@/utils/storage'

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
    // 不建议使用from参数了，建议使用fromWithEncode
    if (option?.from) {
      let formSrc = `${decodeURI(option.from)}`
      await store.dispatch('setQiepianUrl', formSrc)
    }
    // 建议使用fromWithEncode
    if (option?.fromWithEncode) {
      let formSrc = `${decodeURIComponent(option.fromWithEncode)}`
      await store.dispatch('setQiepianUrl', formSrc)
    }
    if (option?.promote_code && !this.qiepianUrl.includes('promote_code')) {
      this.promote_code = option.promote_code
      sls('promote_code', option.promote_code)
      // const url = urlAddParameter(this.qiepianUrl, 'promote_code', option.promote_code)
      // store.commit('SET_URL', url)
    }
  },
  onShow() {
    const pages = getCurrentPages() //页面栈
    const currPage = pages[pages.length - 1] //当前页面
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
      promote_code: gls('promote_code')
    }
  },
  computed: {
    ...mapGetters(['qiepianUrl']),
    webviewUrl() {
      let url = this.qiepianUrl.includes('cx-token')
        ? this.qiepianUrl
        : urlAddParameter(this.qiepianUrl, 'cx-token', store.state.user.token)

      const promoteCode = this.promote_code
      console.log('promoteCode', promoteCode)
      if (promoteCode) {
        url = url.includes('promote_code') ? url : urlAddParameter(url, 'promote_code', promoteCode)
      }
      return url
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
        return
      }
      await this.updateUserInfo(data)
    }
  }
}
</script>
