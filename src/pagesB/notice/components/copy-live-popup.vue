<template>
  <u-popup
    :show="show"
    mode="center"
    :round="16"
    :width="477"
    :safe-area-inset-bottom="false"
    bg-color="transparent"
    @close="onClose"
  >
    <div class="bg-#FFF rounded-24 pt-40 flex flex-col items-center pl-64 pr-64 pb-40 box-border">
      <div class="text-#111111 text-44 font-600">下架直播间</div>
      <div class="flex justify-center text-#4E5969 text-24 mt-48">
        长按复制商品标题，粘贴至抖音直播中控台下架商品
      </div>
      <div
        class="w-552 flex-shrink-0 bg-#F7F8FA rounded-12 pt-36 pl-30 pr-30 pb-36 text-#1D2129 font-500 text-28 mt-20 box-border"
        style="word-break: break-all; word-wrap: break-word; white-space: pre-line"
      >
        <rich-text selectable="true" user-select="true" :nodes="product_url"></rich-text>
      </div>
      <div
        class="w-552 h-80 rounded-16 text-#FFF text-28 bg-primary font-600 flex items-center justify-center mt-48"
        @click.stop="onClose"
      >
        完成
      </div>
    </div>
  </u-popup>
</template>
<script>
export default {
  name: 'CopyLivePopup',
  data() {
    return {
      show: false,
      product_url: ''
    }
  },
  methods: {
    onClose() {
      this.show = false
      try {
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path: 'pages/copy/index?link=' + encodeURIComponent(this.product_url),
          envVersion: require('@/../get-version-env')(),
          success: (res) => {
            // 打开小程序成功的回调函数
            console.log('打开小程序成功', res)
          },
          fail: (res) => {
            // 打开小程序失败的回调函数
            console.error('打开小程序失败', res)
          }
        })
      } catch (e) {
        console.log(e)
      }
    },
    onOpen(product_url) {
      this.product_url = product_url ?? ''
      this.show = true
      this.$nextTick(() => {
        this.selectText()
      })
    },
    selectText() {
      wx.createSelectorQuery()
        .select('#textarea')
        .context((res) => {
          const length = res.context.value.length
          res.context.focus() // 先让组件获取焦点，否则selection-start和selection-end不生效
          res.context.setSelectionRange(0, length) // 选中所有文字
        })
        .exec()
    }
  }
}
</script>

<style scoped lang="scss">
//* {
//  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
//  -webkit-user-select: auto;
//  -moz-user-select: auto;
//  -ms-user-select: auto;
//  user-select: auto;
//}
//text {
//  -webkit-user-select: text;
//  -moz-user-select: text;
//  -ms-user-select: text;
//  user-select: text;
//  word-break: break-all;
//}
</style>
