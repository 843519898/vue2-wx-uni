<template>
  <view>
    <u-popup :show="show" round="32rpx" mode="bottom" @close="onClose">
      <view class="popup-container">
        <view class="close-btn" @click="onClose">
          <u--image :src="require('@cdn?598aa3a1a203')" width="40rpx" height="40rpx"></u--image>
        </view>
        <view class="title">抖音号授权成功</view>
        <view class="auth-progress">
          <view class="author-avatar">
            <u-avatar :src="author_avatar" size="48"></u-avatar>
          </view>
          <img src="@cdn?c6b554582996" class="arrow-icon" />
          <view class="progress-list">
            <view v-for="(item, index) in progressItems" :key="index" class="progress-item">
              <u--image
                :src="require('@cdn?25820277acdb')"
                width="32rpx"
                height="32rpx"
                class="check-icon"
              ></u--image>
              <text class="progress-text">{{ item }}</text>
            </view>
          </view>
        </view>
        <view class="product-detection">
          <view class="detection-content">
            <view class="product-info">
              <view class="product-image">
                <u--image
                  v-if="!loadStatus && highCommissionItem"
                  :src="highCommissionItem.cover"
                  width="100rpx"
                  height="100rpx"
                  mode="aspectFill"
                ></u--image>
                <view v-else-if="loadStatus" class="loading-image-container">
                  <u-loading-icon color="#ff7752" size="24"></u-loading-icon>
                </view>
                <u--image
                  v-else
                  :src="require('@cdn?cdd950a6b007')"
                  width="100rpx"
                  height="100rpx"
                  mode="aspectFill"
                ></u--image>
              </view>
              <view class="product-details">
                <text class="detection-status">
                  <template v-if="loadStatus">
                    低佣商品检测中
                    <text class="loading-dots">...</text>
                  </template>
                  <template v-else-if="highCommissionItem">商品检测完成</template>
                  <template v-else>低佣商品检测中...</template>
                </text>
                <view class="commission-info">
                  <text class="commission-label">预计可提佣金</text>
                  <text class="commission-value">
                    <template v-if="loadStatus">
                      <text class="loading-percentage">?%</text>
                    </template>
                    <template v-else>{{ highCommissionRatio }}%</template>
                  </text>
                </view>
              </view>
            </view>
            <view class="upgrade-btn" @click="onUpgrade">
              <text class="upgrade-text">一键升级</text>
            </view>
          </view>
        </view>
        <view class="divider"></view>
        <view class="service-section">
          <view class="qr-code">
            <u--image :src="require('@cdn?4e14688917fa')" width="128rpx" height="128rpx"></u--image>
          </view>
          <view class="service-text">
            <text class="service-label">扫码添加客服，</text>
            <text class="service-highlight">加入</text>
            <text class="service-emphasis">选品带货爆单交流群</text>
          </view>
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script>
import { getStoreMergeList } from '@/services/module/store.js'
import { trackEvent, reportWxEvent } from '@/common/event'

export default {
  props: {
    parentPage: {
      type: Number,
      required: false
    }
  },
  data() {
    return {
      show: false,
      author_name: '',
      author_avatar: '',
      highCommissionItem: null,
      loadStatus: false,
      // 进度项列表
      progressItems: [
        '低佣商品检测中',
        '商品分析正在生成中',
        '近90天的订单数据正在同步中',
        '收益数据正在更新中',
        '完成后会通过"蝉选"服务号进行通知'
      ]
    }
  },
  computed: {
    highCommissionRatio() {
      if (this.highCommissionItem) {
        return this.highCommissionItem?.activity_cos_ratio
      }
      return 12
    }
  },
  methods: {
    onClose() {
      this.show = false
    },
    open({ author_name, author_avatar }) {
      this.show = true
      reportWxEvent('AuthorizedTiktokNumberSuccess')
      trackEvent('AuthorizedTiktokNumberSuccess', 'View', '', '', {
        parentPage: this.parentPage
      })
      this.author_name = author_name || ''
      this.author_avatar = author_avatar || 'https://cdn-static.chanmama.com/sub-module/static-file/3/d/f73ce01d5e'
      this.getListApi()
    },
    async getListApi() {
      try {
        this.loadStatus = true
        const {
          data: { data }
        } = await getStoreMergeList({
          access_id: [],
          search_str: '',
          is_replaceable: 2,
          need_updated_data: true,
          size: 20,
          page: 1
        })
        this.highCommissionItem = data.list.length > 0 ? data.list[0] : null
        this.loadStatus = false
      } catch (e) {
        console.log(e)
      }
    },
    onUpgrade() {
      this.show = false
      uni.navigateTo({ url: '/pagesA/displayWindow/newIndex?isAllSelectGoods=true&isSubmit=1' })
    }
  }
}
</script>

