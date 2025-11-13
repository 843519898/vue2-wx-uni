import { gfs } from '@/utils/functional'
import { getShareImg } from '@/utils/share'
import { gls } from '@/utils/storage'
import timeout from '@/utils/timeout'
import { formatPenny } from '@/utils/tools'
import { keys } from 'ramda'

const CHANGE_SHARE_FLAG = 'change_share_flag'
const SET_SHOP_ITEM = 'set_shop_item'
const SET_HOME_SHARE_INFO = 'set_home_share_info'
const state = {
  shareFlag: 'normal',
  shopItem: {},
  normalShareFunction: (
    path = `pages/index/index?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
  ) => ({
    title: '100万+达人都在用的选品服务平台',
    imageUrl: require('@cdn?306b4175c920'),
    path
  }),
  shopShareFunction: async (shopItem, from_index, source_position, ext = {}) => {
    console.log(shopItem, 'shopItemshopItemshopItemshopItem')
    // if (res.from === 'button') {// 来自页面内分享按钮
    //
    // }
    console.log('shopItem', shopItem)
    const activity_money = shopItem.activity_cos_fee || shopItem.cos_fee
    const money = formatPenny(activity_money)
    let path = `pagesA/goods/detail?product_id=${shopItem.product_id}&user_id=${
      shopItem?.cx_id || shopItem?.cmm_id
    }&isVisited=1&from_index=${from_index}&isFlag=${gls('isFlag') ? 1 : 0}&source_position=${source_position}`
    Object.entries(ext).map((it) => (path += `&${it[0]}=${it[1]}`))
    const title = `赚${money}元｜${shopItem.title}-蝉选`
    const imageUrl = (await getShareImg(shopItem)) || shopItem.cover
    const myPromise = await new Promise(async (resolve) => {
      uni.showToast({ title: '已带您的专属信息，放心去分享吧', icon: 'none' })
      console.log(imageUrl)
      await timeout(1000)
      resolve({
        title,
        path,
        imageUrl
      })
    })
    const shareObj = {
      title,
      path,
      imageUrl,
      promise: myPromise
    }
    console.log('shareObj', shareObj)
    return shareObj
  },
  inviteShareFunction: (
    path = `pages/index/index?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`,
    cb
  ) => {
    return {
      title: '邀请的title',
      imageUrl: require('@cdn?262bbb499071'),
      path,
      promise: cb()
    }
  },
  dingProductShareFunction: () => ({
    title: '蝉选帮你盯对标，找爆品！',
    imageUrl: require('@cdn?6a5bd4ca6d91'),
    path: `pages/index/index?current=1&user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
  }),
  homeShareInfo: {}
}
const mutations = {
  [CHANGE_SHARE_FLAG](state, data) {
    state.shareFlag = data
  },
  [SET_SHOP_ITEM](state, data) {
    state.shopItem = data
  },
  [SET_HOME_SHARE_INFO](state, data) {
    state.homeShareInfo = data
  }
}
const actions = {
  changeShareFlag({ commit }, data) {
    console.log('changeShareFlag', data)
    commit(CHANGE_SHARE_FLAG, data)
  },
  setShopItem({ commit }, data) {
    console.log('setShopItem', data)
    commit(SET_SHOP_ITEM, data)
  },
  setHomeShareInfo({ commit }, data) {
    console.log('setHomeShareInfo', data)
    commit(SET_HOME_SHARE_INFO, data)
  }
}
export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters: {
    ...gfs(keys(state))
  }
}
