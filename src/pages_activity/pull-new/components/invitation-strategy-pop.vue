<template>
  <u-popup :show="show" mode="center" bg-color="transparent" @close="close" @open="open">
    <div
      class="w-682 h-1136 bg-gradient-to-b from-[#f42b5b] to-[#ff6d39] rounded-24 px-32 py-48 box-border flex items-center flex-col"
    >
      <img src="@cdn?5decb188ab0f" class="w-188 h-48" />
      <div class="mt-48 w-full px-36 pt-48 pb-40 box-border bg-#fff rounded-24">
        <div v-for="(item, index) in wordList" :key="index" class="w-full flex c333 fs28 leading-44">
          <span class="w-28">{{ index + 1 }}.</span>
          <span class="flex-1">{{ item }}</span>
        </div>
        <div class="flex items-center flex-col">
          <img :src="qrcodeSrc" class="w-230 h-230" />
          <div class="mt-16 c999 fs24">扫一扫添加客服</div>
        </div>
      </div>
    </div>
    <div class="mt-48 text-center">
      <img src="@cdn?a0a06f49ff73" class="w-80 h-80" @click="close" />
    </div>
  </u-popup>
</template>

<script>
import { trackEvent } from '@/common/event'
export default {
  data() {
    return {
      show: false,
      qrcodeSrc: require('@cdn?bdfd95c5bfde'),
      wordList: [
        '转发活动海报和话术到各种达人群，群里的人绑定你的链接在蝉选出单，奖励自动计入你的账户！',
        '抖音找大达人发活动海报，告诉他蝉选有好机制的大牌品，多拿1%佣金',
        '自己做带货指导群，教群里的学员如何出单',
        '朋友圈晒活动收入，引导参与拉新活动每天多拿几百块，坚持发朋友圈',
        '蝉选有2-5元福利品，跟达人说有福利品，让他用蝉选带货返钱',
        '被邀请的人还可以邀请别人，他能拿双份返钱'
      ]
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

<style></style>
