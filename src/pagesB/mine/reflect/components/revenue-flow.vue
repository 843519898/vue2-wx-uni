<template>
  <view class="pt-24">
    <view v-for="(item, index) in orderList" :key="index" class="box">
      <view class="flex justify-content-space-between align-items-center">
        <view class="flex flex-col">
          <text class="fs28 c1D2129 font-bold">{{ item.change_type_str }}</text>
          <view class="fs24 c86909C mt">{{ formatTime(item.created_at, 'YYYY-MM-DD HH:mm:ss') }}</view>
        </view>
        <view class="flex items-center">
          <text class="fs30 c1D2129">{{ formatAmount(item.amount).prefix }}</text>
          <view class="flex items-baseline">
            <text class="fs24 c1D2129 ml-4">¥</text>
            <text class="fs36 c1D2129 font-bold ml-4">{{ formatAmount(item.amount).amount }}</text>
          </view>
        </view>
      </view>
      <!-- 备注信息 -->
      <view v-if="item.remark" class="mt-16">
        <text-expand :text="'备注：' + item.remark" :index="index"></text-expand>
      </view>
    </view>
    <no-data-com v-if="!loading && orderList.length === 0" title="暂无收益明细"></no-data-com>
  </view>
</template>

<script>
import { doukePersonalBalance, getWalletStatements } from '@/services/module/douke'
import { concat } from 'ramda'
import { lastNDay } from '@/utils/date'
import { formatTime } from '@/utils/tools'
import TextExpand from '../../../components/common/text-expand.vue'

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
      loading: false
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
        let listApi = doukePersonalBalance
        if (!this.walletType) {
          formData = {
            ...formData,
            start_time: lastNDay(90, true, false)[0],
            end_time: lastNDay(90, true, false)[1]
          }
          listApi = doukePersonalBalance
        } else {
          formData = {
            ...formData,
            start_date: lastNDay(90, true, false)[0],
            end_date: lastNDay(90, true, false)[1],
            wallet_type: this.walletType
          }
          listApi = getWalletStatements
        }
        const {
          data: { data }
        } = await listApi(formData)
        this.orderList = concat(this.orderList, data?.list || [])
        this.pageInfo = data?.page_info
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
        this.$emit('ok', this.pageInfo)
      }
    },
    formatAmount(amount) {
      if (!amount) return { prefix: '', amount: '0.00', isNegative: false }
      const str = String(amount)

      // 如果以 + 开头，去掉 + 号
      if (str.charAt(0) === '+') {
        return { prefix: '', amount: str.substring(1), isNegative: false }
      }

      // 如果以 - 开头，保留 - 号
      if (str.charAt(0) === '-') {
        return { prefix: '-', amount: str.substring(1), isNegative: true }
      }

      // 其他情况
      return { prefix: '', amount: str, isNegative: false }
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  padding: 24rpx;
  margin: 0 24rpx 24rpx;
  background: #fff;
  border-radius: 24rpx;
}
</style>
