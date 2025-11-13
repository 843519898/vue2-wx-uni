import { gls, sls } from './storage'

/**
 * 生成设备指纹
 * 基于设备特征、浏览器信息等生成稳定的设备ID
 */
export function generateDeviceFingerprint() {
  try {
    // 获取系统信息
    const systemInfo = uni.getSystemInfoSync()

    // 构建设备特征字符串
    const deviceFeatures = [
      // 系统信息
      systemInfo.platform || 'unknown', // 操作系统平台
      systemInfo.system || 'unknown', // 操作系统版本
      systemInfo.model || 'unknown', // 设备型号
      systemInfo.brand || 'unknown', // 设备品牌
      systemInfo.pixelRatio || 1, // 设备像素比
      systemInfo.screenWidth || 0, // 屏幕宽度
      systemInfo.screenHeight || 0, // 屏幕高度
      systemInfo.windowWidth || 0, // 窗口宽度
      systemInfo.windowHeight || 0, // 窗口高度
      systemInfo.language || 'unknown', // 系统语言
      systemInfo.version || 'unknown', // 微信版本
      systemInfo.SDKVersion || 'unknown', // 基础库版本

      // 时间戳（用于区分不同安装）
      Math.floor(Date.now() / (1000 * 60 * 60 * 24)) // 按天计算的时间戳
    ].join('|')

    // 生成简单的哈希值
    let hash = 0
    for (let i = 0; i < deviceFeatures.length; i++) {
      const char = deviceFeatures.charCodeAt(i)
      hash = (hash << 5) - hash + char
      hash = hash & hash // 转换为32位整数
    }

    // 确保为正数
    const deviceId = Math.abs(hash).toString()

    return deviceId
  } catch (error) {
    console.error('生成设备指纹失败:', error)
    // 降级方案：使用时间戳 + 随机数
    return 'fallback_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
  }
}

/**
 * 获取或生成设备ID
 * 优先从本地存储获取，如果不存在则生成新的
 */
export function getOrCreateDeviceId() {
  const storageKey = 'device_fingerprint'

  // 尝试从本地存储获取
  let deviceId = gls(storageKey)

  if (!deviceId) {
    // 生成新的设备ID
    deviceId = generateDeviceFingerprint()
    // 存储到本地
    sls(storageKey, deviceId)
  }

  return deviceId
}

/**
 * 获取当前设备ID（兼容原有接口）
 */
export function getDeviceId() {
  return getOrCreateDeviceId()
}

/**
 * 初始化设备指纹
 */
export function initDeviceFingerprint() {
  // 初始化时生成设备ID
  getOrCreateDeviceId()
}
