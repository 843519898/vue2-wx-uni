<template>
  <view class="page flex flex-direction-column align-items-center justify-content-center">
    <view class="bg flex flex-direction-column align-items-center justify-content-center">
      <view class="flex-2"></view>
      <view class="c333 fs36 font-weight-500">您的快捷登录未绑定蝉选</view>
      <view class="c333 fs28 mt30">可选择创建新账号或绑定已有账号</view>
      <view class="flex-1"></view>
    </view>
    <view class="flex-2"></view>

    <view class="btn-box">
      <view class="pl60 pr60">
        <view>
          <button class="btn-2" @click="onNew">创建新账号</button>
        </view>

        <view class="mt30">
          <button class="btn-1" @click="onBind">绑定已有账号</button>
        </view>
      </view>
    </view>
    <view class="flex-1"></view>
    <back-app></back-app>
  </view>
</template>

<script>
import { cmmRoutes } from '@/routes'
import { gls } from '@/utils/storage'

export default {
  name: 'Select',
  onLoad(query) {
    const unionId = query?.unionId ?? gls('BIND_UER_UNION_ID')
    this.unionId = unionId
  },
  data() {
    return { unionId: '' }
  },
  methods: {
    async onNew() {
      cmmRoutes.nav2_login_new(this.unionId)
    },

    async onBind() {
      cmmRoutes.nav2_login_bind(this.unionId)
    }
  }
}
</script>

<style lang="scss" scoped>
.page {
  .bg {
    width: 100%;
    height: 593rpx;
    background: url('~@cdn?3676a0c01bf4') no-repeat;
    background-size: 100% 100%;
  }

  .btn-box {
    width: 100%;

    .btn-2 {
      height: 90rpx;
      font-size: 28rpx;
      line-height: 90rpx;
      color: #fff;
      background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
      box-shadow: 0 10px 40px -10px rgb(255 119 82 / 39%);
    }

    .btn-1 {
      height: 90rpx;
      font-size: 28rpx;
      line-height: 90rpx;
      color: #ff7752;
      background: transparent;
      border: 1rpx solid #ff7752;
    }
  }

  min-height: 100vh;
}
</style>
