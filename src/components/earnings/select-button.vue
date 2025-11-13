<template>
  <div
    class="rounded-30 py-8 px-24 bg-#f5f5f5 flex align-items-center in-block inline-flex mr-16"
    :class="[`mr-${marginRight}`]"
    @click="$emit('click')"
  >
    <div class="text-24 text-#666 leading-36">{{ showText }}</div>
    <img src="@cdn?6fd51484899f" class="w-28 h-28 ml-4" alt="" />
  </div>
</template>

<script>
export default {
  props: {
    text: {
      default: '',
      type: String
    },
    defaultText: {
      default: '暂无',
      type: String
    },
    marginRight: {
      default: 16,
      type: [String, Number]
    }
  },
  computed: {
    showText() {
      if (this.text) return this.text
      return this.defaultText
    }
  }
}
</script>
