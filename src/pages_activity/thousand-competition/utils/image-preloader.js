// 全局缓存管理
const CACHE_KEY = 'THOUSAND_COMPETITION_PRELOAD_CACHE'
const CACHE_VERSION = '1.0.0'

/**
 * 获取应用启动时间戳（用于判断是否重新打开小程序）
 */
function getAppStartTime() {
  // 尝试从全局变量获取，如果没有则设置为当前时间
  if (!getApp().globalData.appStartTime) {
    getApp().globalData.appStartTime = Date.now()
  }
  return getApp().globalData.appStartTime
}

/**
 * 检查是否需要预加载
 * @returns {boolean} 是否需要预加载
 */
export function shouldPreload() {
  try {
    const cacheData = uni.getStorageSync(CACHE_KEY)

    if (!cacheData) {
      return true
    }

    const { version, timestamp, appStartTime } = JSON.parse(cacheData)
    const currentAppStartTime = getAppStartTime()

    // 检查版本是否匹配
    if (version !== CACHE_VERSION) {
      return true
    }

    // 检查是否重新打开了小程序
    if (appStartTime !== currentAppStartTime) {
      return true
    }

    // 检查缓存是否过期（24小时）
    const now = Date.now()
    if (now - timestamp > 24 * 60 * 60 * 1000) {
      return true
    }
    return false
  } catch (error) {
    console.error('检查预加载缓存失败:', error)
    return true
  }
}

/**
 * 设置预加载缓存
 */
export function setPreloadCache() {
  try {
    const cacheData = {
      version: CACHE_VERSION,
      timestamp: Date.now(),
      appStartTime: getAppStartTime()
    }

    uni.setStorageSync(CACHE_KEY, JSON.stringify(cacheData))
  } catch (error) {
    console.error('设置预加载缓存失败:', error)
  }
}

/**
 * 清除预加载缓存
 */
export function clearPreloadCache() {
  try {
    uni.removeStorageSync(CACHE_KEY)
  } catch (error) {
    console.error('清除预加载缓存失败:', error)
  }
}

/**
 * 预加载单张图片（支持重试机制）
 * @param {string} src 图片地址
 * @param {number} retries 重试次数，默认2次
 * @param {number} timeout 单次加载超时时间，默认3秒
 * @returns {Promise<string>} 预加载Promise
 */
export function preloadImage(src, retries = 2, timeout = 3000) {
  return new Promise((resolve, reject) => {
    if (!src) {
      reject(new Error('Image src is empty'))
      return
    }

    // 处理CDN格式的图片地址
    const processedSrc = src

    const attemptLoad = (remainingRetries) => {
      let timeoutId
      let completed = false

      const complete = (success, result) => {
        if (completed) return
        completed = true
        if (timeoutId) clearTimeout(timeoutId)

        if (success) {
          resolve(result)
        } else if (remainingRetries > 0) {
          console.warn(`图片加载失败，剩余重试次数: ${remainingRetries}, URL: ${processedSrc}`)
          setTimeout(() => attemptLoad(remainingRetries - 1), 500)
        } else {
          reject(new Error(`Failed to load image after ${retries + 1} attempts: ${processedSrc}`))
        }
      }

      // 设置超时
      timeoutId = setTimeout(() => {
        complete(false, new Error(`Image load timeout: ${processedSrc}`))
      }, timeout)

      // #ifdef H5
      const img = new Image()
      img.onload = () => complete(true, processedSrc)
      img.onerror = () => complete(false, new Error(`Failed to load image: ${processedSrc}`))
      img.src = processedSrc
      // #endif

      // #ifdef MP-WEIXIN || MP-ALIPAY || MP-BAIDU || MP-TOUTIAO || MP-QQ || APP-PLUS
      uni.getImageInfo({
        src: processedSrc,
        success: () => complete(true, processedSrc),
        fail: (error) => complete(false, error)
      })
      // #endif
    }

    attemptLoad(retries)
  })
}

/**
 * 批量预加载图片（并发控制）
 * @param {Array<string>} imageList 图片地址列表
 * @param {number} concurrency 并发数量，默认5
 * @returns {Promise<Object>} 预加载结果统计
 */
