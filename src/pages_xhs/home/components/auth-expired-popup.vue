<template>
  <view>
    <u-popup :show="showPopup" mode="bottom" :close-on-click-overlay="false" round="16rpx">
      <view class="picker-body pt24">
        <view class="flex justify-content-end pr24">
          <view style="width: 80rpx; height: 40rpx" class="flex justify-content-end" @click="onClose">
            <img src="@cdn?d888b56d7ae9" class="w-40 h-40" />
          </view>
        </view>
      </view>
      <view class="w-full flex flex-col items-center px-32 box-border">
        <img class="h-160 w-160" src="@cdn?83fa8db51560" />
        <view class="w-full box-border flex flex-col border-b-1 border-b-#E5E6EB border-b-solid p-32">
          <view class="text-center text-32 font-600 line-height-48 text-#1D2129">
            <span class="text-#FF5628 mr-8">{{ expiredAuthorList.length }}</span> 个小红书号授权过期，请尽快处理
          </view>
        </view>
        <view
          class="w-full box-border rounded-16 bg-#FFF9F2 p-16 text-#FF7D00 text-24 font-400 line-height-40 flex items-center mt-32"
        >
          <u-icon name="info-circle-fill" color="#FF7D00" size="16"></u-icon>
          <text class="ml-10">授权过期无法获取订单、自动换高佣、商品佣金监控</text>
        </view>
        <scroll-view
          :scroll-y="true"
          class="mt-16 mb-32 w-full flex flex-col safe-area-inset-bottom h-full"
          :style="{ height: expiredAuthorList.length > 3 ? '530rpx' : '100%' }"
        >
          <view
            v-for="item in expiredAuthorList"
            :key="item.author_id"
            class="mt-16 flex items-center justify-between rounded-8 bg-#F7F8FA p-32"
          >
            <view class="flex items-center">
              <img :src="item.avatar_medium" class="h-88 w-88 rounded-50%" />
              <view class="ml-16 flex flex-col">
                <view class="w-280 truncate text-28 font-600 line-height-40 text-#1D2129">
                  {{ item.nickname }}
                </view>
                <view v-if="item.total_fans_cnt" class="text-24 font-400 line-height-40 text-#86909C">
                  粉丝数：{{ formatNumber(item.total_fans_cnt) }}
                </view>
              </view>
            </view>
            <view class="flex items-center" @click="onReAuth">
              <view class="text-#FF5628 text-24 font-weight-400 line-height-44">重新授权</view>
              <u-icon name="arrow-right" size="12" color="#FF5628"></u-icon>
            </view>
          </view>
        </scroll-view>
      </view>
    </u-popup>
    <AuthDouPopup ref="authDouPopup" :z-index="10080" @success="onSuccess" />
  </view>
</template>

<script>
import dayjs from 'dayjs'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import { getUserAuthor } from '@/services/module/dou'
import { AUTH_DIALG_LAST_SHOW_DATE_KEY_XHS } from '@/store/modules/platform'
export default {
  name: 'AuthExpiredPopup',
  components: { AuthDouPopup },
  props: {},
  data() {
    return {
      showPopup: false,
      expiredAuthorList: []
    }
  },
  methods: {
    // 格式化数值
    formatNumber(num) {
      console.log(num, '222')

      if (num < 10000) {
        return num.toString()
      } else {
        return (num / 10000).toFixed(2) + 'w'
      }
    },
    onReAuth() {
      this.$refs.authDouPopup.onOpen()
    },
    onOpen(list) {
      this.expiredAuthorList = list
      const lastShowDate = uni.getStorageSync(AUTH_DIALG_LAST_SHOW_DATE_KEY_XHS)
      const currentDate = dayjs()
      // 超过7天才显示弹窗
      if (!lastShowDate || currentDate.diff(lastShowDate, 'day') > 6) {
        this.showPopup = true
        // uni.hideTabBar()
      }
    },
    onClose() {
      this.showPopup = false
      uni.showTabBar()
      // 存当前关闭弹窗时的日期
      const currentDate = dayjs()
      uni.setStorageSync(AUTH_DIALG_LAST_SHOW_DATE_KEY_XHS, currentDate)
    },
    async onSuccess() {
      try {
        const {
          data: { errCode, data, errMsg }
        } = await getUserAuthor()
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.expiredAuthorList = data.filter((item) => item.type === 3)
        // 过期抖音号为空时关闭弹窗显示tabbar
        if (this.expiredAuthorList.length === 0) {
          this.onClose()
        }
      } catch (error) {
        console.log('🚀 ~ onSuccess ~ error:', error)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';
// 样式穿透，调整底部弹窗位置以适配 tabBar
::v-deep .u-popup__content {
  bottom: 50px !important;
}
</style>
