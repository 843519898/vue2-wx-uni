<template>
  <u-popup :show="show" mode="center" round="32rpx" duration="0" @close="close()">
    <div class="box">
      <div class="flex flex-direction-column align-items-center justify-content-center p40">
        <div class="fs32 font-weight-600 c333">什么是蝉剪</div>
        <div class="font-box mt40">
          蝉剪是一款高效的直播切片工具，支持开播自动录屏，云端存储，可边直播边剪辑，让视频发布快人一步。
        </div>
        <div class="fs32 font-weight-600 c333 mt40">怎么使用蝉剪？</div>
        <div class="url-box c999 mt20">
          {{ chanjianUrl }}
        </div>
        <div class="mt20 fs24 c999">复制链接到PC浏览器打开</div>
        <div class="know-btn mt32" @click="copyUrl">复制链接</div>
        <div class="mt40" style="width: 100%; height: 2rpx; background: #f1f1f1"></div>
        <div class="relative w100p">
          <div class="pl20 pr20">
            <div class="flex align-items-baseline mt24">
              <div class="num-circle flex-shrink-0">1</div>
              <div class="ml12 c999 fs24 lh2">请用当前登录手机号通过验证码方式登录</div>
            </div>
            <div class="flex align-items-baseline mt20">
              <div class="num-circle flex-shrink-0">2</div>
              <div class="ml12 c999 fs24 lh2">
                即将跳转到第三方工具链接，该工具不属于本平台服务范围，请您合法合理使用。
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'BindDialog',
  data() {
    return {
      show: false,
      chanjianUrl: 'https://www.chanjian.cc'
    }
  },
  methods: {
    open() {
      this.show = true
    },
    close() {
      this.$emit('close')
      this.show = false
    },
    copyUrl() {
      uni.openEmbeddedMiniProgram({
        appId: 'wxbf43b4637ccc5574',
        path: 'pages/copy/index?link=' + encodeURIComponent(this.chanjianUrl),
        envVersion: require('@/../get-version-env')()
      })
      this.close()
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  position: relative;
  width: 686rpx;

  .font-box {
    width: calc(100% - 40rpx);
    padding: 20rpx 24rpx;
    font-size: 28rpx;
    line-height: 44rpx;
    color: #666;
    background: #f9f9f9;
    border-radius: 16rpx;
  }

  .url-box {
    width: 100%;
    padding: 22rpx 0;
    text-align: center;
    background: #f9f9f9;
    border-radius: 16px;
  }

  .num-circle {
    width: 30rpx;
    height: 30rpx;
    font-size: 20rpx;
    font-weight: 600;
    line-height: 30rpx;
    color: #fff;
    text-align: center;
    background: #ff5628;
    border-radius: 50%;
  }

  .lh2 {
    line-height: 2;
  }

  .know-btn {
    width: 220rpx;
    height: 72rpx;
    font-size: 24rpx;
    font-weight: 600;
    line-height: 72rpx;
    color: #fff;
    text-align: center;
    background: #ff5628;
    border-radius: 36rpx;
    box-shadow: 0 10rpx 39rpx rgb(255 119 82 / 39.1%);
  }
}
</style>
