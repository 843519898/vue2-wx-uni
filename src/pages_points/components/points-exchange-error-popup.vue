<template>
  <u-popup :safe-area-inset-bottom="false" :show="show" mode="center" :round="14">
    <view class="px-52 py-40 bg-#fff rounded-28">
      <div class="c-#111111 text-44 font-600 flex-center">兑换失败</div>
      <div class="my-52 rounded-12 bg-#F7F8FA py-40 px-50 c-#666 text-32 text-center">
        <div class="text-primary font-500">你的积分余额不足！</div>
        <div class="mt-8 text-#000">前往积分中心，获取更多积分</div>
      </div>
      <div class="grid grid-cols-2 h-90 box-border gap-26">
        <div
          class="flex-center c-#666 text-28 font-600 bg-#fff rounded-45"
          style="border: 2rpx solid #e5e6eb"
          @click="onClose"
        >
          取消
        </div>
        <div class="flex-center c-#fff text-28 font-600 bg-#FF5628 rounded-45" @click="confirm">
          我要赚积分
          <u-icon name="arrow-right" color="#FFF"></u-icon>
        </div>
      </div>
    </view>
  </u-popup>
</template>
<script>
import { mapGetters } from 'vuex'
import { formatNumber } from '../../utils/tools'
import { trackEvent, reportWxEvent } from '@/common/event'

export default {
  data() {
    return {
      show: false,
      exchangeInfo: {}
    }
  },
  computed: {
    ...mapGetters('points', ['points']),
    ...mapGetters('user', ['token', 'info'])
  },
  methods: {
    formatNumber,
    onOpen(item = {}) {
      this.exchangeInfo = item
      this.show = true
      trackEvent('ScoreRedeemFailPopUp', 'View')
      reportWxEvent('scoreredeemfailpopup_view')
    },
    onClose() {
      this.show = false
      trackEvent('ScoreRedeemFailPopUp', 'Click', 'Cancel')
      reportWxEvent('scoreredeemfailpopup_click_cancel')
    },
    async confirm() {
      trackEvent('ScoreRedeemFailPopUp', 'Click', 'ScoreGet')
      reportWxEvent('scoreredeemfailpopup_click_scoreget')
      uni.navigateTo({ url: '/pages_points/points-center' })
    }
  }
}
</script>

<style scoped lang="scss"></style>
