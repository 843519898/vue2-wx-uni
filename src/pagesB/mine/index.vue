<template>
  <div></div>
</template>

<script>
export default {
  name: 'MineRedirect',
  onLoad(options) {
    // 中转跳转到主包tabBar页面
    const query = Object.keys(options)
      .map((key) => `${key}=${options[key]}`)
      .join('&')
    const url = query ? `/pages/mine/index?${query}` : '/pages/mine/index'

    uni.reLaunch({ url })
  }
}
</script>
