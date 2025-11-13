<template>
  <div></div>
</template>

<script>
export default {
  name: 'SelectGoods',
  data() {
    return {}
  },
  onLoad(option) {
    let url = ''
    for (let i in option) {
      url += '&' + i + '=' + option[i]
    }
    uni.redirectTo({
      url: '/pagesC/selectGoods/index?' + url
    })
  }
}
</script>

<style lang="scss" scoped></style>
