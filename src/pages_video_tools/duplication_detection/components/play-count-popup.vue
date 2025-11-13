<template>
  <div
    v-if="dialog"
    style="background: rgb(0 0 0 / 50%)"
    class="fixed left-50% -translate-x-50% top-0 w-screen h-screen box-border flex-center flex-col z-9999 px-30"
    @click="close"
  >
    <div
      class="bg-#fff box-border w-full px-30 rounded-28 py-32 px-48 flex flex-col items-center"
      @click.stop="() => {}"
    >
      <div class="text-44 c-#333 font-600">功能说明</div>
      <div class="mt-32 c-#666 text-32">基于大数据智能模型预估，结果仅供参考</div>
      <div
        class="w-full h-90 mt-40 flex-center rounded-10 bg-#FF5628 c-#fff font-600 text-28"
        @click="dialog = false"
      >
        我知道了
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      dialog: false
    }
  },
  methods: {
    open() {
      this.dialog = true
    },
    close() {
      this.dialog = false
    }
  }
}
</script>
<style scoped lang="scss"></style>
