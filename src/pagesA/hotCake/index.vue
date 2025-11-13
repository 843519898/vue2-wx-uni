<template>
  <div></div>
</template>

<script>
export default {
  name: 'HotCake',
  data() {
    return {}
  },
  onLoad(option) {
    let url = ''
    for (let i in option) {
      url += '&' + i + '=' + option[i]
    }
    uni.redirectTo({
      url: '/pagesC/hotCake/index?' + url
    })
  }
}
</script>

<style lang="scss" scoped></style>
