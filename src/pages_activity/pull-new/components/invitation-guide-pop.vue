<template>
  <u-popup
    :show="show"
    mode="center"
    :safe-area-inset-bottom="false"
    round="28"
    :closeable="false"
    bg-color="transparent"
    @close="close"
    @open="open"
  >
    <div class="pop-bg w-680 overflow-hidden rounded-28">
      <div class="pt-48 pl-32 pr-32 pb-48">
        <div class="flex flex-direction-column justify-content-center align-items-center">
          <img src="@cdn?3585ba68fa6a" class="w-176 h-45" alt="" />
          <div class="mt-40 p-26 block bg-f rounded-24">
            <div class="leading-loose text-[#333] text-28">
              <div class="flex">
                <div class="w-30 text-right shrink-0">1.</div>
                <div class="ml-4">
                  转发活动海报和话术到各种达人群，群里的人绑定你的链接在蝉选出单，奖励自动计入你的账户!
                </div>
              </div>
              <div class="flex">
                <div class="w-30 text-right shrink-0">2.</div>
                <div class="ml-4">抖音找大达人发活动海报，告诉他蝉选有好机制的大牌品，多拿1%佣金。</div>
              </div>
              <div class="flex">
                <div class="w-30 text-right shrink-0">3.</div>
                <div class="ml-4">自己做带货指导群，教群里的学员如何出单。</div>
              </div>
              <div class="flex">
                <div class="w-30 text-right shrink-0">4.</div>
                <div class="ml-4">朋友圈晒活动收入，引导参与拉新活动每天多拿几百块，坚持发朋友圈。</div>
              </div>
              <div class="flex">
                <div class="w-30 text-right shrink-0">5.</div>
                <div class="ml-4">蝉选有低价好货，跟达人说有福利品，让他用蝉选带货返钱</div>
              </div>
              <div class="flex">
                <div class="w-30 text-right shrink-0">6.</div>
                <div class="ml-4">
                  被邀请人还可以邀请别人，他能拿双份返钱。如A邀请B，B邀请C，B能拿双份奖励，但A只能一份奖励。
                </div>
              </div>
            </div>
            <div class="mt-8 flex justify-content-center">
              <u--image :src="qrcodeSrc" width="230rpx" height="230rpx" class="block" alt="" />
            </div>
            <div class="text-[#999] pb-8 text-24 mt-16 text-align-center">扫一扫添加客服</div>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-48 text-center">
      <img src="@cdn?a0a06f49ff73" class="w-80 h-80" @click="close" />
    </div>
  </u-popup>
</template>

<script>
import dayjs from 'dayjs'
export default {
  data() {
    return {
      show: false,
      content: '',
      qrcodeSrc: require('@cdn?bdfd95c5bfde')
    }
  },
  methods: {
    open() {
      this.show = true
    },
    close() {
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
.pop-bg {
  background: linear-gradient(180deg, #f42b5b 0%, #ff6d39 100%);
}
</style>
