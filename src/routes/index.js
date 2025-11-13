import { routes_login } from './modules/login'
import { routes_mine } from './modules/mine'
import { routes_instool } from './modules/instool'
import { GOODS_DETAIL_URL, platformEnum, SEARCH_PAGE_URL } from '@/store/modules/platform'

const nav2_column = (id, from_index) => {
  const source = from_index ? `&from_index=${from_index}` : ''
  uni.navigateTo({
    url: `/pagesA/column/index?banner_id=${id}${source}`
  })
}

const switchTab_index = () => {
  uni.reLaunch({
    url: `/pages/index/index`
  })
}

const nav2_query = (searchType = 0, search = '', placeholder = '', platform = platformEnum.DOUYIN) => {
  let url = SEARCH_PAGE_URL[platform]
  uni.navigateTo({
    url: `${url}?searchType=${searchType}${do {
      search ? '&keyword=' + encodeURIComponent(search) : ''
    }}&placeholder=${placeholder}`
  })
}

const nav2_goods = () => {
  uni.navigateTo({
    url: '/pagesA/activity/goods'
  })
}

const nav2_pagesA_goods = () => {
  uni.navigateTo({
    url: '/pagesA/activity/goods'
  })
}

const nav2_category = (c1, c2, categoryList) => {
  uni.navigateTo({
    url: `/pagesA/category/index?c1=${c1}&c2=${c2}&categoryList=${categoryList}`
  })
}

const nav2_commission = () => {
  uni.navigateTo({
    url: `/pagesA/commission/index`
  })
}

const switchTab_money = () => {
  uni.reLaunch({
    url: `/pagesA/money/index`
  })
}

const nav2_brand = () => {
  uni.navigateTo({
    url: '/pagesA/brand/index'
  })
}

const nav2_brand_detail = (code) => {
  uni.navigateTo({
    url: `/pagesA/brand/detail?brand_code=${code}`
  })
}

const nav2_column_list = () => {
  uni.navigateTo({
    url: '/pagesA/column/list'
  })
}

const nav2_showcase_goods = (id) => {
  uni.navigateTo({
    url: `/pagesA/showcase/goods?access_id=${id}`
  })
}

const nav2_maintain = () => {
  uni.redirectTo({
    url: '/pagesA/common/maintain'
  })
}

const nav2_refund = (item) => {
  uni.navigateTo({
    url: `/pagesB/mine/getSamples/refund`,
    success: function (res) {
      res.eventChannel.emit('refundChannel', item)
    }
  })
}

const nav_copy = (dataInfo) => {
  uni.navigateTo({
    url: `/pagesA/goods/copy`,
    success: (res) => {
      // 通过eventChannel向被打开页面传送数据
      res.eventChannel.emit('acceptDataFromOpenerPage', dataInfo)
    }
  })
}

const nav2_goods_detail = (params, obj, platform = platformEnum.DOUYIN) => {
  let url = GOODS_DETAIL_URL[platform] + '?'
  for (let key in params) {
    url += (key === 'product_id' ? '' : '&') + key + '=' + params[key]
  }
  // let url = `/pagesA/goods/detail?product_id=${product_id}&from_index=${from_index}`
  // url = from_instool ? url += `&from_instool=${from_instool}&issuing_position=${issuing_position}` : url
  // url = add_source ? url += `&add_source=${add_source}` : url
  // url = isFromVideo ? url += `&isFromVideo=${isFromVideo}` : url
  // url = isFromVolume ? url += `&isFromVolume=${isFromVolume}` : url
  // url = isVisited ? url += `&isVisited=1` : url
  uni.navigateTo({
    url,
    success: (res) => {
      // 通过eventChannel向被打开页面传送数据
      res.eventChannel.emit('acceptDataFromOpenerPage', obj)
    }
  })
}

const nav2_kill_goods_detail = (params, obj) => {
  let url = '/pagesA/welfare/kill-goods-detail?'
  for (let key in params) {
    url += (key === 'product_id' ? '' : '&') + key + '=' + params[key]
  }
  uni.navigateTo({
    url,
    success: (res) => {
      // 通过eventChannel向被打开页面传送数据
      res.eventChannel.emit('acceptDataFromOpenerPage', obj)
    }
  })
}

