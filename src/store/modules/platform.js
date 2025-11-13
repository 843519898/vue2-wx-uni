import { gfs } from '@/utils/functional'
import { keys } from 'ramda'
import { getPlatformConfig } from '@/services/module/config'

export const PLATFORM_STORAGE_KEY = 'CURRENT_PLATFORM'

export const AUTH_DIALG_LAST_SHOW_DATE_KEY = 'AUTH_DIALG_LAST_SHOW_DATE_KEY'
export const AUTH_DIALG_LAST_SHOW_DATE_KEY_XHS = 'AUTH_DIALG_LAST_SHOW_DATE_KEY_XHS'
export const AUTH_DIALG_LAST_SHOW_DATE_KEY_KS = 'AUTH_DIALG_LAST_SHOW_DATE_KEY_KS'

export let isInApp = false

export const switchTabUrls = ['/pages/index/index', '/pages/order/index', '/pages/mine/index']

// #ifdef H5
function getIsInAppParam() {
  // 使用 URLSearchParams 解析查询参数（自动处理解码和参数格式）
  const params = new URLSearchParams(window.location.search)

  // 返回 isInApp 参数的值（不存在时返回 null）
  const isInapp = params.get('isInApp')
  return isInapp == 1
}
isInApp = getIsInAppParam()
// #endif

// 平台列表
export const platformEnum = {
  DOUYIN: 'douyin',
  KUAISHOU: 'kuaishou',
  SHIPINHAO: 'shipinhao',
  XIAOHONGSHU: 'xiaohongshu'
}

// 搜索平台页面
export const SEARCH_PAGE_URL = {
  [platformEnum.DOUYIN]: isInApp ? 'cxapp://search?close=1' : '/pagesC/query/index',
  [platformEnum.KUAISHOU]: '/pages_kuaishou/query/index',
  [platformEnum.SHIPINHAO]: '/packageA/search/index',
  [platformEnum.XIAOHONGSHU]: '/pages_xhs/query/index'
}

// 首页平台页面
export const HOME_PAGE_URL = {
  [platformEnum.DOUYIN]: isInApp ? 'cxapp://home?close=1' : '/pages/index/index',
  [platformEnum.KUAISHOU]: '/pages_kuaishou/home/index',
  [platformEnum.SHIPINHAO]: '/pages/index/index',
  [platformEnum.XIAOHONGSHU]: '/pages_xhs/home/index'
}

// 榜单平台页面
export const RANKING_PAGE_URL = {
  [platformEnum.DOUYIN]: isInApp ? 'cxapp://explosive?close=1' : '/pagesC/hotCake/index',
  [platformEnum.KUAISHOU]: '/pages_kuaishou/hotCake/index',
  [platformEnum.SHIPINHAO]: '/pages/rank/index',
  [platformEnum.XIAOHONGSHU]: '/pages_xhs/hotCake/index'
}

// 选品库平台页面
export const SELECT_GOODS_PAGE_URL = {
  [platformEnum.DOUYIN]: isInApp ? 'cxapp://selectproduct?close=1' : '/pagesC/selectGoods/index',
  [platformEnum.KUAISHOU]: '/pages_kuaishou/selectGoods/index',
  [platformEnum.SHIPINHAO]: '/pages/index/index',
  [platformEnum.XIAOHONGSHU]: '/pages_xhs/selectGoods/index'
}

// 个人中心平台页面
export const MINE_PAGE_URL = {
  [platformEnum.DOUYIN]: '/pages/mine/index',
  [platformEnum.KUAISHOU]: '/pages_kuaishou/mine/index',
  [platformEnum.SHIPINHAO]: '/pages/mine/index',
  [platformEnum.XIAOHONGSHU]: '/pages_xhs/mine/index'
}

// 账号平台页面
export const ACCOUNT_PAGE_URL = {
  [platformEnum.DOUYIN]: '/pagesA/douyin/index',
  [platformEnum.KUAISHOU]: '/pages_kuaishou/kuaishou/index',
  [platformEnum.SHIPINHAO]: '/packageA/shipinhao/index',
  [platformEnum.XIAOHONGSHU]: '/pages_xhs/xhs/index'
}

export const GOODS_DETAIL_URL = {
  [platformEnum.DOUYIN]: '/pagesA/goods/detail',
  [platformEnum.KUAISHOU]: '/pages_kuaishou/goods/detail',
  [platformEnum.XIAOHONGSHU]: '/pages_xhs/goods/detail'
}

export const EARNINGS_URL = {
  [platformEnum.DOUYIN]: '/pages/order/index',
  [platformEnum.XIAOHONGSHU]: `/pages_earnings/earnings/index?platform=${platformEnum.XIAOHONGSHU}`
}

const defaultPlatform = uni.getStorageSync(PLATFORM_STORAGE_KEY) || platformEnum.DOUYIN

const state = {
  currentPlatform: defaultPlatform, // 默认平台抖音
  currentShowPlatformSwitch: false,
  clickSwitchPlatform: '',
  isClickGoToPlatform: false,
  isRouteJumping: false, // 添加路由跳转状态
  platformList: []
}

export default {
  namespaced: true,
  state,
  mutations: {
    setCurrentPlatform(state, platform) {
      uni.setStorageSync(PLATFORM_STORAGE_KEY, platform)
      state.currentPlatform = platform
    },
    closePlatformSwitch(state) {
      state.currentShowPlatformSwitch = false
    },
    openPlatformSwitch(state) {
      state.currentShowPlatformSwitch = true
    },
    clickSwitchPlatform(state, type) {
      state.clickSwitchPlatform = type
    },
    clickGoToPlatform(state, type) {
      state.isClickGoToPlatform = type
    },
    setRouteJumping(state, status) {
      state.isRouteJumping = status
    },
    setPlatformList(state, list) {
      state.platformList = list
    }
  },
  actions: {
    async getPlatformConfigAction({ commit }) {
      const typeName = {
        [platformEnum.DOUYIN]: '抖音选品',
        [platformEnum.XIAOHONGSHU]: '小红书',
        [platformEnum.KUAISHOU]: '快手选品',
        [platformEnum.SHIPINHAO]: '视频号'
      }
      const res = await getPlatformConfig()
      commit(
        'setPlatformList',
        res.data.data.list.map((item) => ({
          ...item,
          name: typeName[item.type]
        }))
      )
    }
  },
  getters: {
    ...gfs(keys(state))
  }
}
