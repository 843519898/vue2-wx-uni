<template>
  <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" :round="8">
    <div
      class="flex align-items-center justify-content-center"
      :style="{ height: !!item.jx_activity_url ? '410rpx' : '300rpx' }"
    >
      <div class="relative w100p pt16 pl24">
        <img
          class="absolute"
          :src="require('@cdn?3d4216504195')"
          style="top: 24rpx; right: 24rpx; width: 32rpx; height: 32rpx"
          @click.stop="close"
        />
        <div class="flex align-items-center border-bottom-4" style="width: 718rpx; height: 100rpx" @click="stick">
          <span class="c333 fs28">商品置顶</span>
        </div>
        <div
          v-if="!!item.jx_activity_url"
          class="flex align-items-center border-bottom-4"
          style="width: 718rpx; height: 100rpx"
          @click="change"
        >
          <span class="cff7752 font-weight-600 fs28">换蝉选高佣</span>
        </div>
        <div class="flex align-items-center" style="width: 718rpx; height: 100rpx" @click="del">
          <span class="c333 fs28">删除</span>
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'More',
  data() {
    return {
      show: false,
      item: {}
    }
  },
  methods: {
    open(item) {
      this.item = item
      console.log(item)
      this.show = true
    },
    close() {
      this.show = false
    },
    stick() {
      this.$emit('stick', this.item.product_id_str)
      this.close()
    },
    del() {
      this.$emit('del', { product_id: this.item.product_id_str, promotion_id: this.item.promotion_id_str })
      this.close()
    },
    change() {
      this.$emit('change', { product_id: this.item.product_id_str, activity_url: this.item.jx_activity_url })
      this.close()
    }
  }
}
</script>

<style scoped></style>
