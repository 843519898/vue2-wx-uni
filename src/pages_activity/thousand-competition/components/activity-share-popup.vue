<template>
  <view>
    <!-- 分享弹窗 -->
    <u-popup
      :show="visible"
      mode="bottom"
      bg-color="transparent"
      :round="20"
      :duration="0"
      :safe-area-inset-bottom="false"
      @close="handleClose"
    >
      <view class="popup-content">
        <!-- 海报区域 -->
        <view class="poster-container">
          <img class="poster-image" :src="posterUrl" />
        </view>
        <!-- 分享标题 -->
        <view class="bg-#fff w-full flex flex-col rounded-t-32">
          <view class="share-title flex items-center justify-between">
            <text>分享至:</text>
            <image
              :src="require('@cdn?7d76bf75766e')"
              mode="aspectFit"
              class="w-32 h-32 mb-20"
              @click="handleClose"
            />
          </view>
          <!-- 分享选项 -->
          <view class="share-options">
            <view class="share-item" @tap="handleSavePoster">
              <image class="share-icon" :src="saveIcon" mode="aspectFit" />
              <text class="share-text">保存海报</text>
            </view>
            <!-- 使用button标签来实现分享功能，避免u-button的样式问题 -->
            <button class="share-item share-native-button" open-type="share">
              <image class="share-icon" :src="wechatIcon" mode="aspectFit" />
              <text class="share-text">微信好友</text>
            </button>
          </view>
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script>
export default {
  name: 'ActivitySharePopup',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    posterUrl: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      saveIcon: require('@cdn?cccd8b78fa17'),
      wechatIcon: require('@cdn?4fa841a3da97'),
      guideImage: require('@cdn?6db82b9fde66') // 引导图片
    }
  },
  methods: {
    handleClose() {
      this.$emit('close')
    },
    handleSavePoster() {
      this.$emit('save-poster')
    }
  }
}
</script>

<style lang="scss" scoped>
.popup-content {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.poster-container {
  display: flex;
  width: 100%;
  height: 960rpx;
  margin-bottom: 30rpx;
  background: transparent;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.poster-image {
  width: 622rpx;
  height: 100%;
}

.share-title {
  padding: 40rpx 32rpx 32rpx;
  font-size: 32rpx;
  font-weight: 500;
  color: #000;
  text-align: left;
}

.share-options {
  display: flex;
  justify-content: space-around;
  padding: 0 20rpx 64rpx;
}

.share-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20rpx;
  padding: 10rpx;
  border-radius: 12rpx;
  transition: all 0.2s ease;
}

.share-native-button {
  display: flex;
  width: auto;
  height: auto;
  min-height: auto;
  padding: 10rpx;
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
  line-height: normal;
  color: inherit;
  text-align: center;
  background: transparent;
  background-color: transparent;
  border: none;
  border-radius: 12rpx;
  outline: none;
  box-shadow: none;
  transition: all 0.2s ease;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20rpx;
}

.share-native-button::after {
  display: none;
  background: none;
  border: none;
}

.share-native-button::before {
  display: none;
  background: none;
  border: none;
}

/* 禁用原生button的所有交互状态效果 */
.share-native-button:hover,
.share-native-button:active,
.share-native-button:focus {
  background: transparent !important;
  background-color: transparent !important;
  border: none !important;
  opacity: 1 !important;
  filter: none !important;
  transform: none !important;
  box-shadow: none !important;
}

.share-native-button,
.share-native-button * {
  -webkit-tap-highlight-color: transparent !important;
  -webkit-touch-callout: none !important;
  user-select: none !important;
}

.share-icon {
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
}

.share-text {
  font-size: 26rpx;
  font-weight: 400;
  color: #666;
}

.guide-popup {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100vw;
  height: 100vh;
}

.guide-image {
  width: 100%;
  height: 100%;
}
</style>
