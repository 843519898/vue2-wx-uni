<template>
  <div>
    <div class="score-intro text-24 text-#4E5969 p-24 lh-40">
      <div>带有「激励」标识的抖音号即为活动参与账号，出单后可在本蝉选账户获得积分激励。</div>
      <div>详细说明请点击查看<span class="text-#FF5628" @click="showPopup">《额外出单激励说明》</span> 。</div>
    </div>
    <u-popup
      :overlay-style="{ zIndex: 10071 }"
      :z-index="10076"
      :show="show"
      :round="16"
      mode="bottom"
      :safe-area-inset-bottom="true"
      @close="onClose"
    >
      <div class="pt-48 px-40 pb-32">
        <div class="text-#323233 text-32 font-500 text-align-center">额外出单激励说明</div>
        <div class="text-#4E5969 mt-24 text-24">
          您的蝉选账号正参与额外出单激励活动，活动期间每笔活动订单都会获得额外佣金激励，并以积分形式发放，所有出单激励积分已结算订单为准。
        </div>
        <div class="border-bottom-4 mt-24 mb-24"></div>
        <div class="text-#FF5628 font-600 text-28">
          常见问题：<br />
          加橱窗或出单后，佣金比例与蝉选显示不一致
        </div>
        <div class="text-#1D2129 text-24 mt-24 mb-24">
          出单的激励部分是积分形式额外发放，因此加橱窗或出单后显示的佣金比例可能与蝉选不同。
        </div>
        <div class="bg-#Ffffff">
          <img src="@cdn?2584d5edd2eb" class="w-full" mode="widthFix" alt="" />
        </div>
        <div class="text-#1D2129 text-24 mt-24">你可以在「个人中心」-「积分明细」中查看积分结算情况。</div>
        <div class="border-bottom-4 mt-24 mb-24"></div>
        <div class="flex justify-content-space-between items-center h-120">
          <div class="text-#86909C text-24">还有疑问？联系专属客服解答</div>
          <img src="@cdn?6956ab43d0e2" class="w-196 h-72" alt="" @click="onOpenCode" />
        </div>
      </div>
      <view class="image-close" @click="onClose"></view>
    </u-popup>
  </div>
</template>
<script>
import Vue from 'vue'
import { openServiceWeb } from '@/utils/js-bridge'
import { getAppInlineH5Url } from '@/utils/tools'

export default {
  name: 'ScoreIntro',
  data() {
    return {
      show: false
    }
  },
  methods: {
    onClose() {
      this.show = false
    },
    showPopup() {
      this.show = true
    },
    onOpenCode() {
      if (Vue.prototype.isInApp) {
        openServiceWeb('douyin_index')
      } else {
        // #ifdef MP-WEIXIN
        uni.navigateTo({
          url: '/pagesB/feedback/index?from=douyin_index'
        })
        // #endif
        // #ifdef H5
        window.location.href = `${getAppInlineH5Url()}/feedback/index?from=xhs_index&token=${this.token}`
        // #endif
      }
    }
  }
}
</script>
<style scoped lang="scss">
.score-intro {
  background: #f7f8fa;
  border: 1px solid #e5e6eb;
  border-radius: 16rpx;
}

.image-close {
  position: absolute;
  top: 44rpx;
  right: 30rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?3eb268b51a9d') no-repeat;
  background-size: cover;
}
</style>
