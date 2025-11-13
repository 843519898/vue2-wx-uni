<template>
  <div class="no-content-popup">
    <u-popup v-model="show" mode="center" :mask-close-able="false">
      <div style="height: 12rpx"></div>
      <div class="content pb100 relative pl40 pr40">
        <div class="flex">
          <div class="flex-shrink-0" style="transform: translateY(-12rpx)">
            <img src="@cdn?031d40b4e6da" style="width: 184rpx; height: 184rpx" />
          </div>
          <div class="ml24 pt48 flex flex-direction-column">
            <img src="@cdn?480779d219c9" style="width: 334rpx; height: 46rpx" />
            <img src="@cdn?d9f529491dbf" style="width: 390rpx; height: 32rpx" class="mt32" />
          </div>
        </div>
        <div style="height: 2rpx; border: 2rpx solid #fff; opacity: 0.2" class="mt32"></div>
        <div class="flex justify-content-center mt48">
          <div
            style="width: 460rpx; height: 460rpx"
            class="bg-f br24 flex align-items-center justify-content-center overflow-hidden"
          >
            <u-image :src="code" :width="440" :height="440"></u-image>
          </div>
        </div>
        <div class="flex justify-content-center mt48">
          <img src="@cdn?5bdffb3e2919" style="width: 358rpx; height: 32rpx" />
        </div>
      </div>
      <div class="text-align-center mt50">
        <img src="@cdn?e78a480cbad7" style="width: 144rpx; height: 144rpx" @click="onClose" />
      </div>
    </u-popup>
  </div>
</template>

<script>
import { getOfficerAddress } from '@/services/module/takeSample'

export default {
  name: 'CodeSamplePopup',
  data() {
    return {
      show: false,
      code: ''
    }
  },
  methods: {
    onOpen() {
      this.show = true
      this.getApiCode()
    },
    onClose() {
      this.show = false
    },
    onJump() {
      this.show = false
      this.$emit('ok')
    },
    async getApiCode() {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await getOfficerAddress()
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.code = data
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.content {
  z-index: 1;
  width: 682rpx;
  background: linear-gradient(139deg, #ff5959 0%, #ff4d71 100%, #ff4d71 100%);
  border-radius: 28rpx;
}
</style>
