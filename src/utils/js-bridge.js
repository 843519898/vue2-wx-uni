let s = 1
const m = {}
function getSessionId() {
  return s++
}

export async function isAppVersionBig(v) {
  let f = true
  await getAppVersion().then((res) => {
    let appVersion = res ?? {}
    if (!appVersion?.version) {
      f = false
    }
    const version = (appVersion?.version.split('.') |> join('')) - 0
    if (version < v) {
      f = false
    }
  })
  return f
}

export function jsBridge(cmdid, sessionid, params) {
  const data = {
    cmdid,
    sessionid,
    params
  }
  console.log('发送数据', data)
  window.messageHandlers && window.messageHandlers.setAction(JSON.stringify(data))
  window.webkit && window.webkit.messageHandlers.setAction.postMessage(JSON.stringify(data))
}

export function appCall(cmdid, params, callback) {
  const sessionid = getSessionId().toString()
  console.log('app call:')
  console.log(cmdid)
  console.log(params)
  m[sessionid] = callback
  jsBridge(cmdid, sessionid, params)
}

function WebViewJavascriptBridgeReturn(responseData) {
  try {
    console.log('接受数据', responseData)
    const obj = JSON.parse(responseData)
    console.log('sessionid', obj?.sessionid)
    console.log('sessionidCB', m?.[obj?.sessionid]?.toString())

    const { sessionid, err_code } = obj
    if (err_code === 404) {
      uni.showToast({
        title: '版本太低，请升级版本后重试',
        icon: 'none'
      })
      return
    }
    if (sessionid > 0) {
      if (m[sessionid]) {
        console.log('执行m[sessionid]回调')
        m[sessionid](obj)
        delete m[sessionid]
      }
    } else {
      const { cmdid, params } = obj
      eventBus.$emit(cmdid, params)
    }
  } catch (e) {
    console.log(e)
  }
}

// #ifdef H5
window.WebViewJavascriptBridgeReturn = WebViewJavascriptBridgeReturn
// #endif

export function appCallByPromise(cmdid, params = {}) {
  return new Promise((resolve) => {
    appCall(cmdid, params, resolve)
  })
}

/**
 * @desc 获取token
 *
 * */
export function getToken() {
  return appCallByPromise('get-user-token')
}

/**
 * @desc 关闭webview
 *
 * */
export function onClose() {
  return appCallByPromise('close')
}

/**
 * @desc 跳转登录页
 *
 * */
export function userLogin(params) {
  return appCallByPromise('user-login', params)
}

/**
 * @desc 设置页面标题
 * @param {string} title - 页面标题
 *
 * */
export function setTitle(title) {
  return appCallByPromise('set-title', {
    title
  })
}

/**
 * 复制文本到剪贴板
 * @param {string} text 要复制的文本
 * @returns {Promise<boolean>} 是否复制成功
 */
export const copy2Clipboard = (text, isInApp = false) => {
  if (isInApp) {
    appCallByPromise('set-copy-content', { content: text })
    setTimeout(() => {
      uni.showToast({ title: '复制成功', icon: 'none' })
    }, 1000)
    return
  }

  return new Promise((resolve, reject) => {
    // H5环境下的复制实现
    if (navigator.clipboard && window.isSecureContext) {
      // 使用现代Clipboard API (仅在HTTPS环境下可用)
      navigator.clipboard
        .writeText(text)
        .then(() => {
          uni.showToast({ title: '复制成功', icon: 'none' })
          resolve(true)
        })
        .catch((err) => {
          console.error('复制失败:', err)
          fallbackCopyToClipboard(text, resolve, reject)
        })
    } else {
      // 回退到传统复制方法
      fallbackCopyToClipboard(text, resolve, reject)
    }
  })
}

/**
 * 传统复制方法，作为现代API的回退选项
 */
