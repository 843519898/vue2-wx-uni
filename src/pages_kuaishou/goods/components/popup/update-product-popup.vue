<!--
 * @Author: xuyinquan xuyinquan@chandashi.com
 * @Date: 2024-05-15 17:28:34
 * @LastEditors: xuyinquan xuyinquan@chandashi.com
 * @LastEditTime: 2024-05-16 14:59:50
 * @FilePath: /cmm-selection-wxapp/src/pages_kuaishou/goods/components/popup/update-product-popup.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <u-popup
    :show="show"
    mode="center"
    :safe-area-inset-bottom="false"
    :close-on-click-overlay="false"
    round="24rpx"
    @close="onClose"
  >
    <div class="w-630 flex flex-direction-column align-items-center pt32">
      <div class="align-items-center flex">
        <img src="@cdn?e208e35d75ec" class="h-40 w-40" alt="" />
        <div class="ml-16 text-32 font-500 leading-48 text-[#1d2129]">更新提示</div>
      </div>
      <div class="mt-48 text-center text-28 font-400 leading-44 text-[#1d2129]">
        您已经申请更新商品数据，请5分钟
      </div>
      <div class="text-center text-28 font-400 leading-44 text-[#1d2129]">后刷新商品详情页查看</div>
      <div class="mt-48 mb-48">
        <div class="h-90 w-530 rounded-16 bg-#ff5628 text-#fff leading-90 text-center" @click="onClose">
          我知道了
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'UpdateProductPopup',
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

<style scoped></style>
