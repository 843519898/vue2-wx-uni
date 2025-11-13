<template>
  <u-popup :show="show" mode="center" bg-color="transparent" @close="close" @open="open">
    <div
      class="w-682 bg-gradient-to-b from-[#f42b5b] to-[#ff6d39] rounded-24 px-32 py-48 box-border flex items-center flex-col"
    >
      <img src="@cdn?7bc143dbb65c" class="w-352 h-48" />
      <div class="mt-40 w-full pt-32 pb-48 box-border bg-#fff rounded-24">
        <div class="pl-32 fs28 c333">只差最后一步了！现在点击下方按钮去带货</div>
        <div class="pl-32 mt-8 c333 fs28">
          <span class="font-600 cff5628">出单即结算GMV*1%</span>
          <span>现金补贴，最高10万元</span>
        </div>
        <div class="w-full flex-center flex-col mt-20">
          <div class="w-566 flex items-center justify-between relative">
            <img src="@cdn?6993dafaf81c" class="w-150 h-150 absolute -right-84 -top-36 z-3" />
            <img src="@cdn?823dbd75a4c9" class="w-274 h-326 z-10" />
            <img src="@cdn?3d73b220797a" class="w-274 h-326 ml-18 z-10" />
          </div>
          <img src="@cdn?3f480b6b5015" class="w-488 h-48 mt-92" />
        </div>
      </div>
      <img src="@cdn?a6abf486932a" class="w-566 h-90 mt-48" @click="goSelectGoods" />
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
      trackEvent('InvitedBringGoods', 'View')
    },
    close() {
      this.show = false
    },
    goSelectGoods() {
      trackEvent('InvitedBringGoods', 'Click', '去带货')
      this.close()
      uni.navigateTo({
        url: '/pagesC/selectGoods/index'
      })
    }
  }
}
</script>

<style></style>