export async function preloadImages(imageList, concurrency = 5) {
  if (!imageList || imageList.length === 0) {
    return { success: 0, total: 0, failed: 0, results: [] }
  }

  const results = []
  const chunks = []

  // 将图片列表分块，控制并发数量
  for (let i = 0; i < imageList.length; i += concurrency) {
    chunks.push(imageList.slice(i, i + concurrency))
  }

  // 逐块处理图片预加载
  for (const chunk of chunks) {
    const chunkResults = await Promise.allSettled(
      chunk.map(async (src, index) => {
        try {
          const result = await preloadImage(src)
          return { success: true, url: src, result }
        } catch (error) {
          console.warn('图片预加载失败:', src, error.message)
          return { success: false, url: src, error: error.message }
        }
      })
    )

    results.push(...chunkResults.map((r) => r.value || r.reason))
  }

  const success = results.filter((r) => r.success).length
  const failed = results.length - success

  return {
    success,
    failed,
    total: imageList.length,
    percentage: Math.round((success / imageList.length) * 100),
    results
  }
}

/**
 * 活动页面关键图片预加载
 * 监听页面中关键图片的实际加载状态
 * @param {Function} onProgress 进度回调函数 (progress, currentIndex, total)
 * @returns {Promise<Object>} 预加载结果
 */
export async function preloadActivityImages(onProgress) {
  // 定义页面中需要预加载的关键图片（使用require('@cdn?hash')格式）
  const criticalImages = [
    // ===== 主页面图片 (index.vue) =====
    require('@cdn?a6e510866029'), // 分享海报
    require('@cdn?3600df182913'), // 分享图
    require('@cdn?23fb0bce7bab'), // 立即报名按钮
    require('@cdn?8c70b9ea67ab'), // 已结束按钮

    // ===== 奖项展示组件 (prize-display.vue) =====
    require('@cdn?1e0667405339'), // 奖项标题
    require('@cdn?45b8f170254c'), // 第一名奖项
    require('@cdn?262b3029aa93'), // 奖项装饰
    require('@cdn?9affe84fda67'), // 第二名奖项
    require('@cdn?c79219ee5680'), // 第三名奖项

    // ===== 全民出单奖组件 (public-prize.vue) =====
    require('@cdn?c4bb12399ea7'), // 全民出单奖标题
    require('@cdn?65c8f28fd26a'), // 全民出单奖内容

    // ===== 报名送礼组件 (signup-gift.vue) =====
    require('@cdn?c290d0141583'), // 报名送礼标题
    require('@cdn?82d469382a56'), // 礼品1
    require('@cdn?1a80f794cc87'), // 礼品2
    require('@cdn?30d5d420656e'), // 礼品3
    require('@cdn?058ac619aca7'), // 礼品4
    require('@cdn?64e8ff1c2471'), // 领取奖励按钮

    // ===== 活动商品组件 (activity-products.vue) =====
    require('@cdn?d337556bf6a8'), // 活动商品标题
    require('@cdn?80444ffb31a4'), // 查看更多商品按钮

    // ===== 参赛抖音号组件 (join-author.vue) =====
    require('@cdn?8a9b045c45b9'), // 参赛抖音号标题
    require('@cdn?2466deec218e'), // 登录后报名按钮
    require('@cdn?a0aec33dd417'), // 立即报名按钮
    require('@cdn?7766f5c96eab'), // 未登录头像
    require('@cdn?63c82a168f54'), // 登录后报名按钮2
    require('@cdn?054142a96fef'), // 第一名图标
    require('@cdn?d76d5bd0ebc7'), // 第二名图标
    require('@cdn?9b828797d293'), // 第三名图标

    // ===== 添加作者弹窗组件 (add-author-popup.vue) =====
    require('@cdn?07b70e273f76'), // 权益图标
    require('@cdn?61465eb4821f'), // 背景图

    // ===== 未登录弹窗组件 (no-login-popup.vue) =====
    require('@cdn?40046d7ecace'), // 未登录图标

    // ===== GMV排行榜组件 (gmv-ranking.vue) =====
    require('@cdn?bc5d4748dee3'), // 排行榜标题
    require('@cdn?9447823e3e9d'), // 排行榜按钮

    // ===== 双倍奖励组件 (double-reward.vue) =====
    require('@cdn?32c3de016407'), // 双倍奖励标题
    require('@cdn?9eefc8d5212a'), // 双倍奖励图1
    require('@cdn?f4b361efef58') // 双倍奖励图2
  ]

  const total = criticalImages.length
  let completed = 0

  // 使用Promise.allSettled来处理所有图片加载
  try {
    const results = await Promise.allSettled(
      criticalImages.map(async (src, index) => {
        try {
          const result = await preloadImage(src)
          completed++

          // 实时更新进度
          if (onProgress) {
            const progress = Math.round((completed / total) * 100)
            onProgress(progress, completed, total)
          }

          return { success: true, url: src, result }
        } catch (error) {
          completed++
          console.warn('图片预加载失败:', src, error.message)

          // 即使失败也要更新进度
          if (onProgress) {
            const progress = Math.round((completed / total) * 100)
            onProgress(progress, completed, total)
          }

          return { success: false, url: src, error: error.message }
        }
      })
    )

    const processedResults = results.map((r) => r.value || r.reason)
    const success = processedResults.filter((r) => r.success).length
    const failed = total - success

    const result = {
      success,
      failed,
      total,
      percentage: Math.round((success / total) * 100),
      results: processedResults
    }

    // 预加载完成后设置缓存
    setPreloadCache()

    return result
  } catch (error) {
    console.error('图片预加载过程中发生错误:', error)
    return {
      success: 0,
      failed: criticalImages.length,
      total: criticalImages.length,
      percentage: 0,
      error: error.message
    }
  }
}

