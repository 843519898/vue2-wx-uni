<template>
  <web-view v-if="showWebview" :src="webviewUrl" />
</template>

<script>
export default {
  name: 'Test',
  data() {
    return {
      showWebview: false,
      webviewUrl: ''
    }
  },
  onLoad(option) {
    this.webviewUrl = decodeURIComponent(option.url)
    console.log(this.webviewUrl)
    this.showWebview = true
  }
}
</script>

<style scoped></style>
