import store from '@/store'

export default {
  onPageScroll(e) {
    if (store.state.platform.currentShowPlatformSwitch && !store.state.platform.clickSwitchPlatform) {
      store.commit('platform/closePlatformSwitch')
    }
  },

  methods: {
    // 监听scroll-view滚动
    onScrollViewScroll(e) {
      if (store.state.platform.currentShowPlatformSwitch && !store.state.platform.clickSwitchPlatform) {
        store.commit('platform/closePlatformSwitch')
      }
    }
  }
}
