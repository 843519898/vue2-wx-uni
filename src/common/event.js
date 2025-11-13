import { postEvent } from '@/common/cmm-trace'
import { isRelease } from '@/utils/env'

export function trackEvent(category = '', action = '', opt_label = '', opt_value = '', ext = {}, platform) {
  try {
    postEvent('baidu_event', { category, action, opt_label, opt_value, ext: JSON.stringify(ext), platform }).catch(
      (e) => {
        console.error(e)
      }
    )
  } catch (e) {
    console.log(e)
  }
}

let canIUseReportEvent = null
/**
 * 微信埋点
 * @param {string} eventId 在 mp 实验系统中设置的事件英文名
 * @param {object} data 可被 JSON.stringify 的对象，将一起上报至系统
 * @returns {void}
 */
export function reportWxEvent(eventId, data) {
  try {
    const normalizedData = normalizeData(data)
    if (!isRelease) {
      console.warn('测试环境不发送埋点信息')
      console.warn(eventId)
      console.warn(normalizedData)
      return
    }
    // #ifdef MP-WEIXIN
    if (canIUseReportEvent === null) {
      canIUseReportEvent = wx.canIUse('reportEvent')
      console.log(`canIUseReportEvent:${canIUseReportEvent}`)
    }

    if (!canIUseReportEvent) {
      console.log('该版本小程序无法使用微信埋点')
      return
    }
    wx.reportEvent(eventId, normalizedData)
    // #endif
  } catch (e) {
    console.log('微信埋点报错：')
    console.log(e)
  }
}

function normalizeData(data) {
  if (!data) {
    return undefined
  } else {
    if (typeof data !== 'object') {
      return {
        info: data
      }
    } else {
      return data
    }
  }
}
