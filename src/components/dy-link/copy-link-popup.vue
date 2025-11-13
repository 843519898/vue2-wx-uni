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
    <div class="bg-#FFF rounded-24 pt-40 flex flex-direction-column items-center pl-32 pr-32 pb-40 box-border">
      <div class="text-#111111 text-44 font-600">长按复制以下内容</div>
      <div
        class="w-614 flex-shrink-0 bg-#F7F8FA rounded-12 pt-36 pl-30 pr-30 pb-36 text-#666 text-28 mt-48 box-border"
        style="word-break: break-all; word-wrap: break-word; white-space: pre-line"
      >
        <!--        <text-->
        <!--          selectable="true"-->
        <!--          user-select-->
        <!--          style="-webkit-user-select: text; user-select: text; word-break: break-all; word-wrap: anywhere"-->
        <!--          >{{ product_url }}</text-->
        <!--        <mp-html selectable user-select :content="product_url"></mp-html>-->
        <rich-text selectable="true" user-select="true" :nodes="product_url"></rich-text>
      </div>
      <div
        class="w-276 h-90 rounded-50 border-#E5E6EB border-solid border-2 text-#666 text-28 font-600 flex items-center justify-center mt-56"
        @click.stop="onClose"
      >
        关闭弹窗
      </div>
    </div>
  </u-popup>
</template>
<script>
export default {
  name: 'CopyLinkPopup',
  data() {
    return {
      show: false,
      product_url: ''
    }
  },
  methods: {
    onClose() {
      this.show = false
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
          // 添加空值检查，防止找不到元素时报错
          if (!res || !res.context) {
            console.warn('未找到textarea元素')
            return
          }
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
