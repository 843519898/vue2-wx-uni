<template>
  <div class="earnings-box">
    <div class="bg"></div>
    <div class="flex justify-between items-center z-1 relative">
      <div class="tabs">
        <div v-for="(v, i) in dayList" :key="i" class="tab" :class="{ active: curTab === i }" @click="onTab(i)">
          {{ v.text }}{{ curTab === i ? '收益' : '' }}
        </div>
      </div>
      <div class="p-1" @click="changeShow">
        <img v-if="isShow" src="@cdn?39885c6ca514" class="w-32 h-32" alt="" />
        <img v-else src="@cdn?a04ac26dd6e7" class="w-32 h-32" alt="" />
      </div>
    </div>
    <div v-if="sevenDayEarningsAnalysis" class="mt-24 relative z-1" @click="toEarnings">
      <div v-if="isShow">
        <img src="@cdn?52c4682ab01e" class="w-137 h-54 absolute right-0 top-64" alt="" />
      </div>
      <div v-if="isShow" class="flex z-1 relative">
        <div class="flex-1">
          <div class="flex items-center">
            <span class="text-#86909C text-28">GMV</span>
            <img src="@cdn?06483a80e5e0" class="w-28 h-28" alt="" />
          </div>
          <div class="text-36 text-#1D2129 font-500">
            {{ formatNumber(sevenDayEarningsAnalysis.sale_amount / 100) }}
          </div>
          <div class="flex items-center text-22 mt-16">
            <span class="text-#86909C mr-4">{{ currentRadioText }}</span>
            <span :class="ratioClass">{{ sevenDayEarningsAnalysis.last_period_total_pay_amount / 100 }}</span>
          </div>
          <div class="flex items-center text-22 mt-4">
            <span class="font-weight-400 ml-2 text-#86909C mr-4">环比</span>
            <span :class="ratioClass">
              {{
                sevenDayEarningsAnalysis.total_pay_amount_ratio < 0
                  ? sevenDayEarningsAnalysis.total_pay_amount_ratio + '%'
                  : '+' + sevenDayEarningsAnalysis.total_pay_amount_ratio + '%'
              }}
            </span>
          </div>
        </div>
        <div class="flex-1 flex flex-col justify-content-space-between">
          <div>
            <div class="flex items-center">
              <span class="text-#86909C text-28">总订单数</span>
              <img src="@cdn?06483a80e5e0" class="w-28 h-28" alt="" />
            </div>
            <div>
              <span class="text-#1D2129 text-28">{{ formatNumber(sevenDayEarningsAnalysis.order_amount) }}</span>
              <span class="text-#86909C ml-12 mr-4 text-22">{{ currentRadioText }}</span>
              <span :class="ratioClass2">{{ formatNumber(sevenDayEarningsAnalysis.previous_order_amount) }}</span>
            </div>
          </div>
          <div>
            <div class="flex items-center">
              <span class="text-#86909C text-28">预估佣金</span>
              <img src="@cdn?06483a80e5e0" class="w-28 h-28" alt="" />
            </div>
            <div class="flex items-end">
              <span class="text-#1D2129 text-28">{{
                formatNumber(sevenDayEarningsAnalysis.estimated_commission / 100)
              }}</span>
              <span class="text-#86909C ml-12 mr-4 text-22">{{ currentRadioText }}</span>
              <span :class="ratioClass3">{{
                formatNumber(sevenDayEarningsAnalysis.previous_estimated_commission / 100)
              }}</span>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="flex justify-between items-center z-1 relative">
        <div class="flex gap-8 justify-between items-center z-1 relative">
          <span class="text-#86909C text-24">GMV</span>
          <span class="text-#1D2129 text-28 font-500">***</span>
          <img src="@cdn?06483a80e5e0" class="w-24 h-24" alt="" />
        </div>
        <div class="flex gap-8 justify-between items-center z-1 relative">
          <span class="text-#86909C text-24">总订单数</span>
          <span class="text-#1D2129 text-28 font-500">***</span>
          <img src="@cdn?06483a80e5e0" class="w-24 h-24" alt="" />
        </div>
        <div class="flex gap-8 justify-between items-center z-1 relative">
          <span class="text-#86909C text-24">预估佣金</span>
          <span class="text-#1D2129 text-28 font-500">***</span>
          <img src="@cdn?06483a80e5e0" class="w-24 h-24" alt="" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { trackEvent } from '@/common/event'
import { lastNDay, todayday, yesterday } from '@/utils/date'
import { getOrderTeamOverview } from '@/services/module/team-view'
import { formatBigNum, formatNumber, showToast } from '@/utils/tools'
import { gls, sls } from '@/utils/storage'
import { mapGetters } from 'vuex'
import { cmmRoutes } from '@/routes'

