<template>
  <div></div>
</template>

<script>
export default {
  name: 'EarningsRedirect',
  onLoad(options) {
    // 中转跳转到主包tabBar页面
    const query = Object.keys(options)
      .map((key) => `${key}=${options[key]}`)
      .join('&')
    const url = query ? `/pages/order/index?${query}` : '/pages/order/index'

    uni.reLaunch({ url })
  }
}
</script>
