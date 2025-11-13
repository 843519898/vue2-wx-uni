import dayjs from 'dayjs'
import { isNotData } from './functional'
import { insert, isNil } from 'ramda'
import timeout from './timeout'
import { generatePoster as _generatePoster } from '@/services/module/instool/invite'
import pagesData from '@/pages.json'
import { gls, myCache } from '@/utils/storage'
import { cmmRoutes } from '@/routes'
import store from '@/store'

export function getNum() {
  let chars = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
  let nums = ''
  for (let i = 0; i < 10; i++) {
    let id = parseInt(Math.random() * 10)
    nums += chars[id]
  }
  return parseInt(nums)
}

export function timeStamp() {
  return Math.floor(new Date().getTime() / 1000)
}

export function promiseValidate(form) {
  return new Promise((resolve, reject) => {
    form.validate(resolve)
  })
}

export function promiseValidateField(form, arr) {
  return new Promise((resolve, reject) => {
    form.validateField(arr, (err) => {
      if (!err) {
        resolve(true)
      } else {
        resolve(false)
      }
    })
  })
}

export function getUnixTime(t, isEndTime = false) {
  const time = do {
    if (isEndTime) {
      ;`${t} 23:59:59`
    } else {
      t
    }
  }
  return dayjs(time).unix()
}

export function formatUnixTime(t, fmt = 'YYYY-MM-DD HH:mm') {
  return dayjs(t * 1000).format(fmt)
}

export function formatTime(t, fmt = 'YYYY-MM-DD HH:mm') {
  return dayjs(t).format(fmt)
}

export function formatShowTime(t, fmt = 'YYYY/MM/DD HH:mm') {
  return dayjs(t).format(fmt)
}

export function tranformTimeNode(t, fmt = 'YYYY-MM-DD HH:mm') {
  return formatTime(dayjs().hour(t), fmt)
}

export function splitNumber(n) {
  if (n < 1000) {
    return n
  } else {
    const s = n.toString()
    return insert(1, ',', s).join('')
  }
}

/**
 * 大数字转换 将数字分段显示，每三位用逗号隔开
 * @param num 数字值
 */
export function formatNumber(num, precision, separator) {
  var parts
  // 判断是否为数字
  if (!isNaN(parseFloat(num)) && isFinite(num)) {
    // 把类似 .5, 5. 之类的数据转化成0.5, 5, 为数据精度处理做准, 至于为什么
    // 不在判断中直接写 if (!isNaN(num = parseFloat(num)) && isFinite(num))
    // 是因为parseFloat有一个奇怪的精度问题, 比如 parseFloat(12312312.1234567119)
    // 的值变成了 12312312.123456713
    num = Number(num)
    // 处理小数点位数
    num = (typeof precision !== 'undefined' ? num.toFixed(precision) : num).toString()
    // 分离数字的小数部分和整数部分
    parts = num.split('.')
    // 整数部分加[separator]分隔, 借用一个著名的正则表达式
    parts[0] = parts[0].toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1' + (separator || ','))

    return parts.join('.')
  }
  return NaN
}

/*数字转换*/
export function getNumberShow(n, isSplit = true) {
  if (isNaN(n)) {
    return '-'
  }
  if (isNotData(n)) {
    return '-'
  }
  if (n < 0) {
    return `-${getNumberShow(-n, isSplit)}`
  }
  if (n < 10000) {
    return isSplit ? splitNumber(n) : n
  } else if (n < 100000000) {
    const w = n / 10000
    return `${isSplit ? splitNumber(Math.round(w * 10) / 10) : Math.round(w * 10) / 10}w`
  } else {
    const w = n / 100000000
    return `${isSplit ? splitNumber(Math.round(w * 100) / 100) : Math.round(w * 100) / 100}亿`
  }
}

