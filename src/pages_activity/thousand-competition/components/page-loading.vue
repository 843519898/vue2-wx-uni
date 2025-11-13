<template>
  <div v-if="visible" class="loading-overlay">
    <!-- 背景渐变 -->
    <div class="loading-bg"></div>

    <!-- 主loading内容 -->
    <div class="loading-content">
      <!-- 中心logo区域 -->
      <div class="logo-container">
        <div class="logo-ring">
          <div class="logo-inner">
            <div class="logo-icon">🏆</div>
          </div>
        </div>

        <!-- 旋转光环 -->
        <div class="ring-outer"></div>
        <div class="ring-middle"></div>
        <div class="ring-inner"></div>
      </div>

      <!-- 标题文字 -->
      <div class="loading-title">
        <div class="title-main">千人带货大赛</div>
        <div class="title-sub">正在为您准备精彩内容...</div>
      </div>

      <!-- 进度条 -->
      <div class="progress-container">
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: progress + '%' }"></div>
          <div class="progress-glow" :style="{ left: progress + '%' }"></div>
        </div>
        <div class="progress-text">{{ progress }}%</div>
      </div>

      <!-- 装饰粒子 -->
      <div class="particles">
        <!-- #ifdef H5 -->
        <div v-for="(particle, index) in particleStyles" :key="index" class="particle" :style="particle"></div>
        <!-- #endif -->
        <!-- #ifndef H5 -->
        <div class="particle particle-1"></div>
        <div class="particle particle-2"></div>
        <div class="particle particle-3"></div>
        <div class="particle particle-4"></div>
        <div class="particle particle-5"></div>
        <div class="particle particle-6"></div>
        <div class="particle particle-7"></div>
        <div class="particle particle-8"></div>
        <div class="particle particle-9"></div>
        <div class="particle particle-10"></div>
        <div class="particle particle-11"></div>
        <div class="particle particle-12"></div>
        <div class="particle particle-13"></div>
        <div class="particle particle-14"></div>
        <div class="particle particle-15"></div>
        <div class="particle particle-16"></div>
        <div class="particle particle-17"></div>
        <div class="particle particle-18"></div>
        <div class="particle particle-19"></div>
        <div class="particle particle-20"></div>
        <!-- #endif -->
      </div>

      <!-- 底部提示 -->
      <div class="loading-tips">
        <div class="tip-item" :class="{ active: currentTip === 0 }">💰 最高万元奖励等你来拿</div>
        <div class="tip-item" :class="{ active: currentTip === 1 }">🎯 精选好物助力带货</div>
        <div class="tip-item" :class="{ active: currentTip === 2 }">🚀 千人同台竞技</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PageLoading',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    progress: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      currentTip: 0,
      tipInterval: null
    }
  },
  computed: {
    particleStyles() {
      const styles = []
      for (let i = 0; i < 20; i++) {
        const angle = (360 / 20) * i
        const radius = 150 + (i % 5) * 20
        const delay = (i % 4) * 0.5
        const duration = 2 + (i % 3)

        // #ifdef H5
        styles.push({
          '--angle': angle + 'deg',
          '--radius': radius + 'rpx',
          '--delay': delay + 's',
          '--duration': duration + 's'
        })
        // #endif

        // #ifndef H5
        // 为小程序提供固定样式，因为不支持CSS变量
        styles.push({
          transform: `rotate(${angle}deg)`,
          animationDelay: delay + 's',
          animationDuration: duration + 's'
        })
        // #endif
      }
      return styles
    }
  },
  watch: {
    visible(newVal) {
      if (newVal) {
        this.startTipRotation()
      } else {
        this.stopTipRotation()
      }
    }
  },
  beforeDestroy() {
    this.stopTipRotation()
  },
  methods: {
    startTipRotation() {
      this.tipInterval = setInterval(() => {
        this.currentTip = (this.currentTip + 1) % 3
      }, 2000)
    },

    stopTipRotation() {
      if (this.tipInterval) {
        clearInterval(this.tipInterval)
        this.tipInterval = null
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 9999;
  display: flex;
  overflow: hidden;
  align-items: center;
  justify-content: center;
}

.loading-bg {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background: linear-gradient(135deg, #ff7849 0%, #ff5628 30%, #ff4520 70%, #e63946 100%);

  &::before {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: radial-gradient(circle at 30% 20%, rgb(255 255 255 / 10%) 0%, transparent 50%),
      radial-gradient(circle at 70% 80%, rgb(255 255 255 / 8%) 0%, transparent 50%);
    content: '';
    animation: bgShimmer 4s ease-in-out infinite alternate;
  }
}

@keyframes bgShimmer {
  0% {
    opacity: 0.5;
  }

  100% {
    opacity: 1;
  }
}

.loading-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
  text-align: center;
}

.logo-container {
  position: relative;
  width: 200rpx;
  height: 200rpx;
  margin-bottom: 60rpx;
}

.logo-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 120rpx;
  height: 120rpx;
  background: rgb(255 255 255 / 10%);
  border: 4rpx solid rgb(255 255 255 / 30%);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  animation: logoFloat 3s ease-in-out infinite;

  /* #ifdef H5 */
  backdrop-filter: blur(10rpx);

  /* #endif */
}

.logo-inner {
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  width: 80rpx;
  height: 80rpx;
  background: rgb(255 255 255 / 20%);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  animation: logoInnerPulse 2s ease-in-out infinite;
  align-items: center;
  justify-content: center;
}

.logo-icon {
  font-size: 40rpx;
  animation: iconRotate 4s linear infinite;
}

.ring-outer,
.ring-middle,
.ring-inner {
  position: absolute;
  top: 50%;
  left: 50%;
  border: 2rpx solid transparent;
  border-radius: 50%;
  animation: ringRotate 3s linear infinite;
}

.ring-outer {
  width: 180rpx;
  height: 180rpx;
  border-top-color: rgb(255 255 255 / 80%);
  border-right-color: rgb(255 255 255 / 40%);
  transform: translate(-50%, -50%);
  animation-duration: 2s;
}

.ring-middle {
  width: 150rpx;
  height: 150rpx;
  border-bottom-color: rgb(255 255 255 / 60%);
  border-left-color: rgb(255 255 255 / 30%);
  transform: translate(-50%, -50%);
  animation-duration: 3s;
  animation-direction: reverse;
}

.ring-inner {
  width: 200rpx;
  height: 200rpx;
  border-top-color: rgb(255 255 255 / 40%);
  border-bottom-color: rgb(255 255 255 / 20%);
  transform: translate(-50%, -50%);
  animation-duration: 4s;
}

@keyframes logoFloat {
  0%,
  100% {
    transform: translate(-50%, -50%) scale(1);
  }

  50% {
    transform: translate(-50%, -50%) scale(1.05);
  }
}

@keyframes logoInnerPulse {
  0%,
  100% {
    opacity: 0.8;
    transform: translate(-50%, -50%) scale(1);
  }

  50% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1.1);
  }
}

