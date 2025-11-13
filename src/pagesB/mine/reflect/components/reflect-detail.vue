<template>
  <view class="pt-24 px-24">
    <view v-for="(item, index) in orderList" :key="index" class="bg-white rounded-24 mb-24">
      <view class="p-24">
        <!-- 第一行：店铺名称 + 状态标签 -->
        <view class="flex justify-between items-center mb-12">
          <text class="fs-32 c-333 font-bold line-clamp-1 flex-1">{{ item.name || item.account }}</text>
          <view class="ml-16 flex-shrink-0">
            <u-tag
              :text="getStatusConfig(item.withdraw_status).label"
              :bg-color="getStatusConfig(item.withdraw_status).bg"
              :color="getStatusConfig(item.withdraw_status).color"
              :border-color="getStatusConfig(item.withdraw_status).bg"
              size="mini"
              class="rounded-8"
            />
          </view>
        </view>

        <!-- 第二行：手机号/账号 -->
        <view class="fs-24 c-999 mb-32">{{ maskAccount(item.account) }}</view>

        <!-- 金额信息区域 -->
        <view class="flex">
          <!-- 左侧：提现金额 -->
          <view>
            <view class="fs-24 c-4E5969 mb-10">提现金额</view>
            <view class="flex items-baseline">
              <text class="fs-24 c-1D2129">¥</text>
              <text class="fs-36 c-1D2129 font-bold ml-4">{{ item.original_amount }}</text>
            </view>
          </view>

          <!-- 右侧：到账金额 -->
          <view class="ml-96">
            <view class="fs-24 c-4E5969 mb-10 flex items-center">
              <text class="mr-4">到账金额{{ getAccountStatusText(item) }}</text>
              <u-icon name="info-circle-fill" size="12" color="#C9CDD4" @click="showQuestionPopup"></u-icon>
            </view>
            <view class="flex items-baseline">
              <text class="fs-24 c-1D2129">¥</text>
              <text class="fs-36 c-1D2129 font-bold ml-4">{{
                item.withdraw_status != 4 ? item.estimated_release_money : item.actual_release_money
              }}</text>
            </view>
          </view>
        </view>

        <view class="bg-#E5E6EB w-full h-1 my-24"></view>

        <!-- 底部时间信息 -->
        <view class="flex justify-between items-center fs-24 c-86909C">
          <text v-if="item.withdraw_time"
            >提现时间
            <text class="fs-24 c-4E5969 ml-8">{{ formatTime(item.withdraw_time, 'YYYY-MM-DD HH:mm') }}</text></text
          >
          <text v-if="item.arrival_time && item.arrival_time !== '-'"
            >到账时间 <text class="fs-24 c-4E5969 ml-8">{{ formatArrivalTime(item.arrival_time) }}</text></text
          >
        </view>
        <!-- 备注信息 -->
        <view v-if="item.remarks" class="mt-16">
          <text-expand :text="'备注：' + item.remarks" :index="index"></text-expand>
        </view>
      </view>
    </view>
    <no-data-com v-if="!loading && orderList.length === 0" title="暂无提现明细"></no-data-com>

    <!-- 到账金额说明弹窗 -->
    <u-popup :show="showPopup" round="24" mode="center" :safe-area-inset-bottom="false" :closeable="false">
      <view class="popup-content">
        <view class="popup-text"
          >实际到账金额可能因为"个税"累进计算而与预估到账金额存在出入，请以实际到账金额为准</view
        >
        <view class="popup-btn" @click="closePopup">我知道了</view>
      </view>
    </u-popup>
  </view>
</template>

<script>
import TextExpand from '../../../components/common/text-expand.vue'
import { doukePersonalWithdrawDetails, getWalletWithdrawalRecord } from '@/services/module/douke'
import { concat } from 'ramda'
import { lastNDay } from '@/utils/date'
import { formatTime } from '@/utils/tools'
import dayjs from 'dayjs'

