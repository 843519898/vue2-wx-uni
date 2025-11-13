<template>
  <u-popup
    :show="show"
    mode="bottom"
    :safe-area-inset-bottom="true"
    :round="16"
    width="100%"
    @open="onOpen"
    @close="onClose"
  >
    <div class="pt32 pl32 pr32">
      <div class="flex align-items-center justify-content-space-between">
        <div class="c333 fs36 font-weight-500">添加偏好</div>
        <img src="@cdn?3b0e50b4d556" style="width: 48rpx; height: 48rpx" @click="onClose" />
      </div>
      <div class="flex mt64 align-items-center justify-content-space-between mb32 relative">
        <div class="type-item flex flex-direction-column align-items-center" @click="gotoAddDirection">
          <div class="c333 fs32 font-weight-600 mt24">选择带货类目</div>
          <div class="c666 fs20 mt8">根据所选类目推荐商品</div>
        </div>
        <div class="type-item flex flex-direction-column align-items-center" @click="onClickCustomDirection">
          <div class="fs32 font-weight-600 mt24">添加带货偏好</div>
          <div class="c666 fs20 mt8">自定义偏好，推荐更精准</div>
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { cmmRoutes } from '@/routes'

export default {
  name: 'ChoosePreferencePopup',
  data() {
    return {
      show: false
    }
  },
  methods: {
    onOpen() {
      this.show = true
    },
    onClose() {
      this.show = false
    },
    gotoAddDirection() {
      cmmRoutes.nav2_addDirections('', '')
      this.onClose()
    },
    onClickCustomDirection() {
      this.onClose()
      this.$emit('custom')
    }
  }
}
</script>

<style scoped lang="scss">
.type-item {
  width: 324rpx;
  height: 128rpx;
  border: 4rpx solid #d1d1d1;
  border-radius: 76rpx;

  &.border-FF5628 {
    border: 2rpx solid #ff5628 !important;
  }
}
</style>
