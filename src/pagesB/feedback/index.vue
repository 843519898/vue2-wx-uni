<template>
  <div>
    <u-navbar
      v-if="!isInMiniProgram"
      title="我的客服"
      :title-style="{ fontWeight: 'bold' }"
      :safe-area-inset-top="true"
    >
      <div slot="left" class="u-nav-slot flex items-center outline-none">
        <img src="@cdn?15d6b26c473a" class="w-48 h-48" @click="onBackpage" />
      </div>
    </u-navbar>
    <div :class="{ 'is-top': !isInMiniProgram }">
      <web-view v-if="showWebview" :src="webviewUrl" @message="onMessage" />
      <u-loading-page v-else :loading="true" />
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import { getAppInlineH5Url, getUrlParam, onSaveNetworkImage, setUrlParams } from '@/utils/tools'
import store from '@/store'
import { mapGetters } from 'vuex'
import { isRelease } from '@/utils/env'

export default {
  name: 'Feedback',
  data() {
    return {
      from: '',
      showWebview: true,
      webviewUrl: null,
      isInMiniProgram: Vue.prototype.isInMiniProgram
    }
  },
  async onLoad(option) {
    if (!isRelease) {
      uni.reLaunch({
        url: `/pages/index/index`
      })
      return
    }
    if (option['token']) {
      await store.dispatch('user/clearToken', false)
      await store.dispatch('user/clearUserInfo', false)
      await this.updateToken(option['token'])
      await this.getUserInfo()
    }
    this.from = option.from || 'douyin_index'
    let formSrc = `${getAppInlineH5Url()}/feedback/index?from=${this.from}&kolqr=${option.kolqr || ''}`
    if (this.token) {
      formSrc = setUrlParams(formSrc, 'token', this.token)
    }
    this.webviewUrl = formSrc
    console.log('webViewUrl', this.webViewUrl)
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
    },
    onBackpage() {
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped>
.is-top {
  .uni-webview--fullscreen {
    top: 44px !important;
  }
}
</style>
