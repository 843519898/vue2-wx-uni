const nav2_instool_query = (search_str) => {
  uni.navigateTo({
    url: `/pages_instool/instool/goods/query/index?search_str=${search_str}`
  })
}

export const routes_instool = {
  nav2_instool_query
}
