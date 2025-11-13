<template>
  <u-popup
    :show="show"
    mode="center"
    overlay
    :close-on-click-overlay="false"
    :safe-area-inset-bottom="false"
    round="20"
    @close="close"
    @open="open"
  >
    <div class="h-200 w-410 flex-center-col text-#111 text-35">
      <div class="mb-20">正在校验视频中</div>
      <u-loading-icon :text="time > 0 ? `${time}s` : ''" text-size="18" text-color="#111" color="#111" />
    </div>
  </u-popup>
</template>
<script>
export default {
  name: 'CountdownPopup',
  data() {
    return {
      show: false,
      timer: null,
      time: 0
    }
  },
  beforeDestroy() {
    clearInterval(this.timer)
  },
  methods: {
    open() {
      console.log('open')
      this.show = true
      this.time = 60
      clearInterval(this.timer)
      this.timer = setInterval(() => {
        this.time--
      }, 1000)
    },
    close() {
      this.show = false
      clearInterval(this.timer)
      this.timer = null
    }
  }
}
</script>
