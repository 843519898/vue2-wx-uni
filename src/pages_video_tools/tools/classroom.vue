<template>
  <div></div>
</template>

<script>
export default {
  name: 'Classroom',
  data() {
    return {
      webviewUrl: 'https://appt20cj85v2294.h5.xiaoeknow.com/p/decorate/page/eyJpZCI6IjM2MDEwNTIifQ',
      isGo: false
    }
  },
  onLoad(option) {
    let _this = this
    uni.navigateToMiniProgram({
      appId: 'wx07aad0022221e3ca',
      path: `/page/home/micro_page/micro_page?id=3601052`,
      success: function () {
        _this.isGo = true
      },
      fail: function () {
        uni.navigateBack()
      }
    })
  },
  onShow() {
    if (this.isGo) {
      uni.navigateBack()
    }
  },
  onShareAppMessage() {
    return {
      title: '蝉选达人变现课堂',
      imageUrl: require('@cdn?63c9ac41413c'),
      path: `/pages_video_tools/tools/classroom`
    }
  }
}
</script>

<style scoped></style>
