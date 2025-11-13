<template>
  <u-overlay :show="show" @click="onClose">
    <div class="box box-border relative" @click.stop="">
      <div style="position: relative; width: 680rpx; height: 756rpx; overflow: hidden; border-radius: 24rpx">
        <div class="w-680 h-756 absolute top-0 left-0 z-99999 opacity-0">
          <u-image :src="codeData.dk_code_img" width="680rpx" height="756rpx" />
        </div>
        <img class="absolute top-0" style="width: 100%; height: 100%" src="@cdn?a0e0b39e1f31" alt="" />
        <div
          class="box-border"
          style="
            position: absolute;
            bottom: 0;
            width: 100%;
            height: 260rpx;
            padding: 24rpx;
            background: linear-gradient(180deg, rgb(255 255 255 / 87%) 0%, #fff 35.94%);
          "
        >
          <div style="display: flex; justify-content: space-between; align-items: center">
            <div style="font-size: 24rpx; color: #666">
              <div style="display: flex">
                <img style="width: 32rpx; height: 32rpx" src="@cdn?699e2a3fc27a" alt="" />
                <div style="margin-left: 12rpx">保存图片到相册</div>
              </div>
              <div style="display: flex; margin-top: 26rpx">
                <img style="width: 32rpx; height: 32rpx" src="@cdn?1ba7edb453c5" alt="" />
                <div style="margin-left: 12rpx">打开抖音到搜索页扫一扫</div>
              </div>
            </div>
            <u-image shape="circle" width="144rpx" height="144rpx" :src="codeData.dk_code_img" alt="" />
          </div>
          <div style="display: flex; margin-top: 26rpx; justify-content: space-between; align-items: center">
            <img style="width: 134rpx; height: 34rpx" src="@cdn?4fd52a38e245" alt="" />
            <div style="font-size: 22rpx; letter-spacing: 6rpx; color: #666">美好生活 触手可得</div>
          </div>
        </div>
      </div>
      <img
        style="display: flex; width: 80rpx; height: 80rpx; margin-top: 80rpx; justify-content: center"
        src="@cdn?74d19fadde2f"
        alt=""
        @click="onClose"
      />
    </div>
  </u-overlay>
</template>
<script>
export default {
  name: 'RedPacketPopup',
  props: {
    codeData: Object
  },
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
    }
  }
}
</script>

<style scoped lang="scss">
.box {
  display: flex;
  width: 100%;
  height: 100%;
  padding: 0 32rpx;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
