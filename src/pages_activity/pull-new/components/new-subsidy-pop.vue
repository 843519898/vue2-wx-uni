<template>
  <u-popup :show="show" mode="center" bg-color="transparent" @close="close" @open="open">
    <div
      class="w-682 bg-gradient-to-b from-[#f42b5b] to-[#ff6d39] rounded-24 px-32 py-48 box-border flex items-center flex-col"
    >
      <img src="@cdn?7bc143dbb65c" class="w-352 h-48" />
      <div class="mt-40 w-full pt-32 pb-48 box-border bg-#fff rounded-24">
        <div class="pl-32 fs28 c333">您的好友邀请您和他一起带货！</div>
        <div class="pl-32 mt-6 c333 fs28">
          <span>新人带货</span>
          <span class="fs32 font-600 cff5628 ml-8">最高可补贴10万元</span>
        </div>
        <div class="w-full flex-center flex-col">
          <img src="@cdn?fce021a12a91" class="w-550 h-420" />
          <img src="@cdn?f59d0d3aaf93" class="w-488 h-48 mt-26" />
        </div>
      </div>
      <img src="@cdn?066086053d14" class="w-566 h-90 mt-48" @click="toLogin" />
    </div>
    <div class="mt-48 text-center">
      <img src="@cdn?a0a06f49ff73" class="w-80 h-80" @click="close" />
    </div>
  </u-popup>
</template>

<script>
import { trackEvent } from '@/common/event'
export default {
  name: 'NewSubsidyPop',
  data() {
    return {
      show: false
    }
  },
  methods: {
    open() {
      this.show = true
      trackEvent('WasInvitedReceive', 'View')
    },
    close() {
      this.show = false
    },
    toLogin() {
      trackEvent('WasInvitedReceive', 'Click', '领取补贴')
      uni.navigateTo({
        url: '/pagesA/common/login/index'
      })
    }
  }
}
</script>

<style></style>