@keyframes iconRotate {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

@keyframes ringRotate {
  0% {
    transform: translate(-50%, -50%) rotate(0deg);
  }

  100% {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}

.loading-title {
  margin-bottom: 80rpx;
  animation: titleSlideIn 1s ease-out 0.5s both;
}

.title-main {
  margin-bottom: 16rpx;
  font-size: 48rpx;
  font-weight: bold;

  /* #ifndef H5 */
  color: #fff;
  text-shadow: 0 0 20rpx rgb(255 255 255 / 50%);

  /* #endif */

  /* #ifdef H5 */
  background: linear-gradient(45deg, #fff, #ffeb3b);
  background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;

  /* #endif */
}

.title-sub {
  font-size: 28rpx;
  color: rgb(255 255 255 / 80%);
  opacity: 0.9;
}

@keyframes titleSlideIn {
  0% {
    opacity: 0;
    transform: translateY(30rpx);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.progress-container {
  width: 500rpx;
  margin-bottom: 60rpx;
  animation: progressSlideIn 1s ease-out 0.8s both;
}

.progress-bar {
  position: relative;
  width: 100%;
  height: 8rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
  background: rgb(255 255 255 / 20%);
  border-radius: 4rpx;
}

.progress-fill {
  position: relative;
  height: 100%;
  background: linear-gradient(90deg, #ffeb3b, #fff, #ffeb3b);
  border-radius: 4rpx;
  transition: width 0.3s ease;

  &::after {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: linear-gradient(90deg, transparent, rgb(255 255 255 / 40%), transparent);
    content: '';
    animation: progressShimmer 2s linear infinite;
  }
}

.progress-glow {
  position: absolute;
  top: -4rpx;
  width: 16rpx;
  height: 16rpx;
  background: radial-gradient(circle, #fff, transparent);
  border-radius: 50%;
  transform: translateX(-50%);
  animation: glowPulse 1s ease-in-out infinite alternate;
  transition: left 0.3s ease;
}

@keyframes progressShimmer {
  0% {
    transform: translateX(-100%);
  }

  100% {
    transform: translateX(100%);
  }
}

@keyframes glowPulse {
  0% {
    opacity: 0.6;
    transform: translateX(-50%) scale(1);
  }

  100% {
    opacity: 1;
    transform: translateX(-50%) scale(1.2);
  }
}

@keyframes progressSlideIn {
  0% {
    opacity: 0;
    transform: translateY(20rpx);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.progress-text {
  font-size: 24rpx;
  font-weight: bold;
  color: rgb(255 255 255 / 90%);
  text-align: center;
}

.particles {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}

.particle {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 6rpx;
  height: 6rpx;
  background: rgb(255 255 255 / 80%);
  border-radius: 50%;

  /* #ifdef H5 */
  animation: particleFloat var(--duration, 3s) linear infinite;

  /* #endif */

  /* #ifndef H5 */
  animation: particleFloat 3s linear infinite;
  animation-delay: var(--delay, 0s);
  transform-origin: 0 0;

  /* #endif */

  &::before {
    position: absolute;
    top: -2rpx;
    right: -2rpx;
    bottom: -2rpx;
    left: -2rpx;
    background: radial-gradient(circle, rgb(255 255 255 / 40%), transparent);
    border-radius: 50%;
    content: '';
  }
}

@keyframes particleFloat {
  0% {
    opacity: 0;

    /* #ifdef H5 */
    transform: rotate(var(--angle, 0deg)) translateX(0) scale(0);

    /* #endif */

    /* #ifndef H5 */
    transform: rotate(0deg) translateX(0) scale(0);

    /* #endif */
  }

  10% {
    opacity: 1;

    /* #ifdef H5 */
    transform: rotate(var(--angle, 0deg)) translateX(50rpx) scale(1);

    /* #endif */

    /* #ifndef H5 */
    transform: rotate(0deg) translateX(50rpx) scale(1);

    /* #endif */
  }

  90% {
    opacity: 1;

    /* #ifdef H5 */
    transform: rotate(var(--angle, 0deg)) translateX(var(--radius, 200rpx)) scale(1);

    /* #endif */

    /* #ifndef H5 */
    transform: rotate(0deg) translateX(200rpx) scale(1);

    /* #endif */
  }

  100% {
    opacity: 0;

    /* #ifdef H5 */
    transform: rotate(var(--angle, 0deg)) translateX(var(--radius, 200rpx)) scale(0);

    /* #endif */

    /* #ifndef H5 */
    transform: rotate(0deg) translateX(200rpx) scale(0);

    /* #endif */
  }
}

.loading-tips {
  position: relative;
  height: 60rpx;
  animation: tipsSlideIn 1s ease-out 1s both;
}

.tip-item {
  position: absolute;
  top: 0;
  left: 50%;
  font-size: 26rpx;
  color: rgb(255 255 255 / 70%);
  white-space: nowrap;
  opacity: 0;
  transform: translateX(-50%);
  transition: all 0.5s ease;

  &.active {
    color: rgb(255 255 255 / 100%);
    text-shadow: 0 0 10rpx rgb(255 255 255 / 50%);
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }

  &:not(.active) {
    transform: translateX(-50%) translateY(10rpx);
  }
}

@keyframes tipsSlideIn {
  0% {
    opacity: 0;
    transform: translateY(20rpx);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 响应式适配 */
@media screen and (max-width: 375px) {
  .logo-container {
    width: 160rpx;
    height: 160rpx;
  }

  .title-main {
    font-size: 40rpx;
  }

  .progress-container {
    width: 400rpx;
  }
}

/* #ifndef H5 */

/* 小程序专用粒子动画 */
.particle {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 6rpx;
  height: 6rpx;
  background: rgb(255 255 255 / 80%);
  border-radius: 50%;
  transform-origin: 0 0;

  &::before {
    position: absolute;
    top: -2rpx;
    right: -2rpx;
    bottom: -2rpx;
    left: -2rpx;
    background: radial-gradient(circle, rgb(255 255 255 / 40%), transparent);
    border-radius: 50%;
    content: '';
  }

  /* 为不同位置的粒子创建不同的动画 */
  &.particle-1 {
    animation: particleFloat1 3s linear infinite;
    animation-delay: 0s;
  }

  &.particle-2 {
    animation: particleFloat2 3s linear infinite;
    animation-delay: 0.5s;
  }

  &.particle-3 {
    animation: particleFloat3 3s linear infinite;
    animation-delay: 1s;
  }

  &.particle-4 {
    animation: particleFloat4 3s linear infinite;
    animation-delay: 1.5s;
  }

  &.particle-5 {
    animation: particleFloat5 3s linear infinite;
    animation-delay: 0.5s;
  }

  &.particle-6 {
    animation: particleFloat6 3s linear infinite;
    animation-delay: 1s;
  }

  &.particle-7 {
    animation: particleFloat7 3s linear infinite;
    animation-delay: 1.5s;
  }

  &.particle-8 {
    animation: particleFloat8 3s linear infinite;
    animation-delay: 0s;
  }

  &.particle-9 {
    animation: particleFloat9 3s linear infinite;
    animation-delay: 0.5s;
  }

  &.particle-10 {
    animation: particleFloat10 3s linear infinite;
    animation-delay: 1s;
  }

  &.particle-11 {
    animation: particleFloat11 3s linear infinite;
    animation-delay: 1.5s;
  }

  &.particle-12 {
    animation: particleFloat12 3s linear infinite;
    animation-delay: 0s;
  }

  &.particle-13 {
    animation: particleFloat13 3s linear infinite;
    animation-delay: 0.5s;
  }

  &.particle-14 {
    animation: particleFloat14 3s linear infinite;
    animation-delay: 1s;
  }

  &.particle-15 {
    animation: particleFloat15 3s linear infinite;
    animation-delay: 1.5s;
  }

  &.particle-16 {
    animation: particleFloat16 3s linear infinite;
    animation-delay: 0s;
  }

  &.particle-17 {
    animation: particleFloat17 3s linear infinite;
    animation-delay: 0.5s;
  }

  &.particle-18 {
    animation: particleFloat18 3s linear infinite;
    animation-delay: 1s;
  }

  &.particle-19 {
    animation: particleFloat19 3s linear infinite;
    animation-delay: 1.5s;
  }

  &.particle-20 {
    animation: particleFloat20 3s linear infinite;
    animation-delay: 0s;
  }
}

@keyframes particleFloatMP {
  0% {
    opacity: 0;
    transform: translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: translateX(200rpx) scale(0);
  }
}

/* 为每个粒子创建独立的动画以保持旋转角度 */
@keyframes particleFloat1 {
  0% {
    opacity: 0;
    transform: rotate(0deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(0deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(0deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(0deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat2 {
  0% {
    opacity: 0;
    transform: rotate(18deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(18deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(18deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(18deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat3 {
  0% {
    opacity: 0;
    transform: rotate(36deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(36deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(36deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(36deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat4 {
  0% {
    opacity: 0;
    transform: rotate(54deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(54deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(54deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(54deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat5 {
  0% {
    opacity: 0;
    transform: rotate(72deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(72deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(72deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(72deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat6 {
  0% {
    opacity: 0;
    transform: rotate(90deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(90deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(90deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(90deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat7 {
  0% {
    opacity: 0;
    transform: rotate(108deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(108deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(108deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(108deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat8 {
  0% {
    opacity: 0;
    transform: rotate(126deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(126deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(126deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(126deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat9 {
  0% {
    opacity: 0;
    transform: rotate(144deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(144deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(144deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(144deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat10 {
  0% {
    opacity: 0;
    transform: rotate(162deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(162deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(162deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(162deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat11 {
  0% {
    opacity: 0;
    transform: rotate(180deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(180deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(180deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(180deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat12 {
  0% {
    opacity: 0;
    transform: rotate(198deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(198deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(198deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(198deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat13 {
  0% {
    opacity: 0;
    transform: rotate(216deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(216deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(216deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(216deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat14 {
  0% {
    opacity: 0;
    transform: rotate(234deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(234deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(234deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(234deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat15 {
  0% {
    opacity: 0;
    transform: rotate(252deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(252deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(252deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(252deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat16 {
  0% {
    opacity: 0;
    transform: rotate(270deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(270deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(270deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(270deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat17 {
  0% {
    opacity: 0;
    transform: rotate(288deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(288deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(288deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(288deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat18 {
  0% {
    opacity: 0;
    transform: rotate(306deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(306deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(306deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(306deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat19 {
  0% {
    opacity: 0;
    transform: rotate(324deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(324deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(324deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(324deg) translateX(200rpx) scale(0);
  }
}

@keyframes particleFloat20 {
  0% {
    opacity: 0;
    transform: rotate(342deg) translateX(0) scale(0);
  }

  10% {
    opacity: 1;
    transform: rotate(342deg) translateX(50rpx) scale(1);
  }

  90% {
    opacity: 1;
    transform: rotate(342deg) translateX(200rpx) scale(1);
  }

  100% {
    opacity: 0;
    transform: rotate(342deg) translateX(200rpx) scale(0);
  }
}

/* #endif */
</style>
