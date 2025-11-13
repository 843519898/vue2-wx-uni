<template>
  <div class="no-content-popup u-popup-zindex-10099">
    <u-popup :show="show" mode="center" @close="onClose">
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
        <u-line color="#fff" margin="48rpx 0 80rpx"></u-line>
        <div class="grid-box">
          <div class="flex align-items-center">
            <div class="green-circle"></div>
            <img :src="require('@cdn?5c9cd3838454')" style="width: 144rpx; height: 34rpx" alt="" />
          </div>
          <div class="flex align-items-center justify-content-end pr20">
            <div class="green-circle"></div>
            <img :src="require('@cdn?cac45f2c99bc')" style="width: 214rpx; height: 34rpx" alt="" />
          </div>
          <div class="flex align-items-center">
            <div class="green-circle"></div>
            <img :src="require('@cdn?34286e358b25')" style="width: 216rpx; height: 34rpx" alt="" />
          </div>
          <div class="flex align-items-center justify-content-end pr20">
            <div class="green-circle"></div>
            <img :src="require('@cdn?e01898c5002d')" style="width: 214rpx; height: 34rpx" alt="" />
          </div>
          <div class="flex align-items-center">
            <div class="green-circle"></div>
            <img :src="require('@cdn?de4c44ff45f2')" style="width: 144rpx; height: 34rpx" alt="" />
          </div>
          <div class="flex align-items-center justify-content-end pr20">
            <div class="green-circle"></div>
            <img :src="require('@cdn?b6cf6c176711')" style="width: 216rpx; height: 34rpx" alt="" />
          </div>
        </div>
        <div class="flex justify-content-center mt75">
          <div class="button" @click="onJump">去关注</div>
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
export default {
  name: 'AttentionMasterialPopup',
  data() {
    return {
      show: false
    }
  },
  methods: {
    onOpen() {
      console.log(11222222222)
      uni.hideTabBar()
      this.show = true
    },
    onClose() {
      console.log(11111)
      uni.showTabBar()
      this.show = false
    },
    onJump() {
      this.onClose()
      this.$emit('ok')
      this.toAttentionPage()
    },
    toAttentionPage() {
      uni.navigateTo({
        url: `/pagesA/singleBlasting/follow-wechat`
      })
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
