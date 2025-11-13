<template>
  <u-popup
    :show="show"
    mode="center"
    :overlay-style="{
      zIndex: 70099
    }"
    :z-index="70099"
    :close-on-click-overlay="closeOnClickOverlay"
    bg-color="transparent"
    @close="onClose"
  >
    <div class="content absolute l0" style="top: 12rpx"></div>
    <div class="main relative">
      <div class="flex align-items-center ml20 relative">
        <img
          :src="require('@cdn?031d40b4e6da')"
          style="width: 184rpx; height: 184rpx"
          class="flex-shrink-0"
          alt=""
        />
        <div class="mt50 ml40">
          <img :src="require('@cdn?5d8dd2b69d6e')" style="width: 276rpx; height: 54rpx" alt="" />
          <img
            :src="require('@cdn?aa4061027d75')"
            style="width: 298rpx; height: 30rpx; margin-top: 34rpx"
            alt=""
          />
        </div>
      </div>
      <div class="pl24 pr24 opacity7">
        <u-line color="#fff" margin="48rpx 0 80rpx 0"></u-line>
      </div>
      <div class="grid-box">
        <div class="flex align-items-center pl20">
          <div class="green-circle"></div>
          <img :src="require('@cdn?5c9cd3838454')" style="width: 144rpx; height: 34rpx" alt="" />
        </div>
        <div class="flex align-items-center justify-content-end pr10">
          <div class="green-circle"></div>
          <img :src="require('@cdn?cac45f2c99bc')" style="width: 214rpx; height: 34rpx" alt="" />
        </div>
        <div class="flex align-items-center pl20">
          <div class="green-circle"></div>
          <img :src="require('@cdn?34286e358b25')" style="width: 216rpx; height: 34rpx" alt="" />
        </div>
        <div class="flex align-items-center justify-content-end pr10">
          <div class="green-circle"></div>
          <img :src="require('@cdn?e01898c5002d')" style="width: 214rpx; height: 34rpx" alt="" />
        </div>
        <div class="flex align-items-center pl20">
          <div class="green-circle"></div>
          <img :src="require('@cdn?de4c44ff45f2')" style="width: 144rpx; height: 34rpx" alt="" />
        </div>
      </div>
      <div class="flex justify-content-center mt75">
        <div class="button font-weight-500" @click="onJump">去关注</div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'IndexSelectPopup',
  props: {
    closeOnClickOverlay: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      show: false,
      promiseCb: null
    }
  },
  methods: {
    async onOpen() {
      uni.hideTabBar()
      this.show = true
      return new Promise((resolve) => {
        this.promiseCb = resolve
      })
    },
    onClose({ isJump = false } = {}) {
      uni.showTabBar()
      this.show = false
      this.promiseCb?.(isJump)
    },
    onJump() {
      this.onClose({ isJump: true })
      this.$emit('ok')
    }
  }
}
</script>

<style lang="scss" scoped>
.content {
  width: 682rpx;
  height: 740rpx;
  background: linear-gradient(139deg, #ff5959 0%, #ff4d71 100%, #ff4d71 100%);
  border-radius: 28rpx;
}

.main {
  width: 682rpx;
  height: 752rpx;
  //padding: 0 38rpx;
  //border-radius: 28rpx;
}

.button {
  width: 378rpx;
  height: 104rpx;
  font-size: 32rpx;
  font-weight: bold;
  line-height: 104rpx;
  color: #857635;
  text-align: center;
  background: #ffec94;
  border-radius: 52rpx;
}

.green-circle {
  width: 27rpx;
  height: 27rpx;
  margin-right: 28rpx;
  background: #34c0b3;
  border-radius: 50%;
}

.grid-box {
  display: grid;
  padding: 0 10rpx;
  grid-template-columns: 1fr 1fr;
  gap: 46rpx 0;
}
</style>
