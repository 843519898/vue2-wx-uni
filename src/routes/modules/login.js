const nav2_login = () => {
  const routes = getCurrentPages()
  if (routes[routes.length - 1].route === '/pagesA/common/login/index') {
    return
  }
  uni.navigateTo({
    url: '/pagesA/common/login/index'
  })
}

const nav2_login_select = (unionId) => {
  const routes = getCurrentPages()
  if (routes[routes.length - 1].route === '/pagesA/common/login/select') {
    return
  }
  uni.navigateTo({
    url: `/pagesA/common/login/select?unionId=${unionId}`
  })
}

const nav2_login_register = (fromPage) => {
  const routes = getCurrentPages()
  if (routes[routes.length - 1].route === '/pagesA/common/login/register') {
    return
  }
  uni.navigateTo({
    url: `/pagesA/common/login/register?fromPage=${fromPage}`
  })
}

const nav2_login_new = (unionId) => {
  const routes = getCurrentPages()
  if (routes[routes.length - 1].route === '/pagesA/common/login/new') {
    return
  }
  uni.navigateTo({
    url: `/pagesA/common/login/new?unionId=${unionId}`
  })
}

const nav2_login_bind = (unionId) => {
  const routes = getCurrentPages()
  if (routes[routes.length - 1].route === '/pagesA/common/login/bind') {
    return
  }
  uni.navigateTo({
    url: `/pagesA/common/login/bind?unionId=${unionId}`
  })
}

const reLaunch_login = (fromPage) => {
  const routes = getCurrentPages()
  if (routes[routes.length - 1].route === '/pagesA/common/login/index') {
    return
  }
  uni.reLaunch({
    url: `/pagesA/common/login/index?fromPage=${fromPage}`
  })
}

const redirect2_login_login = (fromPage = null) => {
  const routes = getCurrentPages()
  if (routes[routes.length - 1].route === '/pagesA/common/login/login') {
    return
  }
  let url = '/pagesA/common/login/login'
  if (fromPage) url += `?fromPage=${fromPage}`
  uni.redirectTo({
    url
  })
}

const redirect2_login_register = (fromPage) => {
  const routes = getCurrentPages()
  if (routes[routes.length - 1].route === '/pagesA/common/login/register') {
    return
  }
  uni.redirectTo({
    url: `/pagesA/common/login/register?fromPage=${fromPage}`
  })
}

export const routes_login = {
  nav2_login,
  nav2_login_select,
  nav2_login_register,
  nav2_login_new,
  nav2_login_bind,
  reLaunch_login,
  redirect2_login_login,
  redirect2_login_register
}
