import { debounce, throttle } from '@/utils/tools'
import { mergeDeepWithKey } from 'ramda'
import { trackEvent } from '@/common/event'

// 卡片出现的比例
const VISIBLE_RATIO = 0.7
// 定时检测缓冲区的间隔
const DETECT_MAP_INTERVAL = 2000
// 滚动时防抖检测缓冲区的间隔
const SCROLL_INTERVAL = 1500
// 卡片停留的时间 单位 毫秒，不能大于 `SCROLL_INTERVAL`
const STAY_TIME = 1500

// 视口高度 TODO
const viewHeight = 375

function devLog(info) {
  // ;['dev', 'test'].includes(ENV) && console.log(info)
}

export class TrackExposure {
  constructor(option) {
    this.initOption(option)
    // window.addEventListener('scroll', this._onScroll)
  }
  trackBack = null
  option = {
    category: '为你推荐',
    // 卡片出现的比例
    visibleRatio: VISIBLE_RATIO,
    // 卡片停留的时间 单位 秒
    stayTime: STAY_TIME,
    // 定时检测缓冲区的间隔
    detectMapInterval: DETECT_MAP_INTERVAL,
    // 滚动时防抖检测缓冲区的间隔
    scrollInterval: SCROLL_INTERVAL,
    // 检测的模板，可以是 Element| string
    observerTarget: null,
    // 唯一Key
    keyItem: null,
    debugOption: {
      onlySuccess: false,
      onlyFail: false,
      printAll: true
    },
    // 获取埋点更多信息
    trackInfo: () => ({})
  }

  // IntersectionObserver的实例
  observer = null
  // 滚动事件的回调
  _fnSet = new Set()
  // 滚动合成事件
  _onScroll = () => {
    if (this.timer) {
      clearTimeout(this.timer)
      this.timer = null
    }
    this._fnSet?.forEach((fn) => fn())
  }

  // 已进入视口，等待检测的Map
  static waitingDetectMap = new Map()
  // 所有出现在视口的元素集合
  static visibleSet = new WeakSet()
  // 已追踪曝光，但是还留在视口（不防止重复追踪）
  static sentVisibleSet = new WeakSet()
  // 已进入视口，经过检测不合符追踪条件的Map
  static unReachedVisibleMap = new Map()

  timer = null

  initOption(option) {
    this.option = mergeDeepWithKey(
      function (k, lVal, rVal) {
        return rVal == null ? lVal : rVal
      },
      this.option,
      option
    )

    if (
      typeof this.option.debugOption.onlySuccess === 'boolean' ||
      typeof this.option.debugOption.onlyFail === 'boolean'
    ) {
      if (!!this.option.debugOption.onlyFail && !!this.option.debugOption.onlySuccess) {
        this.option.debugOption.printAll = true
      } else {
        this.option.debugOption.printAll = false
      }
    } else {
      this.option.debugOption.printAll = true
    }
  }

  trackExposure() {
    const callback = (entry) => {
      // entry.time               // 触发的时间
      // entry.rootBounds         // 根元素的位置矩形，这种情况下为视窗位置
      // entry.boundingClientRect // 被观察者的位置矩形
      // entry.intersectionRect   // 重叠区域的位置矩形
      // entry.intersectionRatio  // 重叠区域占被观察者面积的比例（被观察者不是矩形时也按照矩形计算）
      // entry.target             // 被观察者
      const { target, isIntersecting, intersectionRatio } = entry

      if (intersectionRatio <= 0) {
        TrackExposure.visibleSet.delete(this.option.keyItem)
        TrackExposure.sentVisibleSet.delete(this.option.keyItem)
      }

      if (intersectionRatio > 0) {
        TrackExposure.visibleSet.add(this.option.keyItem)
        TrackExposure.waitingDetectMap.set(this.option.keyItem, [target, Date.now()])
        this.onAddExposureBufferMap()
      }
    }
    this.observer = this.option.observerInstance
    this.observer.relativeToViewport({ bottom: 0, left: 0 }).observe(this.option.observerTarget, callback)
    return this.observer
  }

  // observe() {
  //   const target = this.option.observerTarget
  //   this.observer.observe(target)
  // }

  track() {
    this.trackExposure()
  }

  dispose() {
    TrackExposure.unReachedVisibleMap.clear()
    TrackExposure.waitingDetectMap.clear()
    // window.removeEventListener('scroll', this._onScroll)
    this.disconnect()
  }
  disconnect() {
    this.observer?.disconnect()
  }

  // 计算卡片进入可视区域的比例
  isVisibleEnough(el) {
    return true

    // const rect = el.getBoundingClientRect()
    // // 70是header的高度
    // return rect.y >= 70 && (viewHeight - rect.y) / rect.height >= this.option.visibleRatio
  }

