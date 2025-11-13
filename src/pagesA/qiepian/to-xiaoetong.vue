<template>
  <div class="page flex flex-direction-column justify-content-center align-items-center">
    <div class="c333 font-weight-600 fs30">点击下方按钮打开小鹅通小程序</div>
    <u-button
      type="primary"
      color="#FF5628"
      :custom-style="{
        width: '566rpx',
        height: '90rpx',
        borderRadius: '16rpx',
        fontWeight: '600',
        marginTop: '120rpx'
      }"
      :loading="loading"
      loading-text="应用打开中.."
      @click="getToken"
      >打开小鹅通</u-button
    >
  </div>
</template>

<script>
import { sparrowRegister } from '@/services/module/qiepian.js'
export default {
  name: 'ToPlaylet',
  data() {
    return {
      isGoTo: false, //已经跳转过了
      token: null,
      loading: false
    }
  },
  onShow() {
    if (this.isGoTo) {
      this.isGoTo = false
      uni.navigateBack()
    }
  },
  methods: {
    async getToken() {
      this.loading = true
      try {
        const {
          data: { data },
          errCode
        } = await sparrowRegister()
        if (!errCode) {
          this.token = data
          this.goMini()
        } else {
          uni.showToast({
            title: '获取小程序错误，请再次点击',
            icon: 'none'
          })
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.loading = true
      }
    },
    async goMini() {
      uni.navigateToMiniProgram({
        appId: 'wx07aad0022221e3ca',
        path: `/page/home/training_camp_pro/training_camp_pro?h5Url=https://appt20cj85v2294.h5.xiaoeknow.com/p/course/ecourse/course_2VNcblZocsiuI2vHG2SKJczmjTa&token=${this.token}`,
        // envVersion: require('@/../get-version-env')(),
        fail: (err) => {
          this.isGoTo = false
          uni.navigateBack()
        },
        success: () => {
          this.isGoTo = true
        }
      })
    }
  },
  onLoad() {}
}
</script>

<style lang="scss" scoped>
.page {
  width: 100vw;
  height: 100vh;
}

.to-btn {
  width: 560rpx;
  height: 90rpx;
  font-size: 28rpx;
  font-weight: 500;
  line-height: 90rpx;
  color: #fff;
  text-align: center;
  background: #ff5628;
  border-radius: 16rpx;
  box-shadow: 0 5px 20px rgb(96 82 255 / 10%);
}
</style>
