<template>
  <div></div>
</template>

<script>
export default {
  name: 'Detail',
  data() {
    return {}
  },
  onReady() {},
  onLoad(option) {
    console.log(option, 'option')
    let url = ''
    for (let i in option) {
      url += '&' + i + '=' + option[i]
    }
    uni.redirectTo({
      url: '/pagesA/goods/detail?index=1' + url
    })
  },
  methods: {}
}
</script>

<style lang="scss" scoped></style>
