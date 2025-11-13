import dayjs from 'dayjs'
export function sls(k, v) {
  uni.setStorageSync(k, JSON.stringify(v))
}

export function rls(k) {
  uni.removeStorageSync(k)
}

export function gls(k) {
  let item = uni.getStorageSync(k)
  if (!item) {
    return null
  }
  return JSON.parse(item)
}

export function esls(k, v, t = 3600) {
  let tiem = new Date().getTime() + t * 1000
  uni.setStorageSync(k, JSON.stringify([v, tiem]))
}

export function egls(k) {
  let time = new Date().getTime()
  let item = uni.getStorageSync(k)
  if (!item) {
    return null
  }
  let [v, t] = JSON.parse(item)
  if (time > t) {
    rls(k)
    return null
  } else {
    return v
  }
}

export function myCache(key, value, seconds = 3600 * 24) {
  let nowTime = Date.parse(new Date()) / 1000
  if (key && value) {
    let expire = nowTime + Number(seconds)
    uni.setStorageSync(key, JSON.stringify(value) + '|' + expire)
    console.log('已经把' + key + '存入缓存,过期时间为' + expire)
  } else if (key && !value) {
    let val = uni.getStorageSync(key)
    if (val) {
      // 缓存存在，判断是否过期
      let temp = val.split('|')
      if (!temp[1] || temp[1] <= nowTime) {
        uni.removeStorageSync(key)
        console.log(key + '缓存已失效')
        return ''
      } else {
        return JSON.parse(temp[0])
      }
    }
  }
}
// 传入特定字段名称，用来判断今天是否已经使用检测过 - 有区分用户 id
export function storageGetTodayIsUse(setFields) {
  const userId = gls('info')?.id
  let now = dayjs()
  const today = dayjs(now).format('YYYY-MM-DD')
  let storageValue = gls(setFields + userId)
  if (!storageValue) return false // 如果获取这个字段没值证明今天还没使用过、
  return storageValue == today
}
// 传入特定字段名称，用来存储今天已使用字段 - 有区分用户 id
export function storageSetTodayIsUse(setFields) {
  const userId = gls('info')?.id
  let now = dayjs()
  const today = dayjs(now).format('YYYY-MM-DD')
  sls(setFields + userId, today)
}
