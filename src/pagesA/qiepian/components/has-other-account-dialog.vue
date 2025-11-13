<template>
  <u-popup :show="show" mode="center" round="32rpx" duration="0" @close="close()">
    <div class="box flex flex-direction-column align-items-center justify-content-center p20">
      <div class="flex flex-direction-column align-items-center fs32 font-weight-500 c000">
        当前快捷登录已绑定其他蝉选账号<br />
        请更换快捷登录进行绑定
      </div>
      <div class="font-box mt50 c666 fs24">
        <div class="">若想使用工作台，请进行以下操作：</div>
        <div class="">1、打开微信应用退出登录</div>
        <div class="">2、在微信应用重新登录没有绑定过蝉选账号的快捷登录</div>
        <div class="">3、重新进入蝉选小程序直播切片进入工作台</div>
        <div class="mt30">有其他问题点击个人中心切片客服</div>
      </div>
      <div class="know-btn mt20" @click="close()">我知道了</div>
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
      this.$emit('close')
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  width: 530rpx;
  height: 660rpx;

  .font-box {
    width: 400rpx;
    line-height: 2;
  }

  .know-btn {
    width: 376rpx;
    height: 72rpx;
    font-size: 24rpx;
    line-height: 72rpx;
    color: #fff;
    text-align: center;
    background: #ff5628;
    border-radius: 16rpx;
    box-shadow: 0 10rpx 39rpx rgb(255 119 82 / 39.1%);
  }
}
</style>
