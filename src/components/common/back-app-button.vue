<template>
  <view v-if="showButton" class="back-app-button">
    <button class="app-button" open-type="launchApp" app-parameter="wechat" @error="launchAppError">
      <image :src="require('@cdn?a614c2fc20de')" style="width: 11rpx; height: 19rpx"></image>
      <text class="fs24 c333 ml8 mr8">返回蝉选</text>
      <image
        :src="require('@cdn?a797306acbb6')"
        style="width: 29rpx; height: 28rpx"
        @click.stop="closeButton"
      ></image>
    </button>
  </view>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'BackAppButton',
  computed: {
    showButton() {
      return this.$store.state.common.backApp
    }
  },
  launchAppError(e) {
    console.log(e.detail.errMsg)
    uni.showToast({
      title: e.detail.errMsg,
      icon: 'none'
    })
  },
  methods: {
    launchAppError(e) {
      console.log(e.detail.errMsg)
      uni.showToast({
        title: e.detail.errMsg,
        icon: 'none'
      })
    },
    closeButton() {
      this.initDateApp()
    },
    ...mapActions(['upDateBackApp', 'initDateApp'])
  }
}
</script>

<style lang="scss" scoped>
.back-app-button {
  position: fixed;
  bottom: 20%;
  left: 0;
  z-index: 1000;
  background: #fff;
  border-radius: 0 100rpx 100rpx 0;

  .app-button {
    display: flex;
    width: 230rpx;
    height: 60rpx;
    border-radius: 0 100rpx 100rpx 0;
    box-shadow: 0 6rpx 20rpx -3rpx rgb(239 189 189 / 88%);
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }
}
</style>
