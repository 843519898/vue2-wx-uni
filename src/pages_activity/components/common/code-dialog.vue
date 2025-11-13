<template>
  <u-overlay :show="show">
    <div class="w100p h100p flex justify-content-center align-items-center">
      <div class="br24 bg-f p48 relative" style="transform: translateY(-15%)" @tap.stop>
        <div>
          <div class="flex justify-content-center">
            <u-image :src="imgUrl" :width="width" :height="width"></u-image>
          </div>
          <div v-if="text" class="mt8 text-align-center fs28 c666">{{ text }}</div>
          <div v-if="text2" class="text-align-center fs28 c666">{{ text2 }}</div>
        </div>
        <div class="image-close" @click="show = false"></div>
      </div>
    </div>
  </u-overlay>
</template>

<script>
export default {
  name: 'CodeDialog',
  data() {
    return {
      show: false,
      imgUrl: '',
      text: '',
      text2: '',
      width: '382rpx'
    }
  },
  methods: {
    open({ url = '', text = '', text2 = '', width = '382rpx' }) {
      this.imgUrl = url
      this.text = text
      this.text2 = text2
      this.width = width
      this.show = true
    },
    close() {
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
.image-close {
  position: absolute;
  right: calc(50% - 60rpx);
  bottom: -150rpx;
  width: 120rpx;
  height: 120rpx;
  background: url('~@cdn?fbce06dca282') no-repeat;
  background-size: cover;
}
</style>
