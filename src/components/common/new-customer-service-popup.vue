<template>
  <div class="pop-box">
    <u-popup
      :show="show"
      mode="center"
      :round="16"
      overlay
      :z-index="90079"
      :closeable="true"
      :overlay-style="{ zIndex: 90075 }"
      @close="onClose"
    >
      <view class="pages flex align-items-center justify-content-center flex-direction-column" :style="{ width }">
        <template v-if="waiterData.title">
          <view class="fs36 font-weight-500 pl24 pr24">{{ waiterData.title }}</view>
          <view class="fs24 c86909C mt16 mb24">{{ waiterData.desc }}</view>
          <u-image class="img" :src="waiterData.img" alt="" width="320rpx" height="320rpx"></u-image>
          <image
            :src="require('@cdn?b2b37785d944')"
            class="absolute"
            style="right: 0; bottom: 0; z-index: -1; width: 292rpx; height: 244rpx"
          />
        </template>
        <template v-else>
          <u-image class="mt34 img" :src="waiterData.img" alt="" width="250rpx" height="250rpx"></u-image>
          <view class="fs28 mt30 text-align-center">
            <text>{{ waiterData.desc }}</text>
          </view>
        </template>
        <view v-if="errMsg" class="error-message">
          <u-icon name="warning" color="#FF5628" size="28"></u-icon>
          <text>{{ errMsg }}</text>
        </view>
        <div class="mt-20 text-26">微信扫码联系专属客服</div>
        <!-- <view class="customer-service" @click="onOpenCustomerService">
          <view class="service-inner flex align-items-center justify-content-center">
            <text class="service-text">联系专属客服</text>
          </view>
        </view> -->
        <div
          v-if="!isInMiniProgram"
          class="flex-center py-18 text-26 c-#fff font-500 bg-#FF5628 rounded-40 mt-20"
          style="width: 88%"
          @click="saveQrCode"
        >
          保存二维码
        </div>
        <!-- <view class="image-close" @click="onClose"></view> -->
      </view>
    </u-popup>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import Vue from 'vue'
import { onSaveNetworkImage } from '@/utils/tools'
import { trackEvent } from '@/common/event'
import { openServiceWeb } from '@/utils/js-bridge'
import { platformEnum } from '@/store/modules/platform'

export default {
  name: 'CustomerServicePopup',
  data() {
    return {
      show: false,
      waiterData: {},
      errMsg: '',
      isInMiniProgram: Vue.prototype.isInMiniProgram
    }
  },
  computed: {
    ...mapState({
      currentPlatform: (state) => state.platform.currentPlatform || 'douyin'
    }),
    width() {
      return '70vw'
    },
    height() {
      return '50vh'
    }
  },
  methods: {
    onOpen(obj) {
      this.waiterData = obj ?? {
        title: '',
        img: require('@cdn?0c1b6d67610d'),
        desc: '长按二维码联系专属微信客服'
      }
      this.show = true
      this.errMsg = obj?.errMsg || ''
      if (obj?.track) {
        trackEvent(obj.label, '点击', '需要高佣', '', obj.info)
      }
    },
    onClose() {
      this.show = false
    },
    saveQrCode() {
      onSaveNetworkImage('https://cdn-static.chanmama.com/sub-module/static-file/5/c/6b7cdc9abf')
    },
    onOpenCustomerService() {
      const platformChannel = {
        [platformEnum.douyin]: 'douyin_index',
        [platformEnum.xiaohongshu]: 'xhs_index',
        [platformEnum.kuaishou]: 'kuaishou_index'
      }
      const channel = platformChannel[this.currentPlatform]
      if (Vue.prototype.isInApp) {
        openServiceWeb(channel)
      } else {
        // #ifdef MP-WEIXIN
        uni.navigateTo({
          url: `/pagesB/feedback/index?from=${channel}`
        })
        // #endif
        // #ifdef H5
        window.location.href = `${getAppInlineH5Url()}/feedback/index?from=${channel}&token=${this.token}`
        // #endif
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.pages {
  padding: 48rpx 0;
}

.image-close {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?27cf972f2172') no-repeat;
  background-size: cover;
}

.error-message {
  display: flex;
  width: 88%;
  padding: 16rpx 24rpx;
  margin-top: 20rpx;
  background-color: rgb(255 86 40 / 8%);
  border-radius: 8rpx;
  align-items: center;
  justify-content: center;

  text {
    margin-left: 8rpx;
    font-size: 24rpx;
    color: #ff5628;
  }
}

/* 新增客服样式 */
.customer-service {
  padding: 20rpx 0;
}

.service-inner {
  padding: 16rpx 30rpx;
  background: #fff2f0;
  border: 1rpx solid #ffded8;
  border-radius: 30rpx;
}

.service-text {
  font-size: 26rpx;
  font-weight: 500;
  color: #ff5628;
}
</style>

<style lang="scss"></style>