function fallbackCopyToClipboard(text, resolve, reject) {
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.style.position = 'fixed'
    textarea.style.left = '-999999px'
    textarea.style.top = '-999999px'
    document.body.appendChild(textarea)
    textarea.focus()
    textarea.select()

    const successful = document.execCommand('copy')
    document.body.removeChild(textarea)

    if (successful) {
      uni.showToast({ title: '复制成功', icon: 'none' })
      resolve(true)
    } else {
      uni.showToast({ title: '复制失败，请手动复制', icon: 'none' })
      reject(new Error('复制失败'))
    }
  } catch (err) {
    console.error('复制出错:', err)
    uni.showToast({ title: '复制失败，请手动复制', icon: 'none' })
    reject(err)
  }
}

/**
 * @desc 打开抖音
 * @param  {number} type - 1是视频，2是直播，3是个人页, 4是抖音商城某个商品
 * @param {number} content - id
 *
 * */
export function openDouYin(content = '', type = 1) {
  return appCallByPromise('open_dy_direct', { content, type })
}

/**
 * @desc 跳转小程序url
 * @param  {string} url - 视频id
 *
 * */
export function openRouteLink(url = '') {
  return appCallByPromise('route-link', { url })
}

/**
 * @desc 打开橱窗pop
 * @param {number} productid - 商品id
 * @param {string} from_index - 资源位 后端配置
 * @param {string} add_source - 出单位置 后端配置
 *
 * */
export function addShoppingCart(productid, from_index, add_source, product_url, match_id) {
  return appCallByPromise('web-add-store', { productid, from_index, add_source, product_url, match_id })
}

/**
 * @desc 修改商品收藏状态通知
 * @param {boolean} is_favorite - 收藏状态
 * @param {string} type - 收藏类型 good是收藏商品
 *
 * */
export function onFavoriteState(is_favorite, type, id) {
  return appCallByPromise('set-favorite-state', { is_favorite, type, id })
}

/**
 * @desc 注销成功回调
 *
 * */
export function onCancellationSuccess() {
  return appCallByPromise('set-account-cancellation')
}

/**
 * @desc 刷新我的橱窗
 * @param {number} type - 0 置顶 1删除 2换高佣
 *
 * */
export function updateGoodsAnalyse(type) {
  return appCallByPromise('edit-good-analyse', {
    type
  })
}

// 设置分享状态
// type: 1 分享 2 规则 不传清掉
export function setShareState(type = undefined) {
  return appCallByPromise('web-navigation-event', {
    type
  })
}

// 提供分享参数
export function setShareContent(product_id, title, subtitle, image, url) {
  return appCallByPromise('set-share-content', {
    userName: 'gh_31dc613661b0',
    path: `/pagesA/goods/detail?product_id=${product_id}`,
    title,
    subtitle,
    image
  })
}
// 提供分享参数
export function setShareContentNeedPath(path, title, subtitle, image, url) {
  return appCallByPromise('set-share-content', {
    userName: 'gh_31dc613661b0',
    path,
    title,
    subtitle,
    image,
    url
  })
}

// 保存图片 save-image-local
export function saveImageLocal(url) {
  return appCallByPromise('save-image-local', {
    url
  })
}

// 打开新页面 open-web-page
export function openWebPage(url) {
  return appCallByPromise('open-web-page', {
    url
  })
}

export function getReportData() {
  return appCallByPromise('get-report-data')
}

// 用于埋点传给APP
export function goodsReportEvent(event_id) {
  return appCallByPromise('goods-report-event', {
    event_id
  })
}

// 免费素材模块跳转
export function freeMaterialGo(product_id) {
  return appCallByPromise('free-material-go', {
    product_id
  })
}

// 获取APP的版本号
export function getAppVersion() {
  return appCallByPromise('get-app-version')
}

// 获取是否有调取摄像头的权限
export function getCameraAuth() {
  return appCallByPromise('get-camera-auth')
}
// 上报app事件
export function reportAppEvent(event_id, action, data) {
  return appCallByPromise('report-app-event', {
    event_id,
    action,
    data
  })
}

// 触发app分享动作
export function webShareClick() {
  return appCallByPromise('web-share-click')
}

// 跳转app客服入口
export function openServiceWeb(from = 'douyin_index') {
  return appCallByPromise('open-feedback-web', {
    from
  })
}

export function statusbarShow(is_show = false) {
  return appCallByPromise('statusbar-show', {
    is_show
  })
}
