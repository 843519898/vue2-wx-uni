<template>
  <div class="skeleton-container">
    <!-- 顶部商品图片区域骨架 -->
    <div class="skeleton-image-container">
      <div class="skeleton-image animate-pulse"></div>
      <!-- 指示点 -->
      <div class="indicator-dots">
        <div class="dot active"></div>
        <div class="dot"></div>
        <div class="dot"></div>
      </div>
    </div>

    <!-- 商品信息区域骨架 -->
    <div class="skeleton-info-container">
      <!-- 商品标题 -->
      <div class="skeleton-title-container">
        <div class="skeleton-title animate-pulse"></div>
        <div class="skeleton-title short animate-pulse"></div>
      </div>

      <!-- 价格和佣金信息 -->
      <div class="skeleton-price-container">
        <div class="skeleton-price animate-pulse"></div>
        <div class="skeleton-commission animate-pulse"></div>
      </div>

      <!-- 销量信息 -->
      <div class="skeleton-sales-container">
        <div class="skeleton-sales animate-pulse"></div>
      </div>

      <!-- 标签栏 -->
      <div class="skeleton-tags-container">
        <div class="skeleton-tag animate-pulse"></div>
        <div class="skeleton-tag animate-pulse"></div>
        <div class="skeleton-tag animate-pulse"></div>
      </div>
    </div>

    <!-- 更多信息区域骨架 -->
    <div class="skeleton-more-container">
      <div class="skeleton-section-title animate-pulse"></div>
      <div class="skeleton-card animate-pulse"></div>
      <div class="skeleton-card animate-pulse"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DetailSkeleton'
}
</script>

<style scoped>
.skeleton-container {
  width: 100%;
  background-color: #f3f3f3;
}

.skeleton-image-container {
  position: relative;
  width: 100%;
  height: 750rpx;
  background-color: #fff;
}

.skeleton-image {
  width: 100%;
  height: 100%;
  background-color: #e0e0e0;
}

.indicator-dots {
  position: absolute;
  right: 0;
  bottom: 20rpx;
  left: 0;
  display: flex;
  justify-content: center;
  gap: 10rpx;
}

.dot {
  width: 12rpx;
  height: 12rpx;
  background-color: rgb(255 255 255 / 50%);
  border-radius: 50%;
}

.dot.active {
  width: 24rpx;
  background-color: #fff;
  border-radius: 6rpx;
}

.skeleton-info-container {
  padding: 30rpx;
  margin-bottom: 20rpx;
  background-color: #fff;
}

.skeleton-title-container {
  margin-bottom: 24rpx;
}

.skeleton-title {
  height: 40rpx;
  margin-bottom: 16rpx;
  background-color: #e0e0e0;
  border-radius: 4rpx;
}

.skeleton-title.short {
  width: 70%;
}

.skeleton-price-container {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.skeleton-price {
  width: 160rpx;
  height: 50rpx;
  margin-right: 20rpx;
  background-color: #e0e0e0;
  border-radius: 4rpx;
}

.skeleton-commission {
  width: 200rpx;
  height: 36rpx;
  background-color: #e0e0e0;
  border-radius: 4rpx;
}

.skeleton-sales-container {
  margin-bottom: 20rpx;
}

.skeleton-sales {
  width: 240rpx;
  height: 32rpx;
  background-color: #e0e0e0;
  border-radius: 4rpx;
}

.skeleton-tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.skeleton-tag {
  width: 140rpx;
  height: 48rpx;
  background-color: #e0e0e0;
  border-radius: 24rpx;
}

.skeleton-more-container {
  padding: 30rpx;
  background-color: #fff;
}

.skeleton-section-title {
  width: 200rpx;
  height: 40rpx;
  margin-bottom: 24rpx;
  background-color: #e0e0e0;
  border-radius: 4rpx;
}

.skeleton-card {
  height: 180rpx;
  margin-bottom: 20rpx;
  background-color: #e0e0e0;
  border-radius: 8rpx;
}

/* 脉冲动画 */
.animate-pulse {
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.6;
  }
}
</style>
