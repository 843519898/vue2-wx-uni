<template>
  <div>
    <u-popup
      :show="show"
      mode="center"
      :round="16"
      :width="477"
      :safe-area-inset-bottom="false"
      bg-color="transparent"
      @close="onClose"
    >
      <div class="w-540 bg-#FFF rounded-16 relative flex flex-col items-center justify-center pt-48 pb-40">
        <img src="@cdn?ae0bf7f3bf36" class="w-40 h-40 absolute top-24 right-24" @click="onClose" />
        <img src="@cdn?79e07e26cd47" class="w-128 h-128" />
        <div class="text-#1D2129 text-36 font-500 mt-32">请使用微信验证安全</div>
        <div class="text-#4E5969 text-28 mt-16">为保障您的账号安全，请验证后使用</div>
        <u-button
          type="primary"
          color="#FF5628"
          shape="circle"
          :custom-style="{
            width: '460rpx',
            height: '80rpx',
            fontWeight: '500',
            marginTop: '48rpx',
            fontSize: '32rpx'
          }"
          :loading="loadingButton"
          loading-text="快捷登录验证"
          @click="getFunc"
          >快捷登录验证</u-button
        >
      </div>
    </u-popup>
    <wx-limit-popup ref="wxLimitPopupRef" @ok="onClick"></wx-limit-popup>
    <error-limit-popup ref="errorLimitPopupRef" @ok="onClick"></error-limit-popup>
  </div>
</template>

<script>
import { getVerifyByWxCode } from '@/services/module/user'
import { login } from '@/utils/weixin'
import WxLimitPopup from './wx-limit-popup.vue'
import ErrorLimitPopup from './error-limit-popup.vue'

export default {
  name: 'CxLimitPopup',
  components: { ErrorLimitPopup, WxLimitPopup },
  data() {
    return {
      show: false,
      loadingButton: false,
      indexInfo: {}
    }
  },
  methods: {
    onOpen() {
      this.show = true
    },
    onClick() {
      this.$emit('ok')
    },
    onClose() {
      this.show = false
    },
    async getFunc() {
      this.loadingButton = true
      const { code } = await login()
      const {
        data: { data, errCode, errMsg }
      } = await getVerifyByWxCode({
        code
      })
      this.loadingButton = false
      if (errCode !== 0) {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
        return
      }
      if (data?.status === 1) {
        this.onClose()
        this.$emit('ok')
        uni.showToast({
          title: '验证通过，可以继续使用',
          icon: 'none'
        })
      }
      if (data?.status === 2) {
        this.onClose()
        this.$refs.wxLimitPopupRef.onOpen()
      }
      if (data?.status === 3) {
        this.onClose()
        this.$refs.errorLimitPopupRef.onOpen()
      }
    }
  }
}
</script>

<style scoped lang="scss"></style>
