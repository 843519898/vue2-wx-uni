const nav2_mine_getSamples_detail = (id) => {
  uni.navigateTo({
    url: `/pagesB/mine/getSamples/detail?id=${id}`
  })
}

const nav2_mine_getSamples = (type, navKey = 0) => {
  uni.navigateTo({
    url: `/pagesB/mine/getSamples/index?type=${type}&navKey=${navKey}`
  })
}

const red2_mine_getSamples = (type, navKey = 0) => {
  uni.redirectTo({
    url: `/pagesB/mine/getSamples/index?type=${type}&navKey=${navKey}`
  })
}

const nav2_mine_wallet = () => {
  uni.navigateTo({
    url: `/pagesB/mine/wallet/index`
  })
}

const nav2_mine_reflect = (type) => {
  uni.navigateTo({
    url: `/pagesB/mine/reflect/index?type=${type}`
  })
}
const nav2_mine_reflect_detail = (type) => {
  uni.navigateTo({
    url: `/pagesB/mine/reflect/detail?type=${type}`
  })
}

const nav2_mine_douyin = () => {
  uni.navigateTo({
    url: `/pagesA/douyin/index`
  })
}

const switchTab_mine = () => {
  uni.reLaunch({
    url: `/pages/mine/index`
  })
}

const nav2_mine_reflect_addAccount = () => {
  uni.navigateTo({
    url: `/pagesB/mine/reflect/add-account`
  })
}

const nav2_qp_wallet = () => {
  uni.navigateTo({
    url: `/pagesB/mine/qp-wallet/index`
  })
}

const nav2_qp_wallet_detail = () => {
  uni.navigateTo({
    url: `/pagesB/mine/qp-wallet/detail`
  })
}

export const routes_mine = {
  nav2_mine_getSamples_detail,
  nav2_mine_getSamples,
  red2_mine_getSamples,
  nav2_mine_wallet,
  nav2_mine_reflect,
  nav2_mine_reflect_detail,
  nav2_mine_douyin,
  switchTab_mine,
  nav2_mine_reflect_addAccount,
  nav2_qp_wallet,
  nav2_qp_wallet_detail
}