/**
 * 页面加载状态管理器
 */
export class PageLoadingManager {
  constructor() {
    this.loadingStates = {
      images: false,
      data: false,
      components: false
    }
    this.callbacks = []
    this.isReady = false
  }

  /**
   * 设置加载状态
   * @param {string} type 加载类型 ('images', 'data', 'components')
   * @param {boolean} isLoaded 是否已加载
   */
  setLoadingState(type, isLoaded) {
    if (Object.prototype.hasOwnProperty.call(this.loadingStates, type)) {
      this.loadingStates[type] = isLoaded
      this.checkAllReady()
    }
  }

  /**
   * 检查所有资源是否已准备就绪
   */
  checkAllReady() {
    const allReady = Object.values(this.loadingStates).every((state) => state === true)

    if (allReady && !this.isReady) {
      this.isReady = true
      this.callbacks.forEach((callback) => {
        try {
          callback()
        } catch (error) {
          console.error('页面就绪回调执行错误:', error)
        }
      })
    }
  }

  /**
   * 注册页面就绪回调
   * @param {Function} callback 回调函数
   */
  onReady(callback) {
    if (this.isReady) {
      callback()
    } else {
      this.callbacks.push(callback)
    }
  }

  /**
   * 重置加载状态
   */
  reset() {
    this.loadingStates = {
      images: false,
      data: false,
      components: false
    }
    this.callbacks = []
    this.isReady = false
  }

  /**
   * 获取当前加载进度
   * @returns {Object} 加载进度信息
   */
  getProgress() {
    const states = Object.values(this.loadingStates)
    const completed = states.filter((state) => state === true).length
    const total = states.length

    return {
      completed,
      total,
      percentage: Math.round((completed / total) * 100),
      isReady: this.isReady
    }
  }
}

/**
 * 创建页面加载管理器实例
 * @returns {PageLoadingManager} 加载管理器实例
 */
export function createLoadingManager() {
  return new PageLoadingManager()
}

/**
 * 智能预加载策略
 * 根据网络状态和设备性能调整预加载行为
 * @param {Array<string>} images 图片列表
 * @param {Object} options 配置选项
 * @returns {Promise<Object>} 预加载结果
 */
export async function smartPreload(images, options = {}) {
  const defaultOptions = {
    maxConcurrency: 3, // 默认并发数
    timeout: 5000, // 默认超时时间
    retries: 2, // 默认重试次数
    minSuccessRate: 60, // 最低成功率（百分比）
    enableFallback: true // 启用降级策略
  }

  const config = { ...defaultOptions, ...options }

  try {
    // 首先尝试正常预加载
    const result = await preloadImages(images, config.maxConcurrency)

    // 如果成功率太低，尝试降级策略
    if (result.percentage < config.minSuccessRate && config.enableFallback) {
      console.warn(`图片预加载成功率过低(${result.percentage}%)，启用降级策略`)

      // 降级策略：只加载最关键的图片
      const criticalImages = images.slice(0, Math.min(10, images.length))
      const fallbackResult = await preloadImages(criticalImages, 2)

      return {
        ...fallbackResult,
        fallback: true,
        originalResult: result
      }
    }

    return result
  } catch (error) {
    console.error('智能预加载失败:', error)
    return {
      success: 0,
      failed: images.length,
      total: images.length,
      percentage: 0,
      error: error.message
    }
  }
}
