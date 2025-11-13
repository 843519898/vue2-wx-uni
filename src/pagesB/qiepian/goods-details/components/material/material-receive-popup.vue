<template>
  <u-popup :show="show" :round="12" mode="center" closeable close-on-click-overlay @close="close" @open="open">
    <div
      class="flex flex-direction-column align-items-center justify-content-center pt48 pb60"
      style="width: 80vw"
    >
      <div class="c333 font-weight-500 fs36">素材领取通知</div>
      <div class="mt24 c999 font-weight-400 fs24">
        您想要的素材已拍摄完成 <br />
        请联系小蝉同学进行领取
      </div>
      <div class="mt32">
        <u--image :src="require('@cdn?0c1b6d67610d')" width="161" height="161" />
      </div>
      <div class="mt30 font-weight-400 fs28 c666">长按二维码联系小蝉同学</div>
    </div>
  </u-popup>
</template>
<script>
export default {
  name: 'MaterialReceivePopup',
  data() {
    return {
      show: false
    }
  },
  methods: {
    open() {
      this.show = true
    },
    close() {
      this.show = false
    }
  }
}
</script>
