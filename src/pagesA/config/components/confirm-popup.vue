<template>
  <div>
    <u-popup
      :show="show"
      mode="center"
      :round="32"
      :safe-area-inset-bottom="false"
      :custom-style="popupCustomStyle"
      @close="handleCancel"
    >
      <div
        class="bg-white flex flex-col items-center rounded-32 overflow-hidden box-sizing-border-box"
        :style="{ width, padding: padding }"
      >
        <div class="text-36 font-bold mb-16 text-#1d2129">
          {{ title }}
        </div>
        <div class="text-28 text-center mb-48 text-#4e5969">
          {{ content }}
        </div>
        <div
          class="w-full rounded-96 text-white text-center text-28 font-500 py-16 mb-16 bg-#FF5628 leading-44"
          @click="handleConfirm"
        >
          {{ confirmText }}
        </div>
        <div
          class="w-full py-16 text-28 text-center leading-44"
          :style="{ color: cancelTextColor }"
          @click="handleCancel"
        >
          {{ cancelText }}
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
export default {
  name: 'ConfirmCommissionPopup',
  props: {
    title: { type: String, default: '确认关闭商品自动升级？' },
    content: {
      type: String,
      default:
        '商品自动升级能实时监测，并第一时间提升商品佣金，赚取更高收益。商品升级时不会替换定向链接商品，保障用户权益。'
    },
    confirmText: { type: String, default: '我再想想' },
    cancelText: { type: String, default: '关闭自动升级' },
    width: { type: String, default: '622rpx' },
    padding: { type: String, default: '48rpx' },
    cancelTextColor: { type: String, default: '#FF5628' },
    popupCustomStyle: { type: String, default: '' }
  },
  emits: ['confirm', 'cancel'],
  data() {
    return {
      show: false
    }
  },
  methods: {
    open() {
      this.show = true
    },
    close() {
      this.show = false
    },
    handleConfirm() {
      this.$emit('confirm')
      this.close()
    },
    handleCancel() {
      this.$emit('cancel')
      this.close()
    }
  }
}
</script>