/*数字转换----千转化成k的方法---多余舍去*/
export function getNumberKShow(n, isSplit = true, isOnlyK = false) {
  if (isNaN(n)) {
    return '-'
  }
  if (isNotData(n)) {
    return '-'
  }
  if (n < 0) {
    return `-${getNumberShow(-n, isSplit)}`
  }
  if (n < 1000) {
    return isSplit ? formatNumber(n) : n
  } else if (isOnlyK) {
    const k = Math.floor(n) / 1000
    return `${isSplit ? formatNumber(k) : k}k`
  } else {
    if (n < 10000) {
      const k = n / 1000
      return `${isSplit ? splitNumber(Math.floor(k * 10) / 10) : Math.floor(k * 10) / 10}k`
    } else if (n < 100000000) {
      const w = n / 10000
      return `${isSplit ? splitNumber(Math.floor(w * 10) / 10) : Math.floor(w * 10) / 10}w`
    } else {
      const w = n / 100000000
      return `${isSplit ? splitNumber(Math.floor(w * 100) / 100) : Math.floor(w * 100) / 100}亿`
    }
  }
}

/*数字转换 超过1亿显示xxxw 小于1亿则直接展示不显示单位 */
export function getNumberSpecialShow(n, emptyDef = '-') {
  if (isNaN(n)) {
    return emptyDef
  }
  if (isNotData(n)) {
    return emptyDef
  }
  if (n < 0) {
    return `-${getNumberShow(-n)}`
  }
  if (n < 100000000) {
    return formatNumber(n)
  } else {
    const w = n / 10000
    return `${formatNumber((Math.round(w * 10) / 10).toFixed(1))}w`
  }
}
// 超大数字才转换成w，不然就是正常三位数隔开显示，    isMoney 是否金额 是金额就/100
export const getNumberSpecialShowWidthMoney = (num, isMoney) => {
  if (isNaN(num)) {
    return '-'
  }
  if (isNotData(num)) {
    return '-'
  }
  const n = isMoney ? n / 100 : n
  if (n > 0) {
    if (n > 100000000) {
      const w = n / 10000
      return `${formatNumber((Math.round(w * 10) / 10).toFixed(1))}w`
    } else {
      return formatNumber(n)
    }
  } else {
    return n
  }
}

/*数字转换---保留1位多余舍去*/
export function getNumberFloorShow(n) {
  if (isNaN(n)) {
    return '-'
  }
  if (isNotData(n)) {
    return '-'
  }
  if (n < 0) {
    return `-${getNumberShow(-n)}`
  }
  if (n < 10000) {
    return splitNumber(n)
  } else if (n < 100000000) {
    const w = n / 10000
    return `${splitNumber(Math.floor(w * 10) / 10)}w`
  } else {
    const w = n / 100000000
    return `${splitNumber(Math.floor(w * 100) / 100)}亿`
  }
}

/*电子邮箱验证*/
export function isEmail(mail) {
  const filter = new RegExp('^([a-zA-Z0-9_\\.\\-])+\\@(([a-zA-Z0-9\\-])+\\.)+([a-zA-Z0-9]{2,4})+$')
  if (filter.test(mail)) {
    return true
  } else {
    return false
  }
}

/*身份证号码验证*/
export function isCardId(id) {
  const filter = new RegExp('^(^\\d{15}$)|(^\\d{18}$)|(^\\d{17}(\\d|X|x)$)')
  return filter.test(id)
}

/* 保留两位小数 */
export function keepTwoFloat(t) {
  const num = parseFloat(t)
  return num.toFixed(2)
}

/* 格式化百分比 */
export function formatDecimal(num, decimal) {
  num = num.toString()
  const index = num.indexOf('.')
  if (index !== -1) {
    num = num.substring(0, decimal + index + 1)
  } else {
    num = num.substring(0)
  }
  return parseFloat(num).toFixed(decimal)
}

export function formatPrice(num, fixed = 2) {
  if (typeof num == 'string') {
    const num1 = parseFloat(num)
    if (isNaN(num1)) {
      return num
    } else {
      num = num1
    }
  }
  return num.toFixed(fixed).replace(/\d{1,3}(?=(\d{3})+(\.\d*)?$)/g, '$&,')
}

export async function mockPromise(data, d = 1000) {
  await timeout(d)
  return { data }
}

/*判断是否是移动端*/
export function isMobile() {
  if (/(iPhone|iPad|iPod|iOS)/i.test(navigator.userAgent) || /(Android)/i.test(navigator.userAgent)) {
    return true
  } else {
    return false
  }
}

