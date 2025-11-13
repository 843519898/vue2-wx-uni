<template>
  <div class="bg-#fff w-full rounded-24 relative p-30 box-border mt-24">
    <div class="flex justify-between">
      <span class="c-#111 text-32 font-600">积分换好物</span>
      <div class="flex-center gap-8" @click="goMall">
        <span class="text-24 c-#86909C">积分商城</span>
        <img src="@cdn?e289379dd0fa" class="w-28 h-28" alt="" />
      </div>
    </div>
    <div class="mt-32 grid grid-cols-2 gap-20">
      <div
        class="p-20 flex justify-between items-center rounded-20"
        style="background: linear-gradient(104deg, #fff3ef 1.47%, #fff9e8 98.32%)"
        @click="goCash"
      >
        <div class="h-72 flex">
          <img class="w-72 h-72" src="@cdn?4a112f80248f" alt="" />
          <div class="ml-8 h-full flex flex-col justify-between">
            <div class="c-#333 text-24">现金等价商品</div>
            <div class="c-#999 text-22">自定义金额兑换</div>
          </div>
        </div>
        <img class="w-20 h-20" src="@cdn?814505ffab17" alt="" />
      </div>

      <div
        class="p-20 flex justify-between items-center rounded-20"
        style="background: linear-gradient(104deg, #fff3ef 1.47%, #fff9e8 98.32%)"
        @click="goSku"
      >
        <div class="h-72 flex">
          <img class="w-72 h-72" src="@cdn?2f63e32e797e" alt="" />
          <div class="ml-8 h-full flex flex-col justify-between">
            <div class="c-#333 text-24">免费会员权益</div>
            <div class="c-#999 text-22">限时积分可换</div>
          </div>
        </div>
        <img class="w-20 h-20" src="@cdn?814505ffab17" alt="" />
      </div>
    </div>
  </div>
</template>
<script>
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  data() {
    return {}
  },
  methods: {
    goSku() {
      reportWxEvent('centerscore_click_scoregoods')
      trackEvent('CenterScore', 'Click', 'ScoreGoods', JSON.stringify({ name: '免费会员权益' }))
      uni.navigateTo({ url: '/pages_points/points-mall?tab=会员商品' })
    },
    goCash() {
      reportWxEvent('centerscore_click_scoregoods')
      trackEvent('CenterScore', 'Click', 'ScoreGoods', JSON.stringify({ name: '现金等价商品' }))
      uni.navigateTo({ url: '/pages_points/points-mall?tab=现金商品' })
    },
    goMall() {
      // reportWxEvent('centerscore_click_scoreshop')
      // trackEvent('CenterScore', 'Click', 'ScoreShop')
      uni.navigateTo({ url: '/pages_points/points-mall' })
    }
  }
}
</script>

<style scoped lang="scss"></style>
