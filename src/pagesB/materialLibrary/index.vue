<template>
  <div></div>
</template>

<script>
export default {
  name: 'MaterialLibraryRedirect',
  onLoad(options) {
    // 中转跳转到主包tabBar页面
    const query = Object.keys(options)
      .map((key) => `${key}=${options[key]}`)
      .join('&')
    const url = query ? `/pages/materialLibrary/index?${query}` : '/pages/materialLibrary/index'

    uni.reLaunch({ url })
  }
}
</script>
