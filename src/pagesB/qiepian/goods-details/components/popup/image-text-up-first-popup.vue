<template>
  <u-popup :show="show" mode="center" :close-on-click-overlay="false" bg-color="transparent">
    <div class="main relative">
      <div class="mt-32 text-center text-44 font-600 c333">图文切片素材上线！</div>
      <div class="mt-40 flex justify-content-center">
        <div
          class="w-542 h-612 rounded-16 flex justify-content-center align-items-center"
          style="border: 2px solid rgb(151 151 151 / 30%)"
        >
          <img src="@cdn?524186e63bb0" class="w-474 h-548" alt="" />
        </div>
      </div>
      <div class="mt-40 text-center text-32 c666 font-400">创作素材新增了图文，可往下互动查看</div>
      <div class="mt-48 pb-32 flex justify-content-center">
        <div class="button font-weight-500" @click="onClose">我知道了</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { gls, sls } from '@/utils/storage.js'
export default {
  name: 'ImageTextUpFirstPop',
  data() {
    return {
      show: false
    }
  },
  methods: {
    onOpen() {
      this.show = true
      sls('imageTextFirst', 1)
    },
    onClose() {
      this.show = false
    },
    init() {
      if (gls('imageTextFirst') != 1) {
        this.onOpen()
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.main {
  width: 682rpx;
  background: #fff;
  border-radius: 28rpx;
}

.button {
  width: 586rpx;
  height: 90rpx;
  font-size: 32rpx;
  font-weight: bold;
  line-height: 90rpx;
  color: #fff;
  text-align: center;
  background: #ff5628;
  border-radius: 16rpx;
}
</style>
