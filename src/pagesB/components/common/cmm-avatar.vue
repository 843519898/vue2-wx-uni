<template>
  <u--image :src="src" :radius="borderRadius" :width="width" :height="height" class="relative overflow-hidden">
    <div slot="loading" class="cmm-image-error flex align-items-center justify-content-center">
      <u-loading-icon mode="circle" color="#FF7752"></u-loading-icon>
    </div>
    <div slot="error" class="w-full h-full">
      <img :src="errMsgUrl" :style="{ width, height }" alt="" />
    </div>
  </u--image>
</template>

<script>
export default {
  name: 'CmmAvatar',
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
        return '50%'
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
    },
    errMsgUrl: {
      type: String,
      default: 'https://cdn-static.chanmama.com/sub-module/static-file/8/e/caaa4dc2fe'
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
