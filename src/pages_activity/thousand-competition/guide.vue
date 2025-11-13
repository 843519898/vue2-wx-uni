<template>
  <div class="flex flex-col bg-#ff5628 min-h-screen">
    <div v-if="!isScroll" class="fixed left-24 top-108 z-99">
      <u-icon name="arrow-left" color="#fff" :size="20" @click="goBack"></u-icon>
    </div>
    <u-navbar
      v-else
      :auto-back="true"
      title="带货大赛活动攻略"
      left-icon-color="#000"
      placeholder
      fixed
    ></u-navbar>
    <div class="flex flex-col relative">
      <img src="@cdn?4d757d218570" class="img-container" />
      <!-- 活动规则 -->
      <div class="mx-24 -mt-80 flex flex-col mb-40">
        <div class="px-32 pt-20 pb-30 rounded-24 box-border rule-content">
          <div class="flex relative flex-col mb-16">
            <image :src="require('@cdn?8bf8fef7c5fa')" mode="widthFix" class="w-full h-56" />
          </div>
          <div class="text-24 text-#4E5969 line-height-40">
            想在活动中跑出高GMV拿到奖励，蝉蝉教你四步，轻松提升 GMV数据～
          </div>
        </div>
        <!-- 选择高佣商品 -->
        <div class="px-32 pt-20 pb-30 rounded-24 bg-#fff box-border mt-24">
          <div class="flex relative mb-16">
            <image :src="require('@cdn?8c411de9ff19')" mode="widthFix" class="w-full h-56" />
          </div>
          <image
            :src="require('@cdn?637c7aaa28eb')"
            mode="widthFix"
            class="w-full h-240"
            @click="handleGoToProducts"
          />
        </div>
        <!-- 素材一键成片 -->
        <div class="px-32 pt-20 pb-30 rounded-24 bg-#fff box-border mt-24">
          <div class="flex relative mb-16">
            <image :src="require('@cdn?e99398c5f015')" mode="widthFix" class="w-full h-56" />
          </div>
          <image
            :src="require('@cdn?7d39bee16cb0')"
            mode="widthFix"
            class="w-full h-240"
            @click="handleMaterial"
          />
        </div>
        <!-- 选品专家在线 -->
        <div class="px-32 pt-20 pb-30 rounded-24 bg-#fff box-border mt-24">
          <div class="flex relative mb-16">
            <image :src="require('@cdn?855e6ddfa186')" mode="widthFix" class="w-full h-56" />
          </div>
          <image
            :src="require('@cdn?8184ef8eb021')"
            mode="widthFix"
            class="w-full h-240"
            @click="openCustomerService"
          />
        </div>
        <!-- 加入活动圈子 -->
        <div class="px-32 pt-20 pb-30 rounded-24 bg-#fff box-border mt-24">
          <div class="flex relative mb-16">
            <image :src="require('@cdn?ceb39a847e96')" mode="widthFix" class="w-full h-56" />
          </div>
          <image
            :src="require('@cdn?3427eac70155')"
            mode="widthFix"
            class="w-full h-240"
            @click="openCustomerService"
          />
        </div>
      </div>
    </div>

    <!-- 客服弹窗 -->
    <customer-service-popup
      ref="customerServicePopup"
      :show-save-btn="false"
      popup-title="添加专属活动官"
      popup-desc="咨询更多内容"
      bottom-desc="长按二维码添加活动官"
    />
  </div>
</template>

<script>
import { reportWxEvent, trackEvent } from '@/common/event'
import { cmmRoutes } from '@/routes'
import CustomerServicePopup from '@/components/common/add-showcase-customer-code.vue'

export default {
  name: 'ThousandCompetitionGuide',
  components: {
    CustomerServicePopup
  },
  data() {
    return {
      isScroll: false, //判断是否在顶部
      shareData: {
        title: '千人带货大赛·赢万元奖励！',
        imageUrl: 'https://cdn-static.chanmama.com/sub-module/static-file/2/6/1c71ed62a5',
        path: 'pages_activity/thousand-competition/index'
      }
    }
  },
  onPageScroll(top) {
    this.isScroll = top.scrollTop > 50
  },
  // 微信小程序分享给好友
  onShareAppMessage() {
    return {
      title: this.shareData.title,
      path: this.shareData.path,
      imageUrl: this.shareData.imageUrl
    }
  },
  // 微信小程序分享到朋友圈
  onShareTimeline() {
    return {
      title: this.shareData.title,
      path: this.shareData.path,
      imageUrl: this.shareData.imageUrl
    }
  },
  methods: {
    goBack() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.reLaunch({
          url: '/pages/index/index'
        })
        return
      }
      uni.navigateBack()
    },
    handleMaterial() {
      cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/3TfFKhOvWetrzocMppTljQ' })
    },
    openCustomerService() {
      this.$refs.customerServicePopup.onOpen(
        'https://cdn-static.chanmama.com/sub-module/static-file/6/3/678e6d6895'
      )
    },
    handleGoToProducts() {
      trackEvent('IncomeActivityPage', 'Click', 'SelectNow')
      reportWxEvent('IncomeActivityPage')
      uni.navigateTo({
        url: '/pagesC/selectGoods/index'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.img-container {
  width: 100%;
  height: 422rpx;
  flex-shrink: 0;
}

.concat-content {
  background: rgb(29 33 41 / 60%);
  border-radius: 40px 0 0 40px;
}

.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}

.rule-content {
  background: linear-gradient(0deg, #fff 58.7%, #ffdece 100%);
  border: 4rpx solid #fff;
  border-bottom: 0;
}
</style>
