<template>
  <u-popup :show="show" mode="bottom" :round="16" :safe-area-inset-bottom="false" @close="onClose">
    <div class="confirm-withdraw-container pt24 pl24 pr24 pb24 safe-area-inset-bottom">
      <div class="flex justify-content-end">
        <img src="@cdn?557d8e9e0d83" style="width: 32rpx; height: 32rpx" @click="onClose" />
      </div>
      <div class="info bg-f mt32 mb32">
        <div class="flex justify-content-space-between">
          <div class="c666 fs28">提现金额</div>
          <div class="c333 fs28">￥{{ original_amount }}</div>
        </div>
        <div class="flex justify-content-space-between mt16">
          <div class="c666 fs28">提现手续费</div>
          <div class="c333 fs28">￥{{ service_charge }}</div>
        </div>
        <div class="flex justify-content-space-between mt16">
          <div class="c666 fs28">实际到账金额</div>
          <div class="c333 fs28">￥{{ amount }}</div>
        </div>
      </div>
      <div class="confirm-btn flex justify-content-center align-items-center cfff fs28 mt8" @click="confirm">
        确认提现
      </div>
    </div>
  </u-popup>
</template>

<script>
import { round } from '@/utils/tools'

export default {
  name: 'ConfirmWithdraw',
  data() {
    return {
      show: false,
      original_amount: 0
    }
  },
  computed: {
    service_charge() {
      return round((this.original_amount * 100 - this.amount * 100) / 100)
    },
    amount() {
      return Math.floor(this.original_amount * (100 * 0.935)) / 100
    }
  },
  methods: {
    onOpen(original_amount) {
      this.original_amount = original_amount
      console.log('original_amount', original_amount)
      this.show = true
    },
    onClose() {
      this.show = false
    },
    confirm() {
      this.$emit('ok', {
        original_amount: this.original_amount,
        service_charge: this.service_charge,
        amount: this.amount
      })
    }
  }
}
</script>

<style scoped lang="scss">
.confirm-withdraw-container {
  .confirm-btn {
    width: 702rpx;
    height: 86rpx;
    background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
    border-radius: 43rpx;
  }
}
</style>