//将秒数转换为时分秒中文格式
export function formatSeconds(value, isZer = true, showSecond = false, m = true) {
  //m为显示的两种格式，即0′0′′或时分秒
  var time = parseInt(value)
  var second = 0 // 秒
  var minute = 0 // 分
  var hour = 0 // 小时
  var day = 0 // 天
  var result = ''
  if (time == 0) {
    result = do {
      if (isZer) {
        ;('--')
      } else {
        if (m) {
          0
        } else {
          ;('0′0′′')
        }
      }
    }
  } else {
    if (time >= 60) {
      minute = parseInt(time / 60)
      second = parseInt(time % 60)
      if (minute >= 60) {
        hour = parseInt(minute / 60)
        minute = parseInt(minute % 60)
      }
      if (hour >= 24) {
        day = parseInt(hour / 24)
        hour = parseInt(hour % 24)
      }
    } else {
      second = time
    }
    if (m) {
      if (second > 0 || showSecond) {
        result = '' + parseInt(second) + '秒' + result
      }
      if (minute > 0) {
        result = '' + parseInt(minute) + '分' + result
      }
      if (hour > 0) {
        result = '' + parseInt(hour) + '小时' + result
      }
      if (day > 0) {
        result = '' + parseInt(day) + '天' + result
      }
    } else {
      if (second > 0) {
        result = '' + parseInt(second) + '′′' + result
      }
      if (minute > 0) {
        result = '' + parseInt(minute) + '′' + result
      }
      if (hour > 0) {
        result = '' + parseInt(hour) + ':' + result
      }
    }
  }
  return result
}
/*小数转百分数*/
export function valueToPercent(value, fix = 2) {
  if (!value) return 0
  value = value + ''
  const pointIndex = value.indexOf('.')
  if (pointIndex === -1) return ((value - 0) * 100).toFixed(fix)
  const powIndex = value.length - pointIndex - 1
  return ((value.replace('.', '') - 0) * Math.pow(10, 2 - powIndex)).toFixed(fix)
}
/*修改title*/
export function changeTitle(t) {
  document.querySelector('title')[0].innerText = t
}

/*修改description*/
export function changeDescription(t) {
  document.querySelector('meta[name="description"]').setAttribute('content', t)
}

/*修改keywords*/
export function changeKeyWords(t) {
  document.querySelector('meta[name="keywords"]').setAttribute('content', t)
}

/*判断是否是微信浏览器*/
export function isWeixin() {
  //window.navigator.userAgent属性包含了浏览器类型、版本、操作系统类型、浏览器引擎类型等信息，这个属性可以用来判断浏览器类型
  const ua = window.navigator.userAgent.toLowerCase()
  //通过正则表达式匹配ua中是否含有MicroMessenger字符串
  if (ua.match(/MicroMessenger/i) == 'micromessenger') {
    return true
  } else {
    return false
  }
}

/*小程序获取高度*/
export function getRect(selector, that) {
  return new Promise((resolve) => {
    let view = uni.createSelectorQuery().in(that).select(selector)
    view
      .fields(
        {
          size: true,
          rect: true,
          scrollOffset: true
        },
        (res) => {
          resolve(res)
        }
      )
      .exec()
  })
}

export function solveCdnImgUrlResize(w, url) {
  if (!url) {
    return url
  }

  return `${url}${do {
    if (url.indexOf('?') == -1) {
      ;('?')
    } else {
      ;('&')
    }
  }}x-oss-process=image/resize,w_${2 * w}`
}

// 判断scene是否是后端传值的当有两个以上返回true
export function formatScene(u) {
  if (!u) return false
  const arr = u.toString().split('*')
  return do {
    arr.length >= 2
  }
}

// 返回抖客域名
const getEnv = require('../../get-env')
export function getBaseDoukeUrl() {
  switch (getEnv()) {
    case 'dev':
      return 'https://cmm-dk-test.cds8.cn'
    case 'test':
      return 'https://cmm-dk-test.cds8.cn'
    case 'stage':
      return 'https://cmm-dk-stage.cds8.cn'
    case 'prod':
      return 'https://douke.chanmama.com'
    default:
      return 'https://douke.chanmama.com'
  }
}

