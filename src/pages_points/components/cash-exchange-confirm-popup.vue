<template>
  <u-popup :safe-area-inset-bottom="false" :show="show" mode="center" :round="14">
    <view class="px-52 py-40 bg-#fff rounded-28">
      <div class="c-#111111 text-44 font-600 flex-center">积分兑换现金</div>
      <!--      <div class="my-52 rounded-12 bg-#F7F8FA py-40 px-50 c-#666 text-32">-->
      <!--        <div class="flex items-center">-->
      <!--          <div>兑换商品</div>-->
      <!--          <div class="ml-16 c-#333 font-500">{{ exchangeInfo.title }}</div>-->
      <!--        </div>-->
      <!--        <div class="mt-16 flex items-center">-->
      <!--          <div>消耗积分</div>-->
      <!--          <div class="ml-16 c-#FF5628 font-600">{{ exchangeInfo.deduct_score }}</div>-->
      <!--          <div class="ml-16 text-20 c-#999">当前积分：{{ formatNumber(points.score) }}</div>-->
      <!--        </div>-->
      <!--      </div>-->
      <div class="text-#1D2129 text-28 mt-48 mr-120">请输入兑换金额（1-10000元）:</div>
      <div class="mt-16">
        <div class="px-24 py-14" style="border: 1px solid #e5e6eb; border-radius: 16rpx">
          <u-input
            v-model="input"
            type="number"
            class="flex-1"
            placeholder="请输入兑换金额"
            border="none"
            @input="handleRawInput"
          >
            <template slot="suffix">
              <span class="text-#86909C text-28 font-500">元</span>
            </template>
          </u-input>
        </div>
      </div>
      <div v-if="errorText" class="mt-16 text-24 font-400 text-#F53F3F">
        {{ errorText }}
      </div>
      <div v-else class="mt-16 text-#86909C text-24 font-400">
        预计消耗积分：<span class="text-primary">{{ peedingPoints ? formatNumber(peedingPoints) : '-' }}</span>
      </div>
      <div class="mt-48">
        <div
          class="flex-center c-#fff text-28 font-600 bg-#FF5628 rounded-45 h-80 lh-80"
          :class="{ disabled }"
          @click="confirm"
        >
          确认兑换
        </div>
        <div class="mt-24 flex-center c-#666 text-28 font-600 bg-#fff rounded-45 h-80 lh-80" @click="onClose">
          取消
        </div>
      </div>
    </view>
  </u-popup>
</template>
<script>
import { mapGetters } from 'vuex'
import { convertYuanToScore, exchangePrize } from '@/services/module/points'
import { showToast } from '@/utils/tools'
import { updateScore } from '@/pages_points/points'
import { formatNumber, throttle } from '../../utils/tools'

export default {
  data() {
    return {
      show: false,
      exchangeInfo: {},
      input: 0,
      peedingPoints: '',
      errorText: ''
    }
  },
  computed: {
    ...mapGetters('points', ['points']),
    ...mapGetters('user', ['token', 'info']),
    disabled() {
      return !this.input || !!this.errorText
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
    handleRawInput: throttle(function (value) {
      const isNumber = /^\d+$/.test(value)
      if (!isNumber || value == 0) {
        this.errorText = '请输入整数，最低兑换1元,最高兑换1000元'
        return
      }
      // 如果值的开头有0就去掉
      this.input = parseInt(this.input) //this.input.replace(/^0+/, '')
      if (Number(this.input) > 1000) {
        this.input = 1000
      }
      this.errorText = ''

      this.getNeedingPoints(this.input)
    }, 1000),
    async getNeedingPoints(value) {
      const {
        data: { data, code, msg }
      } = await convertYuanToScore({
        amount: Number(value)
      })
      if (code === 0) {
        this.peedingPoints = data?.score ?? '-'
        if (data?.score > this.points.score) {
          this.errorText = `积分不足，需要${this.formatNumber(this.peedingPoints)},当前积分 ${this.formatNumber(
            this.points.score
          )}`
        }
      } else {
        this.errorText = msg
      }
    },
    async confirm() {
      if (this.disabled) {
        return
      }
      this.loading = true
      try {
        const {
          data: { msg, code, data }
        } = await exchangePrize({ id: this.exchangeInfo.id, amount: Number(this.input) })
        console.log(msg, code, '??')
        if (code !== 0) {
          showToast(msg)
          this.errorText = msg
        } else {
          showToast('您已经兑换成功，请查看蝉选钱包收益')
          this.onClose()
          updateScore()
          this.$emit('refresh', data.uuid)
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped lang="scss">
.disabled {
  background: #ffd6cb;
}
</style>
