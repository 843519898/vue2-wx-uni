<template>
  <div>
    <!-- #ifdef H5 -->
    <iframe v-if="url" :src="url" frameborder="0" class="h5-iframe" @load="onIframeLoad"></iframe>
    <!-- #endif -->
    <!-- #ifdef MP-WEIXIN -->
    <web-view v-if="url" :src="url" @message="onMessage"></web-view>
    <!-- #endif -->
  </div>
</template>

<script>
import { getContext, removeContext } from './index'

export default {
  name: 'Index',
  data() {
    return {
      id: null,
      url: '',
      context: null
    }
  },
  onLoad(options) {
    let id = options.id
    this.id = id
    this.context = getContext(id)
    this.url = `${this.context.host}/?aid=${this.context.appid}`
  },
  methods: {
    onIframeLoad() {
      // 建立iframe通信
      window.addEventListener('message', (e) => {
        // 验证消息来源
        if (e.origin !== new URL(this.url).origin) return

        if (e.data.msg == 'verifySuccess') {
          this.context.callback({
            ticket: e.data.data.ticket
          })
          removeContext(this.id)
          uni.navigateBack()
        }
      })
    },

    // 向iframe发送消息
    postMessageToIframe(data) {
      const iframe = document.querySelector('.h5-iframe')
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage(data, new URL(this.url).origin)
      }
    },
    onMessage({ type, detail }) {
      if (type != 'message') {
        return
      }
      let [{ msg, data }] = detail.data
      if (msg == 'verifySuccess') {
        this.context.callback(data)
        removeContext(this.id)
      }
    }
  }
}
</script>

<style>
.h5-iframe {
  width: 100%;
  height: 100vh;
  border: none;
}
</style>