export function getBaseJxUrl() {
  switch (getEnv()) {
    case 'dev':
      return 'https://cmm-jingxuan-test.cds8.cn'
    case 'test':
      return 'https://cmm-jingxuan-test.cds8.cn'
    case 'stage':
      return 'https://cmm-jingxuan-stage.cds8.cn'
    case 'prod':
      return 'https://chanxuan.com'
    default:
      return 'https://chanxuan.com'
  }
}
export function getAppInlineH5Url() {
  switch (getEnv()) {
    case 'dev':
      return 'https://cx-h5app-test.cds8.cn'
    // return 'http://localhost:8080'
    case 'test':
      return 'https://cx-h5app-test.cds8.cn'
    // return 'http://localhost:8080'
    case 'stage':
      return 'https://cx-h5app-stage.cds8.cn'
    case 'prod':
      return 'https://h5app.chanxuan.com'
    default:
      return 'https://h5app.chanxuan.com'
  }
}

export function debounce(func, delay = 1000, immediate = false) {
  //闭包
  let timer = null
  //不能用箭头函数
  return function () {
    if (timer) {
      clearTimeout(timer)
    }
    if (immediate && !timer) {
      func.apply(this, arguments)
    }
    timer = setTimeout(() => {
      func.apply(this, arguments)
    }, delay)
  }
}

// 节流函数
export function throttle(fn, gapTime = 1000) {
  let _lastTime = null
  // 返回新的函数
  return function () {
    let _nowTime = +new Date()
    if (_nowTime - _lastTime > gapTime || !_lastTime) {
      fn.apply(this, arguments) //将this和参数传给原函数
      _lastTime = _nowTime
    }
  }
}

function isSafari() {
  switch (uni.getSystemInfoSync().platform) {
    case 'android':
      return false
    case 'ios':
      return true
    default:
      return false
  }
}

