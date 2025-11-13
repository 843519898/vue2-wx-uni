<template>
  <div class="px-32 pt-20 pb-20 rounded-24 bg-#fff box-border signup-gift-content">
    <!-- 报名就送标题 -->
    <div class="flex justify-center mb-20">
      <image :src="require('@cdn?c290d0141583')" mode="widthFix" class="w-full h-56" />
    </div>

    <!-- 奖励网格 -->
    <div class="grid grid-cols-2 gap-18 mb-4">
      <!-- 10积分 -->
      <div class="flex flex-col items-center p-24 rounded-16 gift-item-bg">
        <image :src="require('@cdn?82d469382a56')" mode="aspectFit" class="w-68 h-68 mb-8" />
        <div class="text-24 font-bold text-#333 mb-8">10积分</div>
        <div class="text-20 text-#999 text-center">积分商城可兑换好物</div>
      </div>

      <!-- 1v1陪跑 -->
      <div class="flex flex-col items-center p-24 rounded-16 gift-item-bg">
        <image :src="require('@cdn?1a80f794cc87')" mode="aspectFit" class="w-68 h-68 mb-8" />
        <div class="text-26 font-bold text-#333 mb-8">1v1陪跑</div>
        <div class="text-20 text-#999 text-center">高级顾问全程陪跑</div>
      </div>

      <!-- 新人课程 -->
      <div class="flex flex-col items-center p-24 rounded-16 gift-item-bg">
        <image :src="require('@cdn?30d5d420656e')" mode="aspectFit" class="w-68 h-68 mb-8" />
        <div class="text-24 font-bold text-#333 mb-8">新人课程</div>
        <div class="text-20 text-#999 text-center">新人课程免费学</div>
      </div>

      <!-- 爆品推送 -->
      <div class="flex flex-col items-center p-24 rounded-16 gift-item-bg">
        <image :src="require('@cdn?058ac619aca7')" mode="aspectFit" class="w-80 h-80 mb-8" />
        <div class="text-24 font-bold text-#333 mb-8">爆品推送</div>
        <div class="text-20 text-#86909C text-center">高配原创素材免费用</div>
      </div>
    </div>

    <!-- 领取奖励按钮 -->
    <div
      class="flex justify-center rounded-96 w-494 m-auto mt-20 mb-20"
      style="box-shadow: 0 4.62px 12px 0 rgb(234 94 34 / 22%)"
    >
      <image :src="require('@cdn?2ddbd5bf3e4a')" class="w-494 h-100" @click="handleClaimReward" />
    </div>
  </div>
</template>

<script>
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  name: 'SignupGift',
  methods: {
    handleClaimReward() {
      trackEvent('IncomeActivityPage', 'Click', 'ReceiveReward')
      reportWxEvent('IncomeActivityPage')
      this.$emit('claim-reward')
    }
  }
}
</script>

<style lang="scss" scoped>
.signup-gift-content {
  background: #fff;
}

.gift-item-bg {
  background: #fff7f5;
}
</style>