<style lang="scss" scoped>
/* 弹窗容器 */
.popup-container {
  position: relative;
  width: 100%;
  max-width: 750rpx;
  padding: 48rpx 32rpx;
  margin: 0 auto;
  background: #fff;
  border-radius: 32rpx;
  box-sizing: border-box;
}

/* 关闭按钮 */
.close-btn {
  position: absolute;
  top: 32rpx;
  right: 32rpx;
  display: flex;
  width: 40rpx;
  height: 40rpx;
  align-items: center;
  justify-content: center;
}

/* 标题 */
.title {
  margin-bottom: 48rpx;
  font-size: 32rpx;
  font-weight: 500;
  color: #1d2129;
  text-align: center;
}

/* 授权进度区域 */
.auth-progress {
  display: flex;
  align-items: center;
  margin-bottom: 48rpx;
}

.author-avatar {
  position: relative;
  display: flex;
  width: 104rpx;
  height: 104rpx;
  padding: 2rpx;
  margin-right: 22rpx;
  background: #fff;
  border: 2rpx solid #ff9275;
  border-radius: 50%;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}

.author-avatar::before {
  position: absolute;
  top: -6rpx;
  right: -6rpx;
  bottom: -6rpx;
  left: -6rpx;
  z-index: 1;
  border: 4rpx solid #fff2e9;
  border-radius: 50%;
  content: '';
}

.arrow-icon {
  width: 48rpx;
  height: 48rpx;
  margin-right: 32rpx;
  flex-shrink: 0;
}

.progress-list {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.progress-item {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;

  &:last-child {
    margin-bottom: 0;
  }
}

.check-icon {
  margin-right: 8rpx;
  flex-shrink: 0;
}

.progress-text {
  font-size: 22rpx;
  line-height: 1.4;
  color: #4e5969;
}

/* 商品检测区域 */
.product-detection {
  padding: 32rpx 24rpx;
  margin-bottom: 48rpx;
  background: linear-gradient(90deg, #ffedf1 0%, #fff3e6 100%);
  border: 1rpx solid #fee0df;
  border-radius: 24rpx;
}

.detection-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.product-info {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}

.product-image {
  width: 100rpx;
  height: 100rpx;
  margin-right: 24rpx;
  overflow: hidden;
  border-radius: 16rpx;
  flex-shrink: 0;
}

.loading-image-container {
  display: flex;
  width: 100rpx;
  height: 100rpx;
  background: #f5f5f5;
  border-radius: 16rpx;
  align-items: center;
  justify-content: center;
}

.product-details {
  flex: 1;
  min-width: 0;
}

.detection-status {
  display: block;
  margin-bottom: 8rpx;
  font-size: 24rpx;
  font-weight: 500;
  color: #86909c;
}

.commission-info {
  display: flex;
  align-items: baseline;
}

.commission-label {
  margin-right: 8rpx;
  font-size: 28rpx;
  font-weight: 500;
  color: #1d2129;
}

.commission-value {
  font-size: 40rpx;
  font-weight: 600;
  color: #ff5628;
}

.upgrade-btn {
  display: flex;
  padding: 16rpx 32rpx;
  margin-left: 24rpx;
  background: linear-gradient(135deg, #ff8000 0%, #ff4a6e 100%);
  border-radius: 80rpx;
  box-shadow: 0 4rpx 12rpx rgb(255 74 110 / 30%);
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.upgrade-text {
  font-size: 28rpx;
  font-weight: 600;
  color: #fff;
}

/* 分割线 */
.divider {
  width: 100%;
  height: 1rpx;
  margin-bottom: 48rpx;
  background: #e5e6eb;
}

/* 客服区域 */
.service-section {
  text-align: center;
}

.qr-code {
  width: 128rpx;
  height: 128rpx;
  margin: 0 auto 24rpx;
}

.service-text {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
}

.service-label {
  font-size: 24rpx;
  color: #86909c;
}

.service-highlight {
  font-size: 24rpx;
  color: #86909c;
}

.service-emphasis {
  font-size: 24rpx;
  font-weight: 500;
  color: #f53f3f;
}

/* Loading动画效果 */
.loading-dots {
  animation: blink 1.5s ease-in-out infinite;
}

.loading-percentage {
  color: #ff7752;
  animation: pulse 1.2s ease-in-out infinite;
}

@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.3;
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }

  50% {
    opacity: 0.7;
    transform: scale(1.05);
  }
}
</style>
