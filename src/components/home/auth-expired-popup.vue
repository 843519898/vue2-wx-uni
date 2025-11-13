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
            <span class="text-#FF5628 mr-8"> {{ expiredAuthorList.length }}</span> 个
            {{ platformAuthName }}号授权过期{{ isTeam ? '' : '，请尽快处理' }}
          </view>
        </view>
        <view
          class="w-full box-border rounded-16 bg-#FFF9F2 p-16 text-#FF7D00 text-24 font-400 line-height-40 flex items-center mt-32"
        >
          <u-icon name="info-circle-fill" color="#FF7D00" size="16"></u-icon>
          <text class="ml-10">
            {{
              isTeam
                ? '授权过期会影响订单数据和统计，请尽快处理'
                : '授权过期无法获取订单、自动换高佣、商品佣金监控'
            }}
          </text>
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
              <img :src="item.avatar || item.author_avatar" class="h-88 w-88 rounded-50%" />
              <view class="ml-16 flex flex-col">
                <view class="w-280 truncate text-28 font-600 line-height-40 text-#1D2129">
                  {{ item.nickname || item.nickname }}
                </view>
                <view class="text-24 font-400 line-height-40 text-#86909C">
                  粉丝数：{{ formatNumber(item.follower_count || item.total_fans_cnt) }}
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
    <AuthDouPopup ref="authDouPopup" :parent-page="AUTHEXPIRED" :z-index="10080" @success="onSuccess" />
    <no-auth-dou-popup ref="noAuthDouPopupRef" />
  </view>
</template>

<script>
import dayjs from 'dayjs'
import AuthDouPopup from '@/components/common/auth-dou-popup'
import NoAuthDouPopup from '@/components/common/no-auth-dou-popup'
import { getUserAuthor, getDouyinTeamInfo, getNewDouyinList } from '@/services/module/dou'
import { mapGetters } from 'vuex'
import { AUTHEXPIRED } from '@/utils/const/parent-page'
import {
  platformEnum,
  AUTH_DIALG_LAST_SHOW_DATE_KEY_XHS,
  AUTH_DIALG_LAST_SHOW_DATE_KEY_KS,
  AUTH_DIALG_LAST_SHOW_DATE_KEY
} from '@/store/modules/platform'
import { authList as getXhsAuthor } from '@/services/module/xhs'
import { authList as getKsAuthor } from '@/services/module/kuaishou'
import { queueManagement } from '@/utils/queue-management'

const storageKeyMap = {
  [platformEnum.XIAOHONGSHU]: AUTH_DIALG_LAST_SHOW_DATE_KEY_XHS,
  [platformEnum.KUAISHOU]: AUTH_DIALG_LAST_SHOW_DATE_KEY_KS,
  [platformEnum.DOUYIN]: AUTH_DIALG_LAST_SHOW_DATE_KEY
}

