<template>
  <image
    :src="src"
    :mode="mode"
    :lazy-load="lazyLoad"
    :class="imageClass"
    :style="imageStyle"
    @load="onImageLoad"
    @error="onImageError"
  />
</template>

<script>
export default {
  name: 'SimpleImage',
  props: {
    // 图片地址
    src: {
      type: String,
      required: true
    },
    // 图片显示模式
    mode: {
      type: String,
      default: 'aspectFit'
    },
    // 是否懒加载
    lazyLoad: {
      type: Boolean,
      default: false
    },
    // 图片样式类
    imageClass: {
      type: String,
      default: ''
    },
    // 图片内联样式
    imageStyle: {
      type: [String, Object],
      default: ''
    }
  },
  methods: {
    onImageLoad() {
      this.$emit('load')
    },

    onImageError(error) {
      this.$emit('error', error)
    }
  }
}
</script>
