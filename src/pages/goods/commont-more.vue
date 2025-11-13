<template>
  <view>
    <u-navbar
      v-if="!isInMiniProgram"
      title="详情"
      :title-style="{ fontWeight: 'bold' }"
      :safe-area-inset-top="true"
    >
      <div slot="left" class="u-nav-slot flex items-center outline-none">
        <img src="@cdn?15d6b26c473a" class="w-48 h-48" @click="onBackpage" />
      </div>
    </u-navbar>
    <web-view :src="url" style="width: 100%; margin-top: 44px" @message="onMessage"></web-view>
  </view>
</template>

<script>
import Vue from 'vue'
import { exitLogin } from '@/common/login.js'
import { mapGetters } from 'vuex'
export default {
  name: 'CommontMore',
  data() {
    return {
      url: '',
      isInMiniProgram: Vue.prototype.isInMiniProgram
    }
  },
  onShareAppMessage() {
    return this.shareData
  },
  onLoad(options) {
    if (options?.url) {
      let url = decodeURIComponent(options?.url ?? '')
      if (this.token) {
        if (url.includes('?')) {
          this.url = url + '&token=' + this.token
        } else {
          this.url = url + '?token=' + this.token
        }
      } else {
        this.url = url
      }
      return
    }
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('acceptDataFromOpenerPage', (data) => {
      let url = data?.url ?? ''
      if (this.token) {
        if (url.includes('?')) {
          this.url = url + '&token=' + this.token
        } else {
          this.url = url + '?token=' + this.token
        }
      } else {
        this.url = url
      }
    })
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  methods: {
    onMessage(e) {
      console.log('from webview message:')
      console.log(e)
      const messageList = e?.detail?.data ?? []
      messageList.forEach((e) => {
        switch (e.cmd) {
          case 'logout':
            exitLogin('', false, this.isInMiniProgram)
            break
          case 'setShare':
            this.shareData = e.shareData
            break
        }
      })
    },
    onBackpage() {
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped></style>
