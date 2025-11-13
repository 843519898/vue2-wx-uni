<template>
  <web-view v-if="showWebview" :src="webviewUrl" @message="onMessage" />
  <u-loading-page v-else :loading="true" />
</template>

<script>
import { exitLogin } from '@/common/login.js'
import { getAppInlineH5Url } from '@/utils/tools.js'
import { bindCIDUser } from '@/utils/login'

export default {
  name: 'CIDIndex',
  onShareAppMessage() {
    return this.shareData
  },
  async onLoad(option) {
    if (option.path) this.path = option.path
    this.urlParams = option.urlParams
    if (option.cidCode) {
      this.cidCode = option.cidCode
      await this.bindUser(this.cidCode)
    } else {
      setTimeout(() => {
        this.showWebview = true
      }, 300)
    }
  },
  onShow() {},
  data() {
    return {
      urlParams: '',
      cidCode: '',
      showWebview: false,
      path: 'increase-commission'
    }
  },
  computed: {
    webviewUrl() {
      const urlParams = decodeURIComponent(this.urlParams)
      console.log(urlParams)
      let url = `${getAppInlineH5Url()}/dy/${this.path}?encCode=${this.cidCode}`
      if (urlParams) {
        url += `&${urlParams}`
      }
      return url
    }
  },
  methods: {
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
    async bindUser(cidCode) {
      try {
        await bindCIDUser(cidCode)
      } catch (e) {
        console.log(e)
      } finally {
        this.showWebview = true
      }
    }
  }
}
</script>
