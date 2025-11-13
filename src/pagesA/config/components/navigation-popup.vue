<template>
  <u-popup :show="show" round="24rpx" mode="center" @close="onClose">
    <div class="w-650 h-300 p-20 flex-center">
      <div>
        <div>请输入页面路径参数: <u-input v-model="value" /></div>

        <div class="flex">
          <div @click="onConfirm">确认</div>
        </div>
      </div>
    </div>
  </u-popup>
</template>
<script>
import { isStrictRelease } from '@/utils/env'

export default {
  name: 'NavigationPopup',
  data() {
    return {
      value: '',
      show: false
    }
  },
  methods: {
    onOpen() {
      if (isStrictRelease) return
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onConfirm() {
      uni.navigateTo({
        url: this.value
      })
    }
  }
}
</script>

<style scoped lang="scss"></style>
