import store from '@/store'
import { HOME_PAGE_URL, SELECT_GOODS_PAGE_URL, switchTabUrls } from '@/store/modules/platform'

const ROUTE_CONFIG = {
  home: {
    routes: ['pages/index/index', 'pages_kuaishou/home/index', 'pages_xhs/home/index'],
    getTargetUrl: (platform) => HOME_PAGE_URL[platform]
  },
  selectGoods: {
    routes: ['pages_kuaishou/selectGoods/index', 'pagesC/selectGoods/index', 'pages_xhs/selectGoods/index'],
    getTargetUrl: (platform) => SELECT_GOODS_PAGE_URL[platform]
  }
}

export default {
  methods: {
    // 获取目标路由URL
    getTargetUrl(currentRoute) {
      const platform = store.state.platform.currentPlatform
      const matchedConfig = Object.values(ROUTE_CONFIG).find((config) => config.routes.includes(currentRoute))
      return matchedConfig?.getTargetUrl(platform)
    },

    // 执行页面跳转
    handlePageJump(targetUrl, pageStack) {
      if (!targetUrl) return

      store.commit('platform/setRouteJumping', true)
      const jumpFunc = pageStack.length === 1 || switchTabUrls.includes(targetUrl) ? uni.reLaunch : uni.redirectTo

      jumpFunc({
        url: targetUrl,
        complete: () => store.commit('platform/setRouteJumping', false)
      })
    }
  },

  onUnload() {
    // 预防重复执行和平台切换的情况
    if (store.state.platform.isRouteJumping || store.state.platform.isClickGoToPlatform) {
      return
    }

    const pages = getCurrentPages()
    if (!pages?.length) return

    // 获取需要检查的页面
    const currentPage = pages[pages.length > 1 ? pages.length - 2 : pages.length - 1]
    let currentRoute = currentPage?.route

    if (!currentRoute || pages.length === 1) {
      // #ifdef H5
      const platform = store.state.platform.currentPlatform
      currentRoute = HOME_PAGE_URL[platform].replace('/', '')
      const targetUrl = this.getTargetUrl(currentRoute)
      this.handlePageJump(targetUrl, pages)
      return
      // #endif
      // #ifdef MP-WEIXIN
      return
      // #endif
    }

    const targetUrl = this.getTargetUrl(currentRoute)
    if (!targetUrl) return

    // 检查是否需要跳转
    const needJump = `/${currentRoute}` !== targetUrl
    if (needJump) {
      this.handlePageJump(targetUrl, pages)
    }
  }
}
