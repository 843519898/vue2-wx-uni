<template>
  <web-view v-if="showWebview" :src="webviewUrl"></web-view>
  <u-loading-page v-else :loading="true" />
</template>

<script>
import store from '@/store'
import { getAppInlineH5Url } from '@/utils/tools'

export default {
  data() {
    return {
      showWebview: true,
      showed: false,
      hash: new Date().getTime()
      //   webviewUrl: `http://localhost:8080/wx/invite-new?token=${store.state.user.token}&from=cx#wechat_redirect`
    }
  },
  computed: {
    webviewUrl() {
      return `${getAppInlineH5Url()}/wx/invite-new?token=${store.state.user.token}&env=cx-mini#${
        this.hash
      }#wechat_redirect`
    }
  },
  onShow() {
    if (!this.showed) return
    this.hash = new Date().getTime()
    this.showWebview = false
    this.$nextTick(() => {
      setTimeout(() => {
        this.showWebview = true
      }, 1000)
    })
  },
  onHide() {
    this.showed = true
  }
}
</script>

<style lang="scss" scoped></style>
