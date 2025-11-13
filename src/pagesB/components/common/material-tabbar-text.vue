<template>
  <div>
    <div v-if="show" class="position-text">
      <img src="@cdn?8633fb678412" style="width: 92rpx; height: 50rpx" />
    </div>
  </div>
</template>

<script>
import { gls } from '@/utils/storage'

export default {
  name: 'MaterialTabbarText',
  data() {
    return {
      show: false
    }
  },
  methods: {
    showMaterialTabbarText() {
      this.show = !gls('showMaterialTabbarText') |> Boolean
    }
  }
}
</script>

<style lang="scss" scoped>
.position-text {
  position: fixed;
  bottom: 0;
  left: 330rpx;
  z-index: 100;
}
</style>
