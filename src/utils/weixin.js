export function login() {
  return new Promise((resolve, reject) => {
    uni.login({
      success: resolve,
      fail: reject
    })
  })
}

export function getUserInfo() {
  return new Promise((resolve, reject) => {
    uni.getUserInfo({
      success: resolve,
      fail: reject
    })
  })
}

export function authorize(scope) {
  return new Promise((resolve, reject) => {
    uni.authorize({
      scope,
      success: resolve,
      fail: reject
    })
  })
}

export function getSetting(scope) {
  return new Promise((resolve, reject) => {
    uni.getSetting({
      scope,
      success: resolve,
      fail: reject
    })
  })
}

export function openSetting() {
  let promiseResolve = null
  let promiseReject = null
  uni.showModal({
    content: '检测到您没打开保存视频的权限，是否去设置打开？',
    confirmText: '确认',
    cancelText: '取消',
    success: (res) => {
      if (res.confirm) {
        uni.openSetting({
          success: (res) => {
            console.log(res.authSetting['scope.writePhotosAlbum'])
            promiseResolve?.(res.authSetting['scope.writePhotosAlbum'])
          }
        })
      } else {
        console.log('取消')
        promiseResolve?.(false)
      }
    },
    fail: (e) => {
      console.log(e)
      promiseResolve?.(false)
    }
  })
  return new Promise((resolve, reject) => {
    promiseResolve = resolve
    promiseReject = reject
  })
}

export async function requestAlbumAuthorized() {
  try {
    const appAuthorizeSetting = await getSetting()
    console.log(`uni.getSetting结果`)
    console.log(appAuthorizeSetting)
    if (!appAuthorizeSetting.authSetting['scope.writePhotosAlbum']) {
      const res = await authorize('scope.writePhotosAlbum')
      console.log(`scope.writePhotosAlbum授权结果`)
      console.log(res)
      if (res?.errMsg === 'authorize:ok') {
        return true
      } else {
        const res = await openSetting()
        return res
      }
    } else {
      return true
    }
  } catch (e) {
    console.log(e)
    const res = await openSetting()
    return res
  }
}
