<template>
  <web-view v-if="showWebview" :src="webviewUrl" @message="onMessage" />
  <u-loading-page v-else :loading="true" />
</template>

<script>
import { getAppInlineH5Url, getUrlParam, onSaveNetworkImage, setUrlParams } from '@/utils/tools'
import store from '@/store'
import { cmmRoutes } from '@/routes'
import { mapGetters } from 'vuex'

export default {
  name: 'Feedback',
  data() {
    return {
      from: '',
      showWebview: true,
      webviewUrl: null
    }
  },
  async onLoad(options) {
    if (options['token']) {
      await store.dispatch('user/clearToken', false)
      await store.dispatch('user/clearUserInfo', false)
      await this.updateToken(options['token'])
      await this.getUserInfo()
    }
    this.from = options.from || 'douyin_index'
    this.id = options.id || ''
    let formSrc = `${getAppInlineH5Url()}/feedback/detail?from=${this.from}&id=${this.id}`
    if (this.token) {
      formSrc = setUrlParams(formSrc, 'token', this.token)
    }
    this.webviewUrl = formSrc
    console.log('webViewUrl', this.webViewUrl)
    if (!this.token) {
      this.gotoLogin()
      return
    }
  },
  onShow() {
    if (this.token && !getUrlParam(this.webviewUrl, 'token')) {
      this.showWebview = false
      this.$nextTick(() => {
        this.webviewUrl = setUrlParams(this.webviewUrl, 'token', this.token)
        setTimeout(() => {
          this.showWebview = true
          console.log(this.webviewUrl)
        }, 1000)
      })
    }
  },
  computed: {
    ...mapGetters('user', ['token'])
  },
  methods: {
    gotoLogin() {
      // #ifdef H5
      let pages = getCurrentPages() // 获取当前页面栈
      let currentPage = pages[pages.length - 1] // 获取当前页面
      this.fromPage = currentPage.route
      cmmRoutes.nav2_login_register(this.fromPage)
      // #endif
      // #ifndef H5
      uni.navigateTo({
        url: '/pagesA/common/login/index'
      })
      // #endif
    },
    onMessage(e) {
      console.log('from webview message:')
      console.log(e)
      const messageList = e?.detail?.data ?? [e]
      messageList.forEach((e) => {
        switch (e.cmd) {
          case 'save-image-local':
            onSaveNetworkImage(e.data?.url)
            break
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped></style>