export default {
  name: 'EarningsBox',
  data() {
    return {
      isShow: gls('home_show_earnings') == '1',
      curTab: 0,
      dayList: [
        {
          text: '今日',
          radioText: '昨日此时',
          date: todayday()
        },
        {
          text: '昨日',
          radioText: '前一天',
          date: yesterday()
        },
        {
          text: '7日',
          radioText: '前七日',
          date: lastNDay(7, true, false)
        }
      ],
      sevenDayEarningsAnalysis: null
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    ratioClass() {
      return this.sevenDayEarningsAnalysis?.total_pay_amount_ratio < 0
        ? 'c15B9B0 text-22 font-weight-400'
        : 'text-primary text-22 font-weight-400'
    },
    ratioClass2() {
      return this.sevenDayEarningsAnalysis?.order_cnt_ratio < 0
        ? 'c15B9B0 text-22 font-weight-400'
        : 'text-primary text-22 font-weight-400'
    },
    ratioClass3() {
      return this.sevenDayEarningsAnalysis?.previous_estimated_commission >
        this.sevenDayEarningsAnalysis?.estimated_commission
        ? 'c15B9B0 text-22 font-weight-400'
        : 'text-primary text-22 font-weight-400'
    },
    currentRadioText() {
      return this.dayList[this.curTab].radioText
    }
  },
  watch: {
    token() {
      if (this.token) {
        this.teamDayData()
      }
    }
  },
  mounted() {
    if (this.token) {
      this.teamDayData()
    } else {
      this.isShow = false
    }
  },
  methods: {
    formatBigNum,
    formatNumber(v) {
      return isNaN(v) ? '-' : formatNumber(v)
    },
    toEarnings() {
      if (!this.token) {
        this.gotoLogin()
        return
      }
      trackEvent('Home', 'Click', 'IncomeAnalysis')
      uni.switchTab({ url: '/pages/order/index?card=AccountList' })
    },
    gotoLogin() {
      // #ifdef H5
      let pages = getCurrentPages() // 获取当前页面栈
      let currentPage = pages[pages.length - 1] // 获取当前页面
      this.fromPage = currentPage.route
      cmmRoutes.nav2_login_register(this.fromPage)
      // #endif
      // #ifndef H5
      uni.navigateTo({
        url: '/pagesA/common/login/index'
      })
      // #endif
    },
    onTab(i) {
      if (!this.token) {
        this.toEarnings()
        return
      }
      this.curTab = i
      this.teamDayData()
    },
    changeShow() {
      if (this.token) {
        this.isShow = !this.isShow
        sls('home_show_earnings', this.isShow ? '1' : '')
        trackEvent('Home', 'Click', 'IncomeAnalysisHide')
      } else {
        this.toEarnings()
      }
    },
    async teamDayData() {
      this.isTeam = true
      const [start_date, end_date] = this.dayList[this.curTab].date
      const formData = {
        page: 1,
        page_size: 20,
        start_date,
        end_date
      }
      try {
        const response = await getOrderTeamOverview(formData)
        // 添加空值检查，防止 response 或 response.data 为 undefined
        if (!response || !response.data) {
          console.warn('接口返回数据为空')
          return
        }
        const { data, code } = response.data
        if (code === 0 && data) {
          let sale_amount = data?.all?.total_pay_amount
          let commission_amount = data?.all?.estimated_total_commission
          let order_amount = data?.all?.order_cnt
          let previous_order_amount = data?.previous?.order_cnt
          let valid_sale_amount = data?.all?.efc_total_pay_amount
          let total_pay_amount_ratio = data?.chain?.total_pay_amount_ratio ?? '-'
          let trend = data?.trend
          let last_period_total_pay_amount = data?.chain?.last_period_total_pay_amount
          let hot_order_times = data?.hot_order_times
          let estimated_commission = data?.all?.estimated_total_commission
          let previous_estimated_commission = data?.previous?.estimated_total_commission
          let order_cnt_ratio = data?.chain?.order_cnt_ratio
          let efc_commission_ratio = data?.chain?.efc_commission_ratio
          let info = {
            sale_amount,
            commission_amount,
            order_amount,
            valid_sale_amount,
            total_pay_amount_ratio,
            trend,
            last_period_total_pay_amount,
            hot_order_times,
            estimated_commission,
            previous_order_amount,
            previous_estimated_commission,
            order_cnt_ratio,
            efc_commission_ratio
          }
          this.sevenDayEarningsAnalysis = info
        }
      } catch (error) {
        console.error('获取团队数据失败:', error)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.earnings-box {
  position: relative;
  padding: 20rpx 24rpx;
  margin: 20rpx 24rpx;
  overflow: hidden;
  background: #fff;
  border-radius: 24rpx;

  .bg {
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    height: 156rpx;
    background: linear-gradient(200deg, #ffeee5 2.97%, rgb(255 248 248 / 0%) 45.44%);
  }

  .tabs {
    display: flex;
    padding: 4rpx;
    background: #f7f8fa;
    border-radius: 12rpx;

    .tab {
      padding: 2rpx 16rpx;
      font-size: 24rpx;
      color: #1d2129;
      cursor: pointer;
      border-radius: 8rpx;

      &.active {
        color: #ff5628;
        background: #fff;
      }
    }
  }
}
</style>
