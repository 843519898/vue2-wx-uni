<template>
  <web-view v-if="showWebview" :src="webviewUrl" @message="onMessage" />
  <u-loading-page v-else :loading="true" />
</template>

<script>
import { exitLogin } from '@/common/login.js'
import store from '@/store'
import { mapActions } from 'vuex'
import { userInfo } from '@/services/module/user'
import { getAppInlineH5Url, onSavePhoto, getUrlParam, setUrlParams } from '@/utils/tools.js'
import { mapGetters } from 'vuex'
export default {
  name: 'Index',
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
    if (option['token']) {
      await store.dispatch('user/clearToken', false)
      await store.dispatch('user/clearUserInfo', false)
      await this.updateToken(option['token'])
      await this.getUserInfo()
    }
    let formSrc = `${getAppInlineH5Url()}/mission/${this.page}` // 默认地址
    // 不建议使用from参数了，建议使用fromWithEncode
    if (option?.from) {
      formSrc = `${decodeURI(option.from)}`
    }
    // 建议使用fromWithEncode
    if (option?.fromWithEncode) {
      formSrc = `${decodeURIComponent(option.fromWithEncode)}`
    }
    if (option?.page) {
      formSrc = `${getAppInlineH5Url()}/mission/${option?.page}`
    }
    if ((!option['token'] || !formSrc.includes('token')) && this.token) {
      formSrc = setUrlParams(formSrc, 'token', this.token)
    }
    this.webviewUrl = formSrc
    console.log('url', this.webviewUrl)
    setTimeout(() => {
      this.loginBakcRefresh = true
    }, 2000)
  },
  onShow() {
    console.log('show')
    const pages = getCurrentPages() //页面栈
    const currPage = pages[pages.length - 1] //当前页面
    if (this.loginBakcRefresh) {
      console.log('refresh')
      currPage.setData({
        refresh: false
      })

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
    }
  },
  data() {
    return {
      showWebview: true,
      webviewUrl: null,
      shareData: {},
      loginBakcRefresh: false,
      page: 'list' // 默认任务大厅，此功能只能针对页面，具体需要传参还是要设置fromWithEncode
    }
  },
  computed: {
    ...mapGetters('user', ['token'])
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
          case 'setCurrentUrlAndToLogin':
            this.webviewUrl = e.shareData

            break
          case 'saveImg':
            onSavePhoto(e.shareData)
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
