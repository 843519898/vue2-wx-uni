<template>
  <div class="relative page overflow-hidden h-screen w-screen bg-#F5F5F5">
    <points-header ref="pointsHeaderRef" :is-mall="true" />
    <div
      class="rounded-t-32 w-full box-border relative overflow-hidden scroll-box -mt-24"
      style="background: linear-gradient(180deg, #ffffff 0%, #f6f6f6 7.9%)"
    >
      <div class="flex justify-between px-48 py-32 relative text-#1D2129 text-28">
        <div
          v-for="item in tabList"
          :key="item.name"
          class="relative"
          :class="[tabActive === item.name ? 'font-600 active-item' : 'font-400']"
          @click="tabChange(item)"
        >
          {{ item.name }}
        </div>
      </div>
      <scroll-view scroll-y style="position: relative; height: calc(100vh - 528rpx)">
        <div v-if="prizeList.length > 0" class="p-32 grid grid-cols-2 gap-x-24 gap-y-24 relative">
          <div
            v-for="(item, index) in prizeList"
            :key="index"
            class="flex flex-col items-center w-full bg-white rounded-30"
          >
            <img
              class="mt-28 w-272 h-272 rounded-t-24 box-border border-4 border-solid border-#fff"
              :src="item.cover"
              alt=""
            />
            <div class="pt-14 px-32 pb-28 flex flex-col rounded-b-24 w-full box-border bg-#fff">
              <div class="ellipsis-2 lh-44 text-28 text-#1D2129 w-full box-border font-500">
                {{ item.title }}
              </div>
              <div class="c-#999 text-24 lh-40 mt-8">已兑{{ addNumber(item.claimed_count, index) }}</div>
              <div
                class="rounded-28 w-full flex items-center pl-24 h-64 mt-16"
                :class="[item.exchange_status === 1 ? 'bg-#FFEFEA' : 'bg-#F7F8FA']"
                @click="exchange(item)"
              >
                <img src="@cdn?0960dc51d2b0" class="w-28 h-28" alt="" />
                <span
                  class="ml-8 mr-8 flex-1 txt-32 font-800"
                  :class="[item.exchange_status === 1 ? 'text-#FF5628' : 'text-#C9CDD4']"
                  >{{ getNumberKShow(item.deduct_score, true, true) }}</span
                >
                <template v-if="item.exchange_status === 1">
                  <img src="@cdn?2434eadcb203" class="w-96 h-64" alt="" />
                </template>
                <template v-else>
                  <span class="ellipsis-1 text-#C9CDD4 text-24 font-400 mr-24">{{ item.exchange_button }}</span>
                </template>
              </div>
            </div>
          </div>
        </div>
        <div v-else>
          <no-data-com />
        </div>
        <div class="w-full" style="height: calc(50px + env(safe-area-inset-bottom))"></div>
      </scroll-view>
    </div>
    <points-exchange-error-popup ref="pointsExchangeErrorPopupRef"></points-exchange-error-popup>
    <points-exchange-confirm-popup ref="pointsExchangeConfirmPopupRef" @refresh="refresh" />
    <cash-exchange-confirm-popup ref="cashExchangeConfirmPopupRef" @refresh="refresh" />
  </div>
</template>
<script>
import PointsHeader from '@/pages_points/components/points-mall-header.vue'
import { prizeList } from '@/services/module/points'
import pointsExchangeConfirmPopup from '@/pages_points/components/points-exchange-confirm-popup.vue'
import pointsExchangeErrorPopup from '@/pages_points/components/points-exchange-error-popup.vue'
import cashExchangeConfirmPopup from '@/pages_points/components/cash-exchange-confirm-popup.vue'

import { showToast, getNumberKShow } from '@/utils/tools'
import noDataCom from '@/components/common/no-data-com.vue'
import { shareObj, updateScore } from '@/pages_points/points'
import { mapGetters } from 'vuex'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  components: {
    PointsHeader,
    pointsExchangeConfirmPopup,
    noDataCom,
    pointsExchangeErrorPopup,
    cashExchangeConfirmPopup
  },
  data() {
    return {
      prizeList: [],
      tabActive: '全部商品',
      tabList: [
        { name: '全部商品', prize_type: 0 },
        { name: '会员商品', prize_type: 1 },
        { name: '现金商品', prize_type: 5 },
        { name: '素材商品', prize_type: 3 },
        { name: '课程商品', prize_type: 4 }
      ]
    }
  },
  onShow() {
    updateScore()
    this.getList()
  },
  onShareAppMessage() {
    return {
      ...shareObj,
      path: `pages_points/points-mall`
    }
  },
  computed: {
    ...mapGetters('user', ['token']),
    prize_type() {
      const item = this.tabList.find((item) => {
        return item.name === this.tabActive
      })
      return item.prize_type
    }
  },
  onLoad(e) {
    this.tabActive = e?.tab ?? '全部商品'
  },
  methods: {
    getNumberKShow,
    tabChange(item) {
      reportWxEvent('scoreshop_click_tab')
      trackEvent('ScoreShop', 'Click', 'Tab', JSON.stringify({ name: item.name }))
      this.tabActive = item.name
      this.getList()
    },
    async getList() {
      const {
        data: { data }
      } = await prizeList({ prize_type: this.prize_type, size: 1000, page: 1 }, false)
      this.prizeList = data?.list ?? []
    },
    refresh(uuid) {
      this.getList()
      uni.navigateTo({
        url: `/pages_points/points-goods-exchange-detail?uuid=${uuid}`
      })
    },
    exchange(item) {
      if (!this.token) {
        uni.navigateTo({
          url: '/pagesA/common/login/index'
        })
        return
      }
      if (item.exchange_status === 1) {
        if (item.is_custom_amount) {
          this.$refs.cashExchangeConfirmPopupRef.onOpen(item)
        } else {
          this.$refs.pointsExchangeConfirmPopupRef.onOpen(item)
        }
      } else if (item.exchange_button === '积分不足') {
        this.$refs.pointsExchangeErrorPopupRef.onOpen(item)
      } else showToast('暂不满足兑换条件')
    },
    addNumber(num, index) {
      // 放大数量
      const l = [
        24, 22, 30, 23, 30, 40, 20, 20, 20, 30, 44, 49, 30, 20, 33, 44, 35, 26, 32, 41, 30, 29, 28, 36, 39, 32, 26,
        49, 50, 39, 33, 39, 29, 44, 43, 33, 22, 43, 22, 22, 34, 44, 44, 42, 43, 44, 44, 43
      ]
      return num + l[index]
    }
  }
}
</script>

<style lang="scss">
.active-item::after {
  position: absolute;
  bottom: -18rpx;
  left: 50%;
  width: 44rpx;
  height: 8rpx;
  background: #ff5628;
  border-radius: 8rpx;
  content: '';
  transform: translateX(-50%);
}

.exchange-ok {
  color: #fff;
  background: #ff5628;
}

.exchange-no {
  color: #c9cdd4;
  background: #f7f8fa;
}

.scroll-box {
}
</style>
