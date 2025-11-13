<template>
  <div class="h-456 overflow-visible relative home-search-label-container">
    <div
      class="flex search-box flex px-10 align-items-center absolute left-10 right-10 z-999"
      :style="{ top: 114 + statusBar + (screenHeight >= 730 ? 16 : 0) + 'rpx' }"
    >
      <div
        class="br40 pl12 flex items-center justify-content-space-between bg-f flex-1 h-64"
        style="padding-right: 5rpx"
        @click="onSearch"
      >
        <div class="flex align-items-center flex-1">
          <img src="@cdn?ca238ce90be5" class="w-28 h-28 ml-10" />
          <swiper
            v-if="isShowSwiper"
            vertical
            autoplay
            circular
            :interval="3000"
            class="flex-1 h-64"
            @change="changePlaceHolder"
          >
            <swiper-item v-for="(item, index) in placeholderList" :key="index">
              <div class="c4E5969 fs24 h-64 flex items-center ml-16">{{ item.keyword }}</div>
            </swiper-item>
          </swiper>
          <div v-else class="c4E5969 fs24 ml16 line-clamp-1 h-72 flex items-center">搜索商品标题/ID/链接</div>
        </div>
        <div class="fs24 cfff px-30 h-56 flex items-center justify-center bg-#FF5628 rounded-100">搜索</div>
      </div>
    </div>
    <div class="banner-box relative">
      <div
        v-if="showConcatKefu"
        class="absolute right-0 w-100 h-70"
        :style="{ top: 84 + statusBar + 'rpx' }"
        @click="onOpenCode"
      >
        <img src="@cdn?d59770ce79c4" class="w-52 h-44 absolute right-0 top-136 z-2" />
      </div>
      <!-- <div class="bottom-box"></div> -->
      <u-swiper
        :loading="loadingAd"
        :radius="0"
        key-name="mini_martet_img"
        height="456rpx"
        :list="imageList"
        bg-color="#fff"
        circular
        :autoplay="false"
        @click="onClickSwiper"
        @change="onPosterSwiperChange"
      ></u-swiper>
    </div>
    <!-- <points-activity-reminder-popup></points-activity-reminder-popup> -->
  </div>
</template>

<script>
import { getAd } from '@/services/module/advertisement'
import { trackEvent } from '@/common/event'
import Vue from 'vue'
import { FROM_INDEX_HOME_BANNER, FROMINDEX_MINIPROGRAM_HOME_BANNER } from '@/utils/const/from-index'
// import PointsActivityReminderPopup from '../../pages/index/components/points-activity-reminder-popup.vue'
import { mapGetters } from 'vuex'
import { SOURCE_POINT_HOME_BANNER } from '@/utils/source-point/const'
import { ResourceLocationAction } from '@/utils/source-point/action'
import { currentPageRoute, getQueryVariable, lastPageRoute, showToast } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { getPlaceholderList } from '@/services/module/column'
import { SEARCH_PAGE_URL, platformEnum } from '@/store/modules/platform'
import { isRelease } from '@/utils/env'