export default {
  components: { TextExpand },
  props: {
    walletType: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      },
      orderList: [],
      loading: false,
      showPopup: false,
      statusOptions: [
        { label: '审核中', value: 1, bg: '#FFF7E8', color: '#FF7D00' },
        { label: '审核不通过', value: 2, bg: '#FFECE8', color: '#F53F3F' },
        { label: '待打款', value: 3, bg: '#FFF7E8', color: '#52B694' },
        { label: '打款成功', value: 4, bg: '#E8FFEA', color: '#00B42A' },
        { label: '打款失败', value: 5, bg: '#FFECE8', color: '#F53F3F' },
        { label: '打款中', value: 6, bg: '#F7F8FA', color: '#4E5969' }
      ]
    }
  },
  methods: {
    formatTime,
    async getApiOrder(pageInfo) {
      this.loading = true
      try {
        let formData = {
          page: pageInfo.page,
          size: pageInfo.size
        }
        let listApi = doukePersonalWithdrawDetails
        if (!this.walletType) {
          formData = {
            ...formData,
            start_time: lastNDay(90, true, false)[0],
            end_time: lastNDay(90, true, false)[1]
          }
          listApi = doukePersonalWithdrawDetails
        } else {
          formData = {
            ...formData,
            start_date: lastNDay(90, true, false)[0],
            end_date: lastNDay(90, true, false)[1],
            wallet_type: this.walletType
          }
          listApi = getWalletWithdrawalRecord
        }
        const {
          data: { data }
        } = await listApi(formData)
        this.orderList = concat(this.orderList, data?.list || [])
        this.pageInfo = data?.page_info
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        this.loading = false
        this.$emit('ok', this.pageInfo)
      }
    },
    formatArrivalTime(time) {
      if (!this.walletType) {
        return formatTime(time * 1000, 'YYYY-MM-DD HH:mm')
      } else {
        return dayjs(time).format('YYYY-MM-DD HH:mm')
      }
    },
    getAccountStatusText(item) {
      // 根据状态返回相应的文本
      // 1: 审核中（预估）, 其他状态显示空
      if (item.withdraw_status === 1 || item.withdraw_status === 2) {
        return '(预估)'
      }
      return ''
    },
    shouldShowQuestionIcon(item) {
      // 审核中状态
      return item.withdraw_status === 3
    },
    getStatusConfig(status) {
      // 根据状态值获取对应的配置
      const config = this.statusOptions.find((option) => option.value === status)
      return config || { label: '', bg: 'transparent', color: '#333333' }
    },
    maskAccount(account) {
      // 账号数据脱敏
      if (!account) return ''
      const str = String(account)
      const len = str.length

      // 手机号脱敏：保留前3位和后4位，中间用***替代
      if (len === 11) {
        return str.substring(0, 3) + '***' + str.substring(7)
      }

      // 其他账号：如果长度大于7，保留前3位和后4位
      if (len > 7) {
        return str.substring(0, 3) + '***' + str.substring(len - 4)
      }

      // 长度较短的账号：保留前后各1位
      if (len > 2) {
        return str.substring(0, 1) + '***' + str.substring(len - 1)
      }

      // 太短的直接返回
      return str
    },
    showQuestionPopup() {
      // 显示到账金额说明弹窗
      this.showPopup = true
    },
    closePopup() {
      // 关闭弹窗
      this.showPopup = false
    }
  }
}
</script>

<style lang="scss" scoped>
// 样式已使用 unocss 原子类实现

.popup-content {
  width: 580rpx;
  padding: 48rpx 40rpx 32rpx;
  background: #fff;
  border-radius: 24rpx;
  box-sizing: border-box;
}

.popup-text {
  margin-bottom: 32rpx;
  font-size: 28rpx;
  line-height: 44rpx;
  color: #1d2129;
  text-align: center;
}

.popup-btn {
  display: flex;
  width: 100%;
  height: 80rpx;
  font-size: 28rpx;
  font-weight: 500;
  color: #fff;
  cursor: pointer;
  background: #ff5628;
  border-radius: 40rpx;
  align-items: center;
  justify-content: center;
}
</style>
