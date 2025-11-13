<template>
  <view class="page flex flex-col p-24">
    <view class="flex justify-between text-24">
      <img :style="{ width: msg.imgWidth, height: msg.imgHeight }" :src="msg.titleImg" alt="" />
    </view>
    <view class="fs20 c979797 font-weight-400 mt8">{{ msg.title }}</view>
    <scroll-view :scroll-y="true" class="mt-24 h-1040" @scrolltolower="toBottom" @scrolltoupper="toTop">
      <view
        v-for="(item, index) in bannerList"
        :key="index"
        class="w-full h-152 flex-center"
        :class="[index == 0 ? '' : 'mt-28']"
        @click="onClickBanner(item)"
      >
        <img class="w-full h-full rounded-24" :src="item.banner.mini_img" alt="" />
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { getBannerList } from '@/services/module/column'
import { cmmRoutes } from '@/routes'
import { reportWxEvent, trackEvent } from '@/common/event'
import { FROM_INDEX_SEARCH_HOT_BANNER } from '@/utils/const/from-index'

export default {
  props: {
    msg: {
      type: Object,
      default() {
        return {
          title: '第一时间发现爆品（近2小时）',
          titleImg: '@cdn?6d0bd877aea1',
          moreSrc: 'pagesC/hotCake/index',
          rank_type: 0
        }
      }
    },
    trackeventText: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      bannerList: []
    }
  },
  mounted() {
    this.getList()
  },
  methods: {
    async getList() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getBannerList({
          source: 'miniprogram'
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.bannerList = data.list
        this.$emit('loadOk')
        console.log('不发送?')
      } catch (e) {
        console.log(e)
      }
    },
    toBottom() {
      uni.pageScrollTo({
        scrollTop: 10000,
        duration: 200
      })
    },
    toTop() {
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 200
      })
    },
    onClickBanner(item) {
      reportWxEvent('search_click_productcard')
      trackEvent('CicadaChooseHome', 'Click', 'ProductCard', item.banner.id)
      cmmRoutes.nav2_column(item.banner.id, FROM_INDEX_SEARCH_HOT_BANNER)
    }
  }
}
</script>
<style scoped lang="scss">
.page {
  width: 580rpx;
  font-family: 'PingFang SC';
  background-color: #fff;
  border-radius: 24rpx;
}
</style>
