<template>
  <div>
    <u-popup
      :show="show"
      mode="center"
      :custom-style="{
        background: 'transparent',
        backgroundColor: 'transparent'
      }"
      @close="close"
    >
      <div class="relative">
        <!-- 背景 -->
        <img src="@cdn?00730cac09d0" class="w-735 h-auto" mode="widthFix" alt="" @click="close" />
        <!-- 阴影 -->
        <!-- <img src="@cdn?4d65743f022d" class="w-750 h-auto" mode="widthFix" alt="" /> -->
        <!-- 图片 -->
        <!-- <img
          src="@cdn?177dbe60f518"
          class="w-600 h-auto absolute top-1/2 left-1/2"
          style="transform: translate(-50%, -50%)"
          mode="widthFix"
          alt=""
        /> -->
        <!-- 虚拟点击区域 -->
        <div
          class="w-520 h-90/100 absolute top-1/2 left-1/2 cursor-pointer"
          style="transform: translate(-50%, -50%)"
          @click.stop="toShare"
        ></div>
      </div>
    </u-popup>
  </div>
</template>

<script>
export default {
  data() {
    return {
      show: false,
      shareData: {}
    }
  },
  methods: {
    close() {
      this.show = false
      // 通知父组件恢复滚动
      this.$emit('scrollChange', false)
    },
    open(shareData) {
      this.show = true
      this.shareData = shareData
      // 通知父组件禁止滚动
      this.$emit('scrollChange', true)
    },
    toShare() {
      this.$emit('toShare', this.shareData)
      this.close()
    }
  }
}
</script>