export default {
  name: 'AuthExpiredPopup',
  components: { AuthDouPopup, NoAuthDouPopup },
  props: {
    // 自动弹出，收益页面需要用到弄一个特殊处理
    autoOpen: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      showPopup: false,
      expiredAuthorList: [],
      isTeam: false,
      AUTHEXPIRED
    }
  },
  computed: {
    ...mapGetters('user', ['token']),
    ...mapGetters('platform', ['currentPlatform']),
    platformAuthName() {
      const AUTH_NAME = {
        [platformEnum.DOUYIN]: '抖音',
        [platformEnum.KUAISHOU]: '快手',
        [platformEnum.XIAOHONGSHU]: '小红书'
      }
      return AUTH_NAME[this.currentPlatform] || '抖音'
    }
  },
  watch: {
    token: {
      async handler(newVal) {
        if (newVal) {
          let isTeam = false
          if (this.currentPlatform === platformEnum.DOUYIN) {
            isTeam = await this.handleDouyinList()
          } else {
            await this.getDouList()
          }
          if (this.expiredAuthorList.length > 0) {
            this.onOpen(this.expiredAuthorList, isTeam)
          }
        }
      },
      immediate: true
    }
  },
  methods: {
    async handleDouyinList() {
      // 判断是否为团队版收益
      const {
        data: {
          data: { flag: isTeam }
        }
      } = await getDouyinTeamInfo()
      if (isTeam) {
        await this.getTeamDouList()
      } else {
        await this.getDouList(true)
      }
      return isTeam
    },
    // 格式化数值
    formatNumber(num) {
      if (num < 10000) {
        return num.toString()
      } else {
        return (num / 10000).toFixed(2) + 'w'
      }
    },
    onReAuth() {
      // 关闭当前弹窗
      this.showPopup = false
      uni.showTabBar()
      // 从队列中移除当前弹窗
      queueManagement.shiftQueue('auth-expired-popup')
      // 触发认证弹窗关闭事件
      uni.$emit('authPopupClosed')
      // 打开认证抖音弹窗（用户主动点击重新授权）
      this.$refs.authDouPopup.onOpen(true)
    },
    onOpen(list, isTeam, isForceOpen = false) {
      if (isForceOpen) {
        this.showPopup = true
        return
      }
      this.isTeam = isTeam
      this.expiredAuthorList = list
      const storageKey = storageKeyMap[this.currentPlatform]
      const lastShowDate = uni.getStorageSync(storageKey)
      const currentDate = dayjs()
      const overDay = isTeam ? 0 : 6
      // 超过7天才显示弹窗
      if (!lastShowDate || currentDate.diff(lastShowDate, 'day') > overDay) {
        // 收益页面特殊引用
        if (!this.autoOpen) {
          return this.earningPageInit()
        }
        // 使用队列管理，确保认证弹窗优先显示
        queueManagement.pushQueue(['auth-expired-popup', this.realOpen, true])
      }
    },
    realOpen() {
      this.showPopup = true
      // uni.hideTabBar()
    },
    earningPageInit() {
      this.$emit('showQuene', this.expiredAuthorList.length)
    },
    eariningOpen() {
      this.showPopup = true
      // uni.hideTabBar()
    },
    onClose() {
      this.showPopup = false
      uni.showTabBar()
      // 存当前关闭弹窗时的日期
      this.setCuurentClosePopupTime()
      // 从队列中移除当前弹窗
      queueManagement.shiftQueue('auth-expired-popup')
      // 触发认证弹窗关闭事件
      uni.$emit('authPopupClosed')
      this.$emit('close')
    },
    setCuurentClosePopupTime() {
      const currentDate = dayjs()
      const storageKey = storageKeyMap[this.currentPlatform]
      uni.setStorageSync(storageKey, currentDate)
    },
    async onSuccess() {
      try {
        if (this.isTeam) {
          await this.getTeamDouList()
        } else {
          await this.getDouList()
        }

        // 过期抖音号为空时关闭弹窗显示tabbar
        if (this.expiredAuthorList.length === 0) {
          this.onClose()
        }
      } catch (error) {
        console.log('🚀 ~ onSuccess ~ error:', error)
      }
    },
    async getDouList() {
      const fetchMap = {
        [platformEnum.DOUYIN]: getUserAuthor,
        [platformEnum.KUAISHOU]: getKsAuthor,
        [platformEnum.XIAOHONGSHU]: getXhsAuthor
      }
      const {
        data: { errCode, data, errMsg }
      } = await fetchMap[this.currentPlatform]()
      if (errCode !== 0) {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
        return
      }
      if (this.currentPlatform === platformEnum.DOUYIN) {
        const authList = Array.isArray(data) ? data : data.list
        if (authList.length > 0) {
          this.expiredAuthorList = authList.filter((item) => item.type === 3)
          const isAllExpired =
            this.expiredAuthorList.length > 0 && this.expiredAuthorList.length === authList.length
          this.$emit('change-auth-type', isAllExpired ? 2 : 3)
        } else {
          this.$emit('change-auth-type', 1)
          this.$refs.noAuthDouPopupRef.open()
        }
      } else {
        this.expiredAuthorList = data.list
          .map((item) => {
            return {
              ...item,
              ...item.info
            }
          })
          .filter((item) => item.type != 2)
      }
    },
    // 获取团队抖音号列表
    async getTeamDouList() {
      const {
        data: { data }
      } = await getNewDouyinList({ empower_type: 'expire', page: 1, size: 5000 })
      if (data.list.length > 0) {
        this.expiredAuthorList = data.list.map((item) => {
          return {
            ...item,
            follower_count: item.follow_count,
            nickname: item.author_name,
            avatar: item.author_avatar
          }
        })
        const isAllExpired =
          this.expiredAuthorList.length > 0 && this.expiredAuthorList.length === data.list.length
        this.$emit('change-auth-type', isAllExpired ? 2 : 3)
      } else {
        this.$emit('change-auth-type', 1)
        this.$refs.noAuthDouPopupRef.open()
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
