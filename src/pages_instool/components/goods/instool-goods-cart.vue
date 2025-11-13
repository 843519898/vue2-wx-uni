<template>
  <div class="fixed flex align-items-center justify-content-center br50p cart-box" @click="goGoodsPallet">
    <text v-if="palletCount > 0" class="fs20 cfff absolute r0 t0 cart-badge">{{ palletCount }}</text>
    <img src="@cdn?4be081fbdfa1" style="width: 110rpx; height: 122rpx" />
  </div>
</template>

<script>
import { mapMutations, mapState } from 'vuex'
import { getPalletList } from '@/services/module/instool/pallet'

export default {
  name: 'InstoolGoodsCart',
  data() {
    return {}
  },
  computed: {
    ...mapState('pallet', ['palletCount'])
  },
  mounted() {
    this.getPalletList()
  },
  methods: {
    ...mapMutations('pallet', ['ADD_PALLET_COUNT', 'RESET_PALLET_COUNT']),
    //跳转至商品货盘页
    goGoodsPallet() {
      uni.navigateTo({
        url: '/pages_instool/instool/goods/goodsPallet'
      })
    },
    //获取货盘列表
    async getPalletList() {
      try {
        const {
          data: { data, code, message }
        } = await getPalletList({})
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.RESET_PALLET_COUNT(data.length)
      } catch (e) {
        console.log(e)
        uni.showToast({ title: '网络错误', icon: 'none' })
      }
    }
  }
}
</script>

<style scoped lang="scss">
.cart-box {
  right: 24rpx;
  bottom: 15%;
  z-index: 100;

  .cart-badge {
    height: 24rpx;
    min-width: 24rpx;
    padding: 0 6rpx;
    line-height: 24rpx;
    text-align: center;
    background: #f03924;
    border-radius: 50rpx;
  }
}
</style>