const nav2_goods_commontMore = (obj) => {
  return new Promise((resolve, reject) => {
    uni.navigateTo({
      url: `/pages/goods/commont-more`,
      success: function (res) {
        resolve(res)
        // 通过eventChannel向被打开页面传送数据
        res.eventChannel.emit('acceptDataFromOpenerPage', obj)
      },
      failed: (e) => {
        reject(e)
      }
    })
  })
}
const nav2_logistics = (id, obj) => {
  uni.navigateTo({
    url: `/pagesB/mine/getSamples/logistics?id=${id}`,
    success: function (res) {
      res.eventChannel.emit('emitGood', obj)
    }
  })
}

const nav2_addressEdit = (obj = {}) => {
  uni.navigateTo({
    url: `/pagesA/take-sample/address-edit`,
    success: (res) => {
      // 通过eventChannel向被打开页面传送数据
      res.eventChannel.emit('acceptDataFromOpenerPage', obj)
    }
  })
}

const nav2_takeSample = (obj) => {
  uni.navigateTo({
    url: `/pagesA/take-sample/index`,
    success: (res) => {
      // 通过eventChannel向被打开页面传送数据
      res.eventChannel.emit('acceptDataFromOpenerPage', obj)
    }
  })
}

const nav2_buySample = (obj) => {
  uni.navigateTo({
    url: `/pagesA/take-sample/buySample`,
    success: (res) => {
      // 通过eventChannel向被打开页面传送数据
      res.eventChannel.emit('acceptDataFromOpenerPage', obj)
    }
  })
}

const nav2_shareEarn = (obj) => {
  uni.navigateTo({
    url: `/pagesA/take-sample/shareEarn`,
    success: (res) => {
      // 通过eventChannel向被打开页面传送数据
      res.eventChannel.emit('acceptDataFromOpenerPage', obj)
    }
  })
}

const nav2_licenseAgreement = () => {
  uni.navigateTo({
    url: `/pagesA/licenseAgreement/index`
  })
}

const nav2_addDirections = (preference_key = '', editItem = {}, obj) => {
  console.log('editItem', editItem)
  console.log(obj)
  const url = `/pagesA/myDirection/addDirection?preference_key=${preference_key}&editItem=${encodeURIComponent(
    JSON.stringify(editItem)
  )}`
  uni.navigateTo({
    url,
    success: (res) => {
      // 通过eventChannel向被打开页面传送数据
      res.eventChannel.emit('acceptDataFromOpenerPage', obj)
    }
  })
}

const nav2_myDirection = () => {
  uni.navigateTo({
    url: `/pagesA/myDirection/myDirection`
  })
}

const nav2_recordDetail = (obj) => {
  uni.navigateTo({
    url: `/pages_instool/instool/data/recordDetail`,
    success: (res) => {
      // 通过eventChannel向被打开页面传送数据
      res.eventChannel.emit('acceptDataFromOpenerPage', obj)
    }
  })
}

const nav2_material_detail = (aweme_id) => {
  uni.navigateTo({
    url: `/pagesC/material/detail?aweme_id=${aweme_id}`
  })
}

const nav2_seeHotGoods = () => {
  uni.navigateTo({
    url: `/pagesA/seeHotGoods/index`
  })
}

export const cmmRoutes = {
  ...routes_instool,
  ...routes_login,
  ...routes_mine,
  nav2_column,
  switchTab_index,
  nav2_query,
  nav2_goods,
  nav2_pagesA_goods,
  nav2_category,
  nav2_commission,
  switchTab_money,
  nav2_brand,
  nav2_brand_detail,
  nav2_column_list,
  nav2_showcase_goods,
  nav2_maintain,
  nav2_refund,
  nav_copy,
  nav2_goods_detail,
  nav2_kill_goods_detail,
  nav2_goods_commontMore,
  nav2_logistics,
  nav2_addressEdit,
  nav2_takeSample,
  nav2_buySample,
  nav2_shareEarn,
  nav2_licenseAgreement,
  nav2_addDirections,
  nav2_myDirection,
  nav2_recordDetail,
  nav2_material_detail,
  nav2_seeHotGoods
}