// webp图片格式的在ios不能显示
export function safariWebpCompatible(url) {
  if (isSafari()) {
    const compatibleUrl = url.replace(/\/pics\//g, '/pics_jpg/').replace(/\.webp/g, '.jpg')
    return compatibleUrl
  } else {
    return url
  }
}

//复制到粘贴板
export function copyToClipboard(text, promptText = '复制成功', duration = 2000, showToast = false) {
  uni.setClipboardData({
    data: text,
    showToast,
    success: () => {
      if (showToast) return
      uni.hideLoading()
      setTimeout(() => {
        uni.showToast({
          title: promptText,
          icon: 'none',
          duration
        })
      }, 500)
    },
    fail: (err) => {
      console.log(err)
      if (showToast) return
      const msg = err?.errno === 104 ? '未授权无法复制' : '复制失败'
      uni.showToast({
        title: msg,
        icon: 'none'
      })
    }
  })
}
//验证手机号

export function isMobileNumber(phone) {
  var flag = false
  var message = ''
  if (phone == '') {
    // console.log("手机号码不能为空");
    message = '手机号码不能为空！'
  } else if (phone.length != 11) {
    //console.log("请输入11位手机号码！");
    message = '请输入11位手机号码！'
  } else {
    flag = true
  }
  if (message != '') {
    // alert(message);
  }
  return { flag, message }
}

// 解决精度丢失问题
export function amend(num1, num2, symbol) {
  var str1 = num1.toString()
  var str2 = num2.toString()
  var result
  var str1Length
  var str2Length
  //解决整数没有小数点方法
  try {
    str1Length = str1.split('.')[1].length
  } catch (error) {
    str1Length = 0
  }
  try {
    str2Length = str2.split('.')[1].length
  } catch (error) {
    str2Length = 0
  }
  var step = Math.pow(10, Math.max(str1Length, str2Length))
  //
  console.log(step)
  switch (symbol) {
    case '+':
      result = (num1 * step + num2 * step) / step
      break
    case '-':
      result = (num1 * step - num2 * step) / step
      break
    case '*':
      result = (num1 * step * (num2 * step)) / step / step
      break
    case '/':
      result = (num1 * step) / (num2 * step)
      break
    default:
      break
  }
  return result
}

/**
 * 格式化分钱为单位的金额
 *
 * @param {*} mail
 * @returns
 */
export function formatPenny(pennyNum, formatNum = true) {
  if (isNil(pennyNum)) return '--'
  if (formatNum) return formatNumber(pennyNum / 100, 2)
  return pennyNum / 100
}

/**
 * 四舍五入
 * @param  {number} num     [待处理数字]
 * @param  {number} decimal [需要保留的小数位]
 * @return {number}
 */
export function round(num, decimal = 2) {
  if (isNaN(num)) {
    console.error(`round error, '${num}' is not a number`)
    return 0
  }
  const p1 = Math.pow(10, decimal + 1)
  const p2 = Math.pow(10, decimal)
  return Math.round((num * p1) / 10) / p2
}

// 获取随机数
export function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function showToast(title) {
  uni.showToast({
    title,
    icon: 'none'
  })
}

// 秒针换算时间
export function sec2Time(s) {
  if (!s) {
    return '--'
  }
  let h
  h = Math.floor(s / 60)
  s = s % 60
  h += ''
  s += ''
  const sf = +s < 10 ? '0' + s.split('.')[0] : s.split('.')[0]
  if (h != 0) {
    if (h < 10) {
      return '0' + h + ':' + sf
    }
    return h + ':' + sf
  } else {
    return '00:' + sf
  }
}

// 获取剪贴板内容
export function getClipboardData(complete) {
  return new Promise((resolve, reject) => {
    uni.getClipboardData({
      success: (d) => {
        uni.hideToast()
        resolve(d)
      },
      fail: reject,
      complete
    })
  })
}

export function getCXAvatar(avatar) {
  return avatar
    ? avatar === 'https://cdn-static.chanmama.com/images/no-image.png'
      ? solveCdnImgUrlResize(100, require('@cdn?8ecaaa4dc2fe'))
      : avatar
    : ''
}

export async function preLoadImage(url) {
  return new Promise((resolve, reject) => {
    uni.getImageInfo({
      src: url,
      success: function (res) {
        resolve(res)
      },
      fail: function (e) {
        console.log(e)
        reject(e)
      }
    })
  })
}
export function px2rpx(px) {
  return px * uni.getSystemInfoSync().pixelRatio
}
export function rpx2px(rpx) {
  return rpx / uni.getSystemInfoSync().pixelRatio
}

export function getQueryVariable(url, variable) {
  var query = url.split('?')[1] // 根据“?”切割数组，截取“?”之后的字符串
  // ['https://qq.com','appid=1234567890&name=Zdf']
  var vars = query.split('&') // 根据“&”切割成数组
  // ['appid=1234567890','name=Zdf']
  for (var i = 0; i < vars.length; i++) {
    var pair = vars[i].split('=')
    // ['appid','1234567890']
    if (pair[0] == variable) return pair[1] // 没有花括号默认执行第一个js语句
  }
  return false
}
export function getSceneObj(scene) {
  const vars = scene.split('&')
  const obj = {}
  for (var i = 0; i < vars.length; i++) {
    var pair = vars[i].split('=')
    obj[pair[0]] = pair[1]
  }
  return obj
}
export function onSavePhoto(fullPath) {
  uni.downloadFile({
    url: fullPath,
    success: (res) => {
      if (res.statusCode === 200) {
        let file = res.tempFilePath
        uni.saveImageToPhotosAlbum({
          filePath: file,
          success: function () {
            uni.showToast({
              title: '保存成功',
              icon: 'none'
            })
          },
          fail: function () {
            wx.showModal({
              title: '提示',
              content: '用户拒绝授权访问本地相册将导致图片无法保存！如需继续操作，请点击确定前往开启授权。',
              success: function (res) {
                if (res.confirm) {
                  //点击确定后前往授权设置页面
                  wx.openSetting()
                }
              }
            })
          }
        })
      }
    }
  })
}
// 保存图片
export function onSaveImage(filePath, isBase64 = true) {
  uni.getSetting({
    //获取用户的当前设置
    success: (res) => {
      if (res.authSetting['scope.writePhotosAlbum']) {
        //验证用户是否授权可以访问相册
        if (isBase64) {
          saveImageToPhotosAlbum(filePath)
        } else {
          uni.saveImageToPhotosAlbum({
            filePath: filePath,
            success: () => {
              uni.showToast({
                title: '保存成功',
                icon: 'none'
              })
            },
            fail: function (err) {
              console.log(err.errMsg)
            }
          })
        }
      } else {
        uni.authorize({
          //如果没有授权，向用户发起请求
          scope: 'scope.writePhotosAlbum',
          success: () => {
            if (isBase64) {
              saveImageToPhotosAlbum(filePath)
            } else {
              uni.saveImageToPhotosAlbum({
                filePath: filePath,
                success: () => {
                  uni.showToast({
                    title: '保存成功',
                    icon: 'none'
                  })
                },
                fail: function (err) {
                  console.log(err.errMsg)
                }
              })
            }
          },
          fail: () => {
            uni.showModal({
              content: '检测到您没打开保存图片的权限，是否去设置打开？',
              confirmText: '确认',
              cancelText: '取消',
              success: (res) => {
                if (res.confirm) {
                  uni.openSetting({
                    success: (res) => {
                      console.log(res)
                      // this.getLocation();
                    }
                  })
                } else {
                  console.log('取消')
                  return false
                }
              }
            })
            setTimeout(() => {
              uni.openSetting({
                //调起客户端小程序设置界面,让用户开启访问相册
                success: (res2) => {
                  // console.log(res2.authSetting)
                }
              })
            }, 3000)
          }
        })
      }
    }
  })
}
export function onSaveNetworkImage(url) {
  uni.getSetting({
    //获取用户的当前设置
    success: (res) => {
      if (res.authSetting['scope.writePhotosAlbum']) {
        uni.downloadFile({
          url: url,
          success: function (res) {
            uni.saveImageToPhotosAlbum({
              filePath: res.tempFilePath,
              success: function () {
                uni.showToast({
                  title: '保存成功',
                  icon: 'success'
                })
              },
              fail: function (err) {
                console.log(err)
              },
              complete(res) {
                console.log(res)
              }
            })
          }
        })
      } else {
        uni.authorize({
          //如果没有授权，向用户发起请求
          scope: 'scope.writePhotosAlbum',
          success: () => {
            uni.downloadFile({
              url: url,
              success: function (res) {
                console.log(res)
                uni.saveImageToPhotosAlbum({
                  filePath: res.tempFilePath,
                  success: function () {
                    uni.showToast({
                      title: '保存成功',
                      icon: 'success'
                    })
                  },
                  fail: function (err) {
                    console.log(err)
                  },
                  complete(res) {
                    console.log(res)
                  }
                })
              }
            })
          },
          fail: () => {
            uni.showModal({
              content: '检测到您没打开保存图片的权限，是否去设置打开？',
              confirmText: '确认',
              cancelText: '取消',
              success: (res) => {
                if (res.confirm) {
                  uni.openSetting({
                    success: (res) => {
                      console.log(res)
                      // this.getLocation();
                    }
                  })
                } else {
                  console.log('取消')
                  return false
                }
              }
            })
            setTimeout(() => {
              uni.openSetting({
                //调起客户端小程序设置界面,让用户开启访问相册
                success: () => {
                  // console.log(res2.authSetting)
                }
              })
            }, 3000)
          }
        })
      }
    }
  })
}
function saveImageToPhotosAlbum(code_base_64) {
  let base64 = code_base_64.replace(/^data:image\/\w+;base64,/, '') //去掉data:image/png;base64,
  let filePath = wx.env.USER_DATA_PATH + '/hym_pay_qrcode.png'
  uni.getFileSystemManager().writeFile({
    filePath: filePath, //创建一个临时文件名
    data: base64, //写入的文本或二进制数据
    encoding: 'base64', //写入当前文件的字符编码
    success: (res) => {
      uni.saveImageToPhotosAlbum({
        filePath: filePath,
        success: () => {
          uni.showToast({
            title: '保存成功',
            icon: 'none'
          })
        },
        fail: function (err) {
          console.log(err.errMsg)
        }
      })
    },
    fail: (err) => {
      console.log(err)
    }
  })
}

export function urlAddParameter(url, key, val) {
  if (url.includes('?')) {
    // 原本有参数，拼接
    return `${url}&${key}=${val}`
  } else {
    // 没有参数直接拼接
    return `${url}?${key}=${val}`
  }
}

export function convertCdnImageUrl(cdnUrl) {
  const baseUrl = 'https://cdn-static.chanmama.com/sub-module/static-file'
  const regex = /@cdn\?(\w{1})(\w{1})(\w+)/
  const matches = cdnUrl.match(regex)

  if (matches && matches.length === 4) {
    const [, part1, part2, part3] = matches
    return `${baseUrl}/${part1}/${part2}/${part3}`
  }

  // 若无法匹配或参数不符合预期，则返回原始的 CDN 图片地址
  return cdnUrl
}

const DEFAULT_URL = 'https://cdn-static.chanmama.com/sub-module/cx/screenshots/index.html'

export function generatePoster(data) {
  const urlOrigin = `${data.url ?? DEFAULT_URL}`
  let url = urlOrigin
  if (data.disableCache) {
    url += '?t=' + Date.now()
  }
  url += '#/'
  url += data.path
  return _generatePoster({ ...data, url })
}

export function generatePagesMeta(targetPath) {
  const data = pagesData
  // 首先遍历 pages 数组
  for (let page of data.pages) {
    if (page.path === targetPath) {
      return page.meta || undefined
    }
  }

  // 然后遍历 subPackages 数组
  for (let subPackage of data.subPackages) {
    for (let page of subPackage.pages) {
      // 注意这里需要将 root 和 path 拼接起来
      let fullPath = subPackage.root + '/' + page.path
      if (fullPath === targetPath) {
        return page.meta || undefined
      }
    }
  }

  // 如果没有找到匹配的 path，返回 undefined
  return undefined
}
// 上一个页面路由
export const lastPageRoute = () => {
  const pages = getCurrentPages()
  if (pages.length > 1) {
    const prePage = pages[pages.length - 2]
    return prePage.route
  }
  return ''
}
// 当前页面路由
export const currentPageRoute = () => {
  const pages = getCurrentPages()
  if (pages.length > 0) {
    const prePage = pages[pages.length - 1]
    return prePage.route
  }
  return ''
}

// 跳转小程序（默认是带货文案上蝉选小程序）
export function goToolCxMiniPage(path = 'pages/index/index', appId = 'wx0de94807fae25a30') {
  console.log(gls('token'), "gls('token')")
  uni.navigateToMiniProgram({
    appId,
    path,
    envVersion: require('@/../get-version-env')(),
    extraData: {
      formCxWxapp: {
        cx_token: gls('token') ?? '',
        user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
      }
    }
  })
}

// 可配置项跳转各个页面逻辑
export function onJumpLinkPage(jump_link_mini) {
  if (jump_link_mini.includes('WxappId')) {
    wx.navigateToMiniProgram({
      appId: getQueryVariable(jump_link_mini, 'WxappId'),
      path: jump_link_mini.split('&WxappId')[0] ?? jump_link_mini,
      fail: (err) => {
        console.log(err, 'err')
      }
    })
  } else if (jump_link_mini.includes('#小程序')) {
    wx.navigateToMiniProgram({
      shortLink: jump_link_mini
    })
  } else if (/^https?.+/.test(jump_link_mini)) {
    cmmRoutes.nav2_goods_commontMore({ url: jump_link_mini })
  } else if (jump_link_mini.includes('switchTab')) {
    uni.reLaunch({
      url: jump_link_mini
    })
  } else {
    uni.navigateTo({
      url: jump_link_mini
    })
  }
}

export function getImageInfo(src) {
  return new Promise((resolve, reject) => {
    uni.getImageInfo({
      src: src,
      success: (res) => {
        resolve(res)
      },
      fail: (error) => {
        reject(error)
      }
    })
  })
}

export function objectToUrlParams(obj) {
  const params = []
  for (const key in obj) {
    // eslint-disable-next-line no-prototype-builtins
    if (obj.hasOwnProperty(key)) {
      const value = obj[key]
      params.push(encodeURIComponent(key) + '=' + encodeURIComponent(value))
    }
  }
  return params.join('&')
}

/**
 * 新增参数到URL中
 * @params url 要添加的地址
 * @params setName 增加字段名称
 * @params setVal 增加字段值
 * @params isReplaceOldField 如锅已有参数是否替换已有参数，默认不替换
 */
export function setUrlParams(url, setName, setVal, isReplaceOldField = false) {
  if (getUrlParam(url, setName)) {
    if (isReplaceOldField) {
      return urlAddParameter(url, setName, setVal)
    } else {
      return url
    }
  } else {
    return urlAddParameter(url, setName, setVal)
  }
}

export function getUrlParam(link, name) {
  const reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)')
  const s = link.split('?')[1] ?? ''
  const r = s.match(reg)
  let strValue = ''
  if (r != null) {
    strValue = unescape(r[2])
  }
  return strValue
}