export default {
  name: 'HomeSearchLabel',
  // components: { PointsActivityReminderPopup },
  model: {
    prop: 'value',
    event: 'input'
  },
  props: {
    value: {
      type: Number,
      default: 0
    },
    result: {
      type: Array,
      default: () => []
    },
    showConcatKefu: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      loadingAd: false,
      imageList: [],
      statusBar: Vue.prototype.statusBar,
      customBar: Vue.prototype.customBar,
      FROMINDEX_MINIPROGRAM_HOME_BANNER,
      placeholderList: [],
      placeholder: '',
      screenHeight: 0,
      isRelease,
      pendingPopupData: null // 待显示的营销弹窗数据
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    ...mapGetters('platform', ['currentPlatform']),
    isShowSwiper() {
      return (this.placeholderList?.length ?? 0) > 0
    }
  },
  mounted() {
    this.screenHeight = uni.$u.sys().windowHeight
    this.getAdList()
    this.getPlaceholder()
    // 监听认证弹窗关闭事件
    uni.$on('authPopupClosed', this.onAuthPopupClosed)
  },
  beforeDestroy() {
    uni.$off('authPopupClosed', this.onAuthPopupClosed)
  },
  methods: {
    // 获取广告信息列表
    async getAdList() {
      try {
        this.loadingAd = true
        const {
          data: { data, errCode, errMsg }
        } = await getAd()
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        const imgList = data?.slice_adzones ?? []
        this.imageList = await Promise.all(
          // 只取前三个 2025-05-08 李梅需求
          imgList.slice(0, 3).map(async (item, index) => {
            if (item.adzone) {
              if (
                item.adzone.remark &&
                (item.adzone.remark.includes('#') || item.adzone.remark.includes('linear-gradient'))
              ) {
                item.adzone.oss_img_bg_color = item.adzone.remark
              } else {
                // 获取item.adzone下的mini_martet_img并在oss链接上拼接?x-soss-process=image/average-hue获取图片主题色
                const { data } = await uni.$u.http.get(
                  `${item.adzone.mini_martet_img}?x-oss-process=image/average-hue`
                )
                // 0x5cbcfe 转成#5cbcfe
                item.adzone.oss_img_bg_color = data.RGB.replace('0x', '#')
              }
            }
            return item.adzone
          })
        )
        if (this.imageList.length > 0) {
          this.onPosterSwiperChange({ current: 0 })
        }
        this.loadingAd = false
        if (data?.pop.length > 0) {
          // 存储营销弹窗数据，等待认证弹窗关闭后显示
          this.pendingPopupData = data?.pop
          // 延迟显示营销弹窗，确保认证弹窗优先显示
          setTimeout(() => {
            this.$emit('show-index-regular-popup', data?.pop)
          }, 3000) // 延迟3秒，确保认证弹窗先处理
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.loadingAd = false
      }
    },
    awaitCloseKuaishou() {
      return new Promise((resolve) => {
        this.$emit('custom-event', resolve)
      })
    },
    onClickSwiper(index) {
      ResourceLocationAction(SOURCE_POINT_HOME_BANNER)
      trackEvent(
        'Home',
        'Click',
        'AltenatingChart',
        JSON.stringify({
          ResourceId: FROM_INDEX_HOME_BANNER,
          ResourceUrl: currentPageRoute(),
          ResourceReferUrl: lastPageRoute(),
          TextName: this.imageList[index]?.name ?? ''
        })
      )
      if (this.imageList[index].product_id) {
        cmmRoutes.nav2_goods_detail(
          {
            product_id: this.imageList[index].product_id,
            from_index: FROM_INDEX_HOME_BANNER
          },
          {
            cover: this.imageList[index].cover ?? ''
          }
        )
      } else {
        this.onJumpUrl(this.imageList[index].jump_link_mini)
      }
    },
    onJumpUrl(url) {
      if (url.includes('https')) {
        cmmRoutes.nav2_goods_commontMore({ url })
      } else if (url.includes('reLaunch')) {
        const join = url.includes('?') ? '&' : '?'
        const link_url = `${url}${join}from_index=${FROM_INDEX_HOME_BANNER}`
        console.log(link_url)
        uni.reLaunch({
          url: link_url
        })
      } else if (url.includes('WxappId')) {
        wx.navigateToMiniProgram({
          appId: getQueryVariable(url, 'WxappId'),
          path: url.split('&WxappId')[0] ?? url,
          fail: (err) => {
            console.log(err, 'errfailfailfailfailfail')
          }
        })
      } else {
        const join = url.includes('?') ? '&' : '?'
        const link_url = `${url}${join}from_index=${FROM_INDEX_HOME_BANNER}`
        uni.navigateTo({
          url: link_url
        })
      }
    },
    onOpenCode() {
      uni.navigateTo({
        url: '/pagesB/feedback/index?from=douyin_index'
      })
    },
    changePlaceHolder(e) {
      this.placeholder = this.placeholderList[e.target.current]?.keyword
    },
    // 认证弹窗关闭后的处理
    onAuthPopupClosed() {
      // 如果有待显示的营销弹窗数据，立即显示
      if (this.pendingPopupData && this.pendingPopupData.length > 0) {
        this.$emit('show-index-regular-popup', this.pendingPopupData)
        this.pendingPopupData = null // 清空待显示数据
      }
    },
    async getPlaceholder() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getPlaceholderList()
        if (errCode !== 0) {
          showToast(errMsg)
        } else {
          this.placeholderList = data || []
          this.placeholder = data[0]?.keyword || ''
        }
      } catch (e) {
        console.log(e)
      }
    },
    onSearch() {
      if (this.currentPlatform === platformEnum.DOUYIN) {
        cmmRoutes.nav2_query(0, '', this.placeholder)
      } else {
        uni.navigateTo({
          url: SEARCH_PAGE_URL[this.currentPlatform]
        })
      }
    },
    onPosterSwiperChange({ current }) {
      this.$emit('bg-change', this.imageList[current].oss_img_bg_color)
    }
  }
}
</script>

<style lang="scss">
.home-search-label-container {
  ::v-deep [class*='loading'] {
    margin-top: 60rpx !important;
  }
}
</style>

<style scoped lang="scss">
.search-box {
  .icon-box {
    width: 72rpx;
    height: 72rpx;
    background: rgb(0 0 0 / 10%);
  }
}

.banner-box {
  z-index: 10;
  box-sizing: border-box;

  .bottom-box {
    position: absolute;
    bottom: -2rpx;
    left: 0;
    z-index: 10;
    width: 100%;
    height: 24rpx;
    background: #f8f9fa;
    border-radius: 20rpx 20rpx 0 0;
  }
}
</style>
