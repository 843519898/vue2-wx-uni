<template>
  <web-view v-if="showWebview" :src="webviewUrl" />
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Webview',
  data() {
    return {
      showWebview: false,
      tempWebviewUrl: ''
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    webviewUrl() {
      return this.tempWebviewUrl + `${this.token ? '?token=' + this.token : ''}`
    }
  },
  onLoad(option) {
    this.tempWebviewUrl = decodeURIComponent(option.url)
    this.showWebview = true
  }
}
</script>

<style scoped></style>
