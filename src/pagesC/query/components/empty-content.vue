<template>
  <div class="flex flex-col items-center">
    <img src="@cdn?890513fc4707" class="w-160 h-160" />
    <div class="my-24 text-24 text-#86909C">暂无相关商品</div>
    <div
      class="bg-#FF5628 text-#fff text-24 flex items-center justify-center rounded-96 h-56 w-284 font-500"
      @click="onConcat"
    >
      <img src="@cdn?6e7008ebcb87" class="w-28 h-28 mr-8" />
      <span>联系小蝉同学招商</span>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    onConcat() {
      this.$emit('concat')
    }
  }
}
</script>

<style lang="scss" scoped></style>