// 数字转换 不需要逗号
export function formatBigNumber(n) {
  if (isNotData(n)) {
    return '-'
  }
  if (n < 0) {
    return `-${formatBigNumber(-n)}`
  }
  if (n < 10000) {
    return n
  } else if (n < 100000000) {
    const w = n / 10000
    return `${Math.round(w * 10) / 10}w`
  } else {
    const w = n / 100000000
    return `${Math.round(w * 100) / 100}亿`
  }
}
// 数字转换，空值为 0
export const formatNumEmptyZero = (num, precision = 0, separator = ',') => {
  var parts
  // 判断是否为数字
  if (!isNaN(parseFloat(num)) && isFinite(num)) {
    num = Number(num)
    // 处理小数点位数
    num = (typeof precision !== 'undefined' ? num.toFixed(precision) : num).toString()
    // 分离数字的小数部分和整数部分
    parts = num.split('.')
    // 整数部分加[separator]分隔, 借用一个著名的正则表达式
    parts[0] = parts[0].toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1' + separator)

    return parts.join('.')
  }
  return Number(0).toFixed(precision)
}

export const formatBigNum = (num, precision = 0) => {
  if (isNaN(parseFloat(num)) && !isFinite(num)) return Number(0).toFixed(precision)
  if (num < 0) {
    return `-${formatNumEmptyZero(-num, precision)}`
  }
  if (num < 100000000) {
    return formatNumEmptyZero(num, precision)
  } else {
    const w = num / 100000000
    return `${formatNumber((Math.round(w * 10) / 10).toFixed(1))}亿`
  }
}
// 正则去掉中文并返回
export function removeChinese(str) {
  if (!str) return ''
  return str.replace(/[\u4e00-\u9fa5]/g, '')
}

