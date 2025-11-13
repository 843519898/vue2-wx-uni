<template>
  <div></div>
</template>

<script>
export default {
  onLoad(option) {
    let url = ''
    for (let i in option) {
      url += '&' + i + '=' + option[i]
    }
    uni.reLaunch({ url: '/pagesB/ding/index?' + url })
  }
}
</script>

<style lang="scss" scoped></style>
