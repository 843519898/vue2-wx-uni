<template>
  <u-popup :safe-area-inset-bottom="false" :show="show" mode="center" :round="14">
    <view class="px-52 py-40 bg-#fff rounded-28">
      <div class="c-#111111 text-44 font-600 flex-center">兑换信息</div>
      <div v-if="showNotice" class="c-#666 text-30 flex-center mt-20">{{ exchangeInfo.notice }}</div>
      <div class="my-52 rounded-12 bg-#F7F8FA py-40 px-50 c-#666 text-32">
        <div class="flex items-center">
          <div>兑换商品</div>
          <div class="ml-16 c-#333 font-500">{{ exchangeInfo.title }}</div>
        </div>
        <div class="mt-16 flex items-center">
          <div>消耗积分</div>
          <div class="ml-16 c-#FF5628 font-600">{{ exchangeInfo.deduct_score }}</div>
          <div class="ml-16 text-20 c-#999">当前积分：{{ formatNumber(points.score) }}</div>
        </div>
      </div>
      <div class="grid grid-cols-2 h-90 box-border gap-26">
        <div
          class="flex-center c-#666 text-28 font-600 bg-#fff rounded-45"
          style="border: 2rpx solid #e5e6eb"
          @click="onClose"
        >
          取消
        </div>
        <div class="flex-center c-#fff text-28 font-600 bg-#FF5628 rounded-45" @click="confirm">确认兑换</div>
      </div>
    </view>
  </u-popup>
</template>
<script>
import { mapGetters } from 'vuex'
import { exchangePrize } from '@/services/module/points'
import { showToast } from '@/utils/tools'
import { updateScore } from '@/pages_points/points'
import { formatNumber } from '../../utils/tools'

export default {
  data() {
    return {
      show: false,
      exchangeInfo: {}
    }
  },
  computed: {
    ...mapGetters('points', ['points']),
    ...mapGetters('user', ['token', 'info']),
    showNotice() {
      if (this.exchangeInfo.type === 1 && this.exchangeInfo.notice !== '') {
        return true
      }
      return false
    }
  },
  methods: {
    formatNumber,
    onOpen(item = {}) {
      this.exchangeInfo = item
      this.show = true
    },
    onClose() {
      this.show = false
    },
    async confirm() {
      const {
        data: { msg, code, data }
      } = await exchangePrize({ id: this.exchangeInfo.id })
      console.log(msg, code, '??')
      if (code !== 0) {
        showToast(msg)
      } else {
        showToast('兑换成功')
      }
      this.onClose()
      updateScore()
      this.$emit('refresh', data.uuid)
    }
  }
}
</script>

<style scoped lang="scss"></style>
