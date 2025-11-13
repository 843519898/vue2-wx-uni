<template>
  <view class="pages fs28 c333 pb24">
    <view class="mine-info fs36 pt14 pl24 flex align-items-center" :style="{ 'padding-top': customBar }">
      <u-avatar class="mt16 ml24 mr16 mb30" size="120rpx" :src="getAvatar" />
      <view class="flex flex-direction-column justify-content-space-between ml16" style="max-width: 60%">
        <text class="flex mb16 ellipsis-1">{{ hasPath(['nickname'], info) ? info.nickname : '--' }}</text>
        <view class="flex align-items-center">
          <view class="border-id fs24 flex align-items-center c999 pl18 pr18 white-space mr10"
            >ID：{{ hasPath(['id'], info) ? info.id : '--' }}</view
          >
          <text class="c999 fs24 flex white-space">选品上蝉选，选爆品快人一步！</text>
        </view>
      </view>
    </view>
    <view class="column flex align-items-center mb24" @click="onChangeInfo">
      <img class="img-icon flex-shrink-0" :src="require('@cdn?7ffa3176b435')" alt="" />
      <view class="column-item flex justify-content-space-between align-items-center">
        <text>切换身份</text>
        <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
      </view>
    </view>
    <view class="column mb24">
      <div class="flex align-items-center" @click="viewLog">
        <img class="img-icon flex-shrink-0" :src="require('@cdn?0311d1c7441d')" alt="" />
        <view
          class="column-item flex justify-content-space-between align-items-center"
          style="border-bottom: 2rpx solid #eee"
        >
          <text>达人查看日志</text>
          <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
        </view>
      </div>
      <div class="flex align-items-center" @click="onGotoFav">
        <img class="img-icon flex-shrink-0" :src="require('@cdn?c666670520c4')" alt="" />
        <view class="column-item flex justify-content-space-between align-items-center">
          <text>收藏</text>
          <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
        </view>
      </div>
    </view>
    <view class="column flex align-items-center mb24" @click="onSignOut()">
      <img class="img-icon flex-shrink-0" :src="require('@cdn?f27d726a7f2a')" alt="" />
      <view class="column-item flex justify-content-space-between align-items-center">
        <text>退出登录</text>
        <image :src="require('@cdn?4124d8651faa')" class="img-icon2"></image>
      </view>
    </view>
    <back-app></back-app>
    <tabBar page-path="/pages/instool/mine"></tabBar>
  </view>
</template>

<script>
import Vue from 'vue'
import { mapActions, mapGetters } from 'vuex'
import { hasPath, path } from 'ramda'
import { exitLogin } from '../../common/login'
import { getCXAvatar } from '@/utils/tools'

export default {
  name: 'Mine',
  data() {
    return {
      customBar: Vue.prototype.customBar + Vue.prototype.statusBar - 1 + 'px'
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    getAvatar() {
      return getCXAvatar(path(['avatar'], this.info))
    }
  },
  methods: {
    path,
    hasPath,
    ...mapActions('user', ['updateToken', 'updateUserInfo', 'clearToken', 'clearUserInfo', 'changeInstool']),
    onGotoFav() {
      uni.navigateTo({
        url: '/pages_instool/instool/fav/index'
      })
    },
    viewLog() {
      uni.navigateTo({
        url: '/pages_instool/instool/mine/viewLog'
      })
    },
    onChangeInfo() {
      wx.showModal({
        content: '是否切换为达人身份',
        confirmColor: '#ff7752',
        success: (res) => {
          if (res.confirm) {
            this.changeInstool(false)
            uni.reLaunch({
              url: '/pages/index/index'
            })
          }
        }
      })
    },
    onSignOut() {
      const that = this
      wx.showModal({
        content: '是否退出登录',
        confirmColor: '#ff7752',
        success(res) {
          if (res.confirm) {
            that.confirmOut()
          }
        }
      })
    },
    async confirmOut() {
      await exitLogin()
    },
    refresh() {
      uni.stopPullDownRefresh()
    }
  }
}
</script>

<style lang="scss" scoped>
.pages {
  min-height: 100vh;
  background-color: #f5f5f5;
  background-image: url('~@cdn?c8dc5d26f38c');
  background-repeat: no-repeat;
  background-size: contain;

  .mine-info {
    .border-id {
      height: 40rpx;
      border: 1rpx solid #999;
      border-radius: 20rpx;
    }
  }

  .column {
    margin: 24rpx 24rpx 0;
    background-color: #fff;
    border-radius: 10rpx;

    .img-icon {
      width: 44rpx;
      height: 44rpx;
      margin: 0 16rpx 0 24rpx;
    }

    .img-icon2 {
      width: 14rpx;
      height: 24rpx;
      margin: auto 11px;
    }

    .column-item {
      width: 100%;
      height: 110rpx;
      line-height: 56px;
    }
  }
}
</style>
