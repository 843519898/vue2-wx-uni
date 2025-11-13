<template>
  <div class="relative">
    <u-popup :show="show" mode="center" :round="28" :safe-area-inset-bottom="false" @close="onClose">
      <div
        v-if="loading"
        class="flex align-items-center justify-content-center"
        style="width: 80vw; height: 200rpx"
      >
        <u-loading-icon text="加载中" text-size="18"></u-loading-icon>
      </div>
      <div v-else class="bg-f br28 p32" style="width: 80vw">
        <div class="c333 fs44 font-weight-600 text-align-center">提示</div>
        <div class="c666 fs32 mt32" style="white-space: pre-wrap">
          {{ moneyTime.notice }}
        </div>
        <div
          style="height: 90rpx; background: #ff5628; box-shadow: 0 5px 20px rgb(96 82 255 / 10%)"
          class="flex align-items-center justify-content-center br16 cfff font-weight-600 fs28 mt48"
          @click="onClose"
        >
          我知道了
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
import { getEstimatedTime } from '@/services/module/douke'

export default {
  name: 'MoneyDescPopup',
  data() {
    return {
      show: false,
      loading: false,
      moneyTime: {}
    }
  },
  methods: {
    onOpen() {
      this.getMoneyDesc()
      this.show = true
    },
    onClose() {
      this.show = false
    },
    async getMoneyDesc() {
      try {
        this.loading = true
        const {
          data: { data }
        } = await getEstimatedTime()
        this.moneyTime = data
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style lang="scss" scoped></style>
