<template>
  <u-popup :show="show" mode="center" round="32rpx" duration="0" @close="close()">
    <div class="box flex flex-direction-column align-items-center justify-content-center p20">
      <div class="flex flex-direction-column align-items-center fs32 font-weight-500 c000">
        该快捷登录已绑定其他蝉选账号<br />
        请联系客服换绑
      </div>
      <div class="qrCode-box p20 mt56">
        <img class="w100p h100p" src="@cdn?5fb6cf8ac59a" alt="" />
      </div>
      <div class="flex flex-direction-column align-items-center c666 font-weight-400 fs24 mt32">
        <div>请<span class="c333">长按/截图</span><br /></div>
        微信扫一扫添加客服
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'BindDialog',
  data() {
    return {
      show: false
    }
  },
  methods: {
    open() {
      this.show = true
    },
    close() {
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  width: 530rpx;
  height: 660rpx;

  .qrCode-box {
    width: 290rpx;
    height: 290rpx;
    background: #fff;
    border: 2rpx solid #e0e0e0;
    border-radius: 20px;
  }
}
</style>