/**
 * 获取区间
 * @param {*} d
 * @param {*} type 1: 销量; 不填或者0
 */
export function getSection(d, type) {
  const iSwhite = store.getters['user/isWhiteUser']
  let n = do {
    if (isNotData(d)) {
      ;('-')
    } else if (parseInt(d) != d) {
      keepTwoFloat(d)
    } else {
      d
    }
  }
  if (iSwhite) {
    return getNumberShow(n)
  }
  if (isNotData(n)) {
    return '-'
  }

  if (n == 0) {
    return '0'
  }

  if (n < 0) {
    return `-${getSection(-n)}`
  }

  if (type == 1) {
    if (n >= 1000000) {
      return '100w+'
    }
  } else {
    if (n >= 100000000) {
      return '1亿+'
    }
  }

  function getStr(i, j, m) {
    let s = i * m
    if (m > 1 && i == 0) {
      s = m * 10
    }
    if (m == 1 && i == 0) {
      s = 1
    }
    return `${getNumberShow(s)}~${getNumberShow(j * m)}`
  }

  let m = 1
  while (m <= 10000000000) {
    if (n < 25 * m) return getStr(0, 25, m)

    if (n < 50 * m) return getStr(25, 50, m)

    if (n < 75 * m) return getStr(50, 75, m)

    if (n < 100 * m) return getStr(75, 100, m)

    m = m * 10
  }
}