  // 计算卡片停留时间
  isStayTimeEnough(time, stayTime) {
    return true
    // return stayTime >= this.option.stayTime
  }

  // 如果卡片是可见的，并且不是已发送曝光，但是还留在视区的卡片，那么就可以统计
  canTrack(item) {
    return TrackExposure.visibleSet.has(item) && !TrackExposure.sentVisibleSet.has(item)
  }

  static logItemInfo(el, item, stayTime) {
    item && devLog(item.title)
    el && devLog(el)
    stayTime && devLog(`卡片停留时间:${stayTime}`)
  }

  _onAddExposureBufferMap() {
    // 从exposureBufferMap取出所有进入可见视野的卡片
    const trackSet = new Set()
    for (const [item, [el, time]] of TrackExposure.waitingDetectMap.entries()) {
      if (this.canTrack(item)) {
        devLog('===========begin===========')

        let shouldTrack = true
        if (!this.isVisibleEnough(el)) {
          shouldTrack = false
          this.option.debugOption.onlyFail && devLog('======未满足统计条件-可见度不足=======')
        }
        const stayTime = Date.now() - time
        if (!this.isStayTimeEnough(time, stayTime)) {
          shouldTrack = false
          this.option.debugOption.onlyFail && devLog('======未满足统计条件-浏览时间不足=======')
        }
        if (shouldTrack) {
          this.option.debugOption.onlySuccess && devLog('======满足统计条件-发送=======')
          this.option.debugOption.onlySuccess && TrackExposure.logItemInfo(el, item)
          this.option.debugOption.onlySuccess && TrackExposure.sentVisibleSet.add(item)
          trackSet.add(item)
        } else {
          // 不满足可视区域的比例，放入 `notEnoughMap` 中，滚动时检查统计条件是否满足
          TrackExposure.unReachedVisibleMap.set(item, [el, time])
        }

        // TrackExposure.logItemInfo(el, item, stayTime)
        devLog('===========end===========')
      }
    }

    this.trackEvent(trackSet)

    // 清空 `exposureBufferMap`
    TrackExposure.waitingDetectMap.clear()
    devLog(`进入视野但是还没有发送的还有${TrackExposure.unReachedVisibleMap.size}个`)
    if (TrackExposure.unReachedVisibleMap.size) {
      this._fnSet.add(this.intervalCheckThrottle)
      this.timer = setTimeout(this.intervalCheckThrottle, this.option.stayTime)
    }
  }

  onAddExposureBufferMap = throttle(this._onAddExposureBufferMap.bind(this), SCROLL_INTERVAL)

  _intervalCheckThrottle() {
    const trackSet = new Set()

    for (const [item, [el, time]] of TrackExposure.unReachedVisibleMap.entries()) {
      if (!TrackExposure.visibleSet.has(item)) {
        this.option.debugOption.onlyFail && devLog('======未满足发送-不可见=======')
        this.option.debugOption.onlyFail && TrackExposure.logItemInfo(el, item)
        TrackExposure.unReachedVisibleMap.delete(item)
        continue
      }

      let shouldTrack = true
      if (!this.isVisibleEnough(el)) {
        shouldTrack = false
        this.option.debugOption.onlyFail && devLog('======未满足统计条件-可见度不足=======')
      }
      const stayTime = Date.now() - time
      if (!this.isStayTimeEnough(time, stayTime)) {
        shouldTrack = false
        this.option.debugOption.onlyFail && devLog('======未满足统计条件-浏览时间不足=======')
      }
      if (shouldTrack) {
        this.option.debugOption.onlySuccess && devLog('======满足统计条件-发送=======')
        this.option.debugOption.onlySuccess && TrackExposure.logItemInfo(el, item)
        TrackExposure.unReachedVisibleMap.delete(item)
        trackSet.add(item)
      } else {
        // 不满足可视区域的比例，不处理，等待进入下一轮
        continue
      }
    }
    devLog(`经过一轮处理，进入视野但是还没有发送的还有${TrackExposure.unReachedVisibleMap.size}个`)

    this.trackEvent(trackSet)

    if (TrackExposure.unReachedVisibleMap.size <= 0) {
      this._fnSet.delete(this.intervalCheckThrottle)
    } else {
      this.timer = setTimeout(this.intervalCheckThrottle, this.option.stayTime)
    }
  }

  trackEvent(set) {
    if (!set?.size) {
      return
    }
    const list = [...set]
    this.option?.trackEvent?.(list)
  }

  intervalCheckThrottle = debounce(this._intervalCheckThrottle.bind(this), SCROLL_INTERVAL)
}
