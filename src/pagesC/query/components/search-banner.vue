<template>
  <div v-if="bannerList.length > 0" class="mt40">
    <u-skeleton rows="3" :loading="loading"></u-skeleton>
    <u-swiper :list="bannerList" key-name="market_img" :height="80" radius="12" @click="onJumpPages"></u-swiper>
  </div>
</template>

<script>
import { getAppletSearchBanners } from '@/services/module/column'
import { cmmRoutes } from '@/routes'
import { generatePagesMeta, getQueryVariable, currentPageRoute, lastPageRoute } from '@/utils/tools'
import { FROM_INDEX_SEARCH_BANNER } from '@/utils/const/from-index'
import { reportWxEvent, trackEvent } from '@/common/event'
import { getCommonParams } from '@/common/cmm-trace'
import { SOURCE_POINT_SEARCH_BANNER } from '@/utils/source-point/const'
import { ResourceLocationAction } from '@/utils/source-point/action'

export default {
  name: 'SearchBanner',
  data() {
    return {
      bannerList: [],
      loading: false
    }
  },
  created() {
    this.getBannerImage()
  },
  methods: {
    async getBannerImage() {
      try {
        this.loading = true
        const {
          data: { data, errCode, errMsg }
        } = await getAppletSearchBanners()
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.bannerList = data
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    onJumpPages(index) {
      ResourceLocationAction(SOURCE_POINT_SEARCH_BANNER)
      const { jump_link_mini, name } = this.bannerList[index]
      trackEvent(
        'Search',
        'Click',
        'Banner',
        JSON.stringify({
          ResourceId: FROM_INDEX_SEARCH_BANNER,
          ResourceUrl: currentPageRoute(),
          ResourceReferUrl: lastPageRoute()
        })
      )
      reportWxEvent('search_click_banner')
      if (jump_link_mini.includes('WxappId')) {
        wx.navigateToMiniProgram({
          appId: getQueryVariable(jump_link_mini, 'WxappId'),
          path: jump_link_mini.split('&WxappId')[0] ?? jump_link_mini,
          fail: (err) => {
            console.log(err, 'errfailfailfailfailfail')
          }
        })
      } else if (jump_link_mini.includes('#小程序')) {
        wx.navigateToMiniProgram({
          shortLink: jump_link_mini
        })
      } else if (/^https?.+/.test(jump_link_mini)) {
        cmmRoutes.nav2_goods_commontMore({ url: jump_link_mini })
      } else if (jump_link_mini.includes('switchTab')) {
        uni.reLaunch({
          url: jump_link_mini
        })
      } else {
        uni.navigateTo({
          url: jump_link_mini,
          from_index: FROM_INDEX_SEARCH_BANNER
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped></style>
