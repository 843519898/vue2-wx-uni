<template>
  <div class="relative">
    <u-popup
      :show="show"
      :safe-area-inset-bottom="false"
      :round="12"
      mode="center"
      closeable
      close-on-click-overlay
      @close="onClose"
    >
      <div class="bg-f br28 pt32 pl32 pr32 pb60" style="width: 80vw">
        <div class="c333 fs44 font-weight-600 text-align-center">{{ modalData.title }}</div>
        <div class="c666 fs32 mt32" style="white-space: pre-wrap">{{ modalData.content }}</div>
        <div
          style="height: 90rpx; box-shadow: 0 5px 20px rgb(96 82 255 / 10%)"
          :style="{ backgroundColor: modalData.confirmColor }"
          class="flex align-items-center justify-content-center br16 cfff font-weight-600 fs28 mt48"
          @click="onConfirm"
        >
          <slot name="confirm">
            {{ modalData.confirmText }}
          </slot>
        </div>
        <div
          v-if="modalData.showCancel"
          class="flex align-items-center justify-content-center br16 cfff font-weight-400 fs28 mt48"
          :style="{ color: modalData.cancelColor }"
          @click="onCancel"
        >
          <slot name="cancel">
            {{ modalData.cancelText }}
          </slot>
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
import { mergeDeepRight } from 'ramda'

export default {
  name: 'CxModal',
  data() {
    return {
      show: false,
      loading: false,
      moneyTime: {},
      resolve: null,
      modalData: {}
    }
  },
  created() {
    uni.showCxModal = this.onOpen
  },
  methods: {
    async onOpen(modalData = {}) {
      // { title, content, confirmText, cancelText, confirmColor = '#FF7752' }
      this.modalData =
        modalData ?? {}
        |> mergeDeepRight({
          confirmColor: '#FF7752',
          cancelColor: '#000000',
          showCancel: true
        })
      this.show = true
      return new Promise((resolve) => {
        this.resolve = resolve
      })
    },
    onConfirm() {
      this.onClose({ resolveData: [null, { confirm: true }] })
    },
    onCancel() {
      this.onClose({ resolveData: [null, { confirm: false }] })
    },
    onClose({ resolveData } = {}) {
      this.show = false
      this?.resolve(resolveData ?? [null, { confirm: false }])
    }
  }
}
</script>

<style lang="scss" scoped></style>
