<template>
  <u-popup
    :show="show"
    mode="center"
    :safe-area-inset-bottom="false"
    round="40"
    :closeable="true"
    @close="close"
    @open="open"
  >
    <div class="bg-f rounded-24 overflow-hidden pt-28 pl-40 pr-40 pb-40">
      <div class="text-28 text-center c333 font-500">查看收益</div>
      <div class="mt-24">
        <u--image :src="qrcodeSrc" width="360rpx" height="360rpx" class="block" alt="" />
      </div>
      <div class="mt-24 text-24 text-center c666 font-500">扫码添加客服</div>
    </div>
  </u-popup>
</template>

<script>
import { laxinQrcode } from '@/services/module/activity.js'
import { generatePoster } from '@/services/module/instool/invite'
import dayjs from 'dayjs'
export default {
  data() {
    return {
      show: false,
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

<style></style>