export function getRatioSection(value, type = '0') {
  const iSwhite = store.getters['user/isWhiteUser']
  if (iSwhite) {
    return value + '%'
  }
  if (type == '0') {
    // 成交转化率
    if (value < 2.5) return '0-2.5%'
    if (value < 5) return '2.5%-5%'
    if (value < 7.5) return '5%-7.5%'
    if (value < 10) return '7.5%-10%'
  }
  if (type == '1') {
    // 处理点击率
    if (value < 5) return '0-5%'
    if (value < 10) return '5%-10%'
  }
  // 处理10%及以上公共区间
  if (value >= 30) return '30%+'
  const ranges = [
    [10, 15, '10%-15%'],
    [15, 20, '15%-20%'],
    [20, 25, '20%-25%'],
    [25, 30, '25%-30%']
  ]
  for (const [start, end, label] of ranges) {
    if (value >= start && value < end) return label
  }
  return '30%+' // 处理边界情况（如NaN）
}

// 格式化数字为K单位并添加千分位逗号
export function formatKOrM(num) {
  if (isNaN(num)) return ''
  if (num < 1000) {
    // 对于小于1000的数字，直接返回原值
    return num
  }
  // 对于大于等于1000的数字，转换为K单位并添加千分位逗号
  const kValue = Math.floor(num / 100) / 10
  return `${kValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}K`
}
