<template>
  <u-popup
    :show="show"
    mode="center"
    :round="16"
    :safe-area-inset-bottom="false"
    bg-color="transparent"
    @close="onClose"
  >
    <div class="w-682 box-sizing-border-box pb48 pt32 bg-f br28">
      <div class="text-align-center fs44 font-weight-600 c333">什么是蝉剪</div>
      <div class="text-align-center mt32 fs28 c666 pl48 pr48">
        蝉剪是一款高效的直播切片工具，支持开播自动录屏，云端存储，可边看直播边剪辑，让视频发布快人一步
      </div>
      <div class="text-align-center fs44 c333 font-weight-600 mt54">如何使用蝉剪？</div>
      <div class="flex-center">
        <div class="w-560 h-112 bg-[#F0F0F0] br16 flex-center c333 fs36 font-weight-600 mt24">
          https://www.chanjian.cc
        </div>
      </div>
      <div class="c999 fs24 mt50 text-align-center">复制链接到PC浏览打开</div>
      <div class="flex-center mt24">
        <u-button
          type="primary"
          color="#ff5628"
          :custom-style="{
            width: '560rpx',
            height: '90rpx',
            borderRadius: '16rpx',
            fontSize: '28rpx',
            fontWeight: 600
          }"
          @click="onFuncButton()"
          >复制链接
        </u-button>
      </div>
      <div class="mt68 pl30 pr30">
        <div class="flex align-items-center">
          <img src="@cdn?9659b0ae3820" class="w-30 h-30" />
          <span class="fs28 c333 font-weight-500 ml16">温馨提示</span>
        </div>
        <div class="mt30 fs24 c999">
          1. 请用当前登录手机号通过验证码方式登录<br /><br />
          2. 即将跳转到第三方工具链接，该工具不属于本平台服务范围，请您合法合理使用。
        </div>
      </div>
    </div>
  </u-popup>
</template>
<script>
import { copyToClipboard } from '@/utils/tools'

export default {
  name: 'CjQiepianPopup',
  data() {
    return {
      show: false
    }
  },
  methods: {
    onOpen() {
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onFuncButton() {
      copyToClipboard('https://www.chanjian.cc')
    }
  }
}
</script>

<style scoped lang="scss"></style>
