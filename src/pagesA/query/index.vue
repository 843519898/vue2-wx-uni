<template>
  <div></div>
</template>

<script>
export default {
  name: 'QueryRedirect',
  data() {
    return {}
  },
  onLoad(options) {
    let url = ''
    for (let i in options) {
      url += '&' + i + '=' + options[i]
    }
    uni.redirectTo({
      url: '/pagesC/query/index?' + url
    })
  }
}
</script>

<style lang="scss" scoped></style>
