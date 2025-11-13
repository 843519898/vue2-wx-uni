<template>
  <div class="h-456 overflow-visible relative home-search-label-container">
    <div
      class="flex search-box flex px-10 align-items-center absolute left-10 right-10 z-999"
      :style="{ top: topHeight + statusBar + (screenHeight >= 730 ? 16 : 0) + 'rpx' }"
    >
      <div
        class="br40 pl12 flex items-center justify-content-space-between bg-f flex-1 h-64"
        style="padding-right: 5rpx"
        @click="onSearch"
      >
        <div class="flex align-items-center flex-1">
          <img src="@cdn?ca238ce90be5" class="w-28 h-28 ml-10" />
          <div class="c4E5969 fs24 ml16 line-clamp-1 flex items-center">搜索商品标题/ID/链接</div>
        </div>
        <div class="fs24 cfff px-30 h-56 flex items-center justify-center bg-#FF5628 rounded-100">搜索</div>
      </div>
    </div>
    <div class="banner-box relative">
      <div
        v-if="showConcatKefu"
        class="absolute right-0 w-100 h-70"
        :style="{ top: kefuHeight + statusBar + 'rpx' }"
        @click="onOpenCode"
      >
        <img src="@cdn?d59770ce79c4" class="w-52 h-44 absolute right-0 top-136 z-2" />
      </div>
      <u-swiper
        :loading="loadingAd"
        :radius="0"
        key-name="mini_martet_img"
        height="456rpx"
        :list="imageList"
        bg-color="#fff"
        circular
        @change="onPosterSwiperChange"
        @click="onClickSwiper"
      ></u-swiper>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import { FROMINDEX_XHS_BANNER } from '@/pages_xhs/const/from-index'
import { mapGetters } from 'vuex'
import { getQueryVariable } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { SEARCH_PAGE_URL, platformEnum } from '@/store/modules/platform'
import { openServiceWeb } from '@/utils/js-bridge'
import { getAppInlineH5Url } from '@/utils/tools'

export default {
  name: 'HomeSearchLabel',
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
      statusBar: Vue.prototype.isInMiniProgram ? 0 : Vue.prototype.statusBar,
      customBar: Vue.prototype.isInMiniProgram ? 0 : Vue.prototype.customBar,
      placeholderList: [],
      placeholder: '',
      screenHeight: 0,
      isInMiniProgram: Vue.prototype.isInMiniProgram,
      topHeight: Vue.prototype.isInMiniProgram ? 80 : 114,
      kefuHeight: Vue.prototype.isInMiniProgram ? 64 : 84
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    ...mapGetters('platform', ['currentPlatform'])
  },
  mounted() {
    this.screenHeight = uni.$u.sys().windowHeight
    this.getAdList()
  },
  methods: {
    onOpenCode() {
      // TODO: xhs产品的客服问题还没配置先使用抖音类型
      if (Vue.prototype.isInApp) {
        openServiceWeb('douyin_index')
      } else {
        // #ifdef MP-WEIXIN
        uni.navigateTo({
          url: '/pagesB/feedback/index?from=xhs_index'
        })
        // #endif
        // #ifdef H5
        window.location.href = `${getAppInlineH5Url()}/feedback/index?from=xhs_index&token=${this.token}`
        // #endif
      }
      // this.$refs.codePopup.onOpen(this.result, require('@cdn?b1e8967cf55c'))
    },
    // 获取广告信息列表
    async getAdList() {
      try {
        this.loadingAd = true
        const imgList = [
          {
            adzone: {
              mini_martet_img: this.isInMiniProgram
                ? 'https://cdn-static.chanmama.com/sub-module/static-file/6/0/9ae39356cf'
                : 'https://cdn-static.chanmama.com/sub-module/static-file/4/f/710ef522f6',
              jump_link_mini: '/pages_xhs/text-generate/index'
            }
          }
        ]
        this.imageList = await Promise.all(
          imgList.map(async (item) => {
            if (item.adzone) {
              // 获取item.adzone下的mini_martet_img并在oss链接上拼接?x-soss-process=image/average-hue获取图片主题色
              const { data } = await uni.$u.http.get(
                `${item.adzone.mini_martet_img}?x-oss-process=image/average-hue`
              )
              // 0x5cbcfe 转成#5cbcfe
              item.adzone.oss_img_bg_color = data.RGB.replace('0x', '#')
            }
            return item.adzone
          })
        )
        // const res = await getBannerLink()
        // this.imageList[0].jump_link_mini =
        //   res.data.data.home_page.official_account_tweets_url || '/pages_xhs/text-generate/index'

        if (this.imageList.length > 0) {
          this.onPosterSwiperChange({ current: 0 })
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.loadingAd = false
      }
    },
    onClickSwiper(index) {
      if (this.imageList[index].product_id) {
        cmmRoutes.nav2_goods_detail(
          {
            product_id: this.imageList[index].product_id,
            from_index: FROMINDEX_XHS_BANNER
          },
          {
            cover: this.imageList[index].cover ?? ''
          }
        )
      } else {
        console.log(this.imageList[index].jump_link_mini, 'this.imageList[index].jump_link_mini')

        this.onJumpUrl(this.imageList[index].jump_link_mini)
      }
    },
    onJumpUrl(url) {
      if (url.includes('https')) {
        cmmRoutes.nav2_goods_commontMore({ url })
      } else if (url.includes('reLaunch')) {
        const join = url.includes('?') ? '&' : '?'
        const link_url = `${url}${join}from_index=${FROMINDEX_XHS_BANNER}`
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
        const link_url = `${url}${join}from_index=${FROMINDEX_XHS_BANNER}`
        uni.navigateTo({
          url: link_url
        })
      }
    },
    changePlaceHolder(e) {
      this.placeholder = this.placeholderList[e.target.current]?.keyword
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
