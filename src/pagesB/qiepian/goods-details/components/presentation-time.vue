<template>
  <div>
    <div class="details-card flex justify-content-space-between">
      <div class="flex">
        <div class="fs28 c999">讲解时间</div>
        <div class="fs28 c333 ml20">{{ firstTime }}</div>
      </div>
      <div v-if="list.length > 1" class="flex c999" @click="show = true">
        <div class="c999 mr12">更多讲解</div>
        <u-icon name="arrow-right" color="#0000007a" size="28rpx"></u-icon>
      </div>
    </div>
    <u-popup
      :show="show"
      :safe-area-inset-bottom="false"
      :round="12"
      mode="center"
      closeable
      close-on-click-overlay
      @close="onClose"
    >
      <div class="bg-f br28 pt24 pl32 pr32 pb60 relative" style="width: 480rpx">
        <div class="c333 fs32 font-weight-500 text-align-center">讲解时间</div>
        <div class="mt36 time-box">
          <div v-for="(item, index) in list" :key="index" class="time-item text-align-center">{{ item }}</div>
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
import { explanationTime } from '@/services/module/instool/goods.js'

export default {
  props: {
    product_id: {
      default: '',
      type: String
    },
    kol_id: {}
  },
  data() {
    return {
      list: [],
      show: false
    }
  },
  computed: {
    firstTime() {
      return this.list.length > 0 ? this.list[0] : ''
    }
  },
  mounted() {
    this.getTimeList()
  },
  methods: {
    async getTimeList() {
      const {
        data: { errCode, data, errMsg }
      } = await explanationTime({ product_id: this.product_id, kol_id: this.kol_id })
      if (!errCode) {
        this.list = data
      }
    },
    onClose() {
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
.time-box {
  max-height: 30vh;
  overflow-y: scroll;
}

.time-item {
  height: 70rpx;
  font-size: 28rpx;
  line-height: 70rpx;
  border-radius: 16rpx;

  &:nth-child(2n) {
    background: #f9f9f9;
  }
}
</style>
