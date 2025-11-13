<template>
  <u--image :src="src" :radius="borderRadius" :width="width" :height="height">
    <div slot="loading" class="cmm-image-error flex align-items-center justify-content-center">
      <u-loading-icon mode="circle" color="#FF7752"></u-loading-icon>
    </div>
  </u--image>
</template>

<script>
export default {
  name: 'CmmImage',
  props: {
    src: {
      type: String,
      default: () => {
        return ''
      }
    },
    borderRadius: {
      type: String,
      default: () => {
        return '0'
      }
    },
    width: {
      type: String,
      default: () => {
        return ''
      }
    },
    height: {
      type: String,
      default: () => {
        return ''
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.cmm-image-error {
  width: 100%;
  height: 100%;

  img {
    width: 100%;
    height: 100%;
    object-fit: scale-down;
  }
}
</style>
