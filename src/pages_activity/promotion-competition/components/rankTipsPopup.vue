<template>
  <u-popup :show="show" mode="center" :round="20" :safe-area-inset-bottom="false">
    <div class="w-622 flex flex-direction-column items-center">
      <div class="text-#333 text-32 font-500 pt-48">榜单数据说明</div>
      <div class="text-28 text-#333 pt-40">
        <div class="font-400 flex items-center font-weight-600">榜单数据 每10分钟更新1次</div>
      </div>
      <div class="c333 text-28 pt-24">活动过程计算蝉选商品的“支付GMV”</div>
      <div class="w-full h-1 bg-#ebedf0 mt-40"></div>
      <div class="w-full h-96 flex-center font-weight-500 text-#ff7752 fs32" @click="onClose">知道了</div>
    </div>
  </u-popup>
</template>
<script>
export default {
  name: 'RankTipsPopup',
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
    }
  }
}
</script>

<style scoped lang="scss"></style>
