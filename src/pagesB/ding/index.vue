<template>
  <div class="relative">
    <u-navbar placeholder title=" " @leftClick="onLeftClick">
      <div slot="center" class="flex-center">
        <img src="@cdn?60385402ff3e" class="w-102 h-36" alt="" />
      </div>
    </u-navbar>
    <mescroll-body
      ref="mescrollRef"
      class="mescroll-body"
      :up="{ use: false, toTop: { src: '' } }"
      :down="{ auto: false }"
      @down="downCallback"
    >
      <div class="page-index ui-navbar-none">
        <home-hot-goods
          ref="homeHotGoodsRef"
          :author_id="author_id"
          @goLogin="goLogin"
          @itemClickDetail="itemClickDetail"
        />
        <u-overlay :show="is_first_show_boolean">
          <div class="w100p h100p flex justify-content-center align-items-center relative">
            <div class="first-show-box br16 bg-f flex">
              <div class="pt40 pb40 pl60 pr60 text-align-center">
                <div class="fs32 c000 font-weight-500">更新频率</div>
                <div class="mt40 fs28 c666">直播数据于完播后实时更新</div>
                <div class="fs28 c666">短视频数据于次日0时统一更新</div>
                <div class="mt48 br16 know-btn cfff" @click="is_first_show_boolean = false">我知道了</div>
              </div>
            </div>
          </div>
        </u-overlay>
        <div class="w-full" style="height: calc(50px + env(safe-area-inset-bottom))"></div>
      </div>
      <login-popup
        ref="loginPopupRef"
        from-page="/pagesB/ding/index"
        @success="loginSuccess"
        @openKefu="openKefu"
      />
      <code-popup ref="codePopupRef"></code-popup>
    </mescroll-body>
  </div>
</template>

<script>
import HomeHotGoods from './components/home-hot-goods.vue'
import { gls } from '@/utils/storage'
import MescrollBody from '@/components/mescroll-uni/components/mescroll-body/mescroll-body.vue'
import MescrollMixin from '@/components/mescroll-uni/components/mescroll-uni/mescroll-mixins'
import { mapGetters } from 'vuex'
import { reportWxEvent, trackEvent } from '@/common/event'
import loginPopup from '@/components/login/login-popup.vue'
import CodePopup from '@/components/home/code-popup.vue'

export default {
  name: 'Index',
  components: { CodePopup, MescrollBody, HomeHotGoods, loginPopup },
  mixins: [MescrollMixin],
  data() {
    return {
      author_id: '',
      is_first_show_boolean: false,
      needRefresh: false
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  watch: {
    token() {
      console.log('token change')
      this.needRefresh = true
    }
  },
  onShow() {
    reportWxEvent('benchmarking_Click_LookBenchmarking')
    trackEvent('Benchmarking', 'Click', 'LookBenchmarking')
    console.log('onShow', this.needRefresh)
    if (this.needRefresh) {
      this.$refs.homeHotGoodsRef.getAuthorList()
      this.$refs.homeHotGoodsRef.getApiList()
    }
    let pages = getCurrentPages() // 获取页面栈
    let prePage = pages[pages.length - 1] //上一页面
    if (prePage?.data?.needRefresh) {
      this.$refs?.homeHotGoodsRef?.onClickAll()
      this.$refs?.homeHotGoodsRef?.getAuthorList()
      prePage.data.needRefresh = false
    }
    if (prePage?.data?.backSuccessInfo) {
      this.$refs?.homeHotGoodsRef?.onClickAll()
      this.$refs?.homeHotGoodsRef?.getAuthorList()
      prePage.data.backSuccessInfo = false
    }
    if (prePage?.data?.needRefreshPopup) {
      this.$refs?.homeHotGoodsRef?.onClickAll()
      this.$refs?.homeHotGoodsRef?.getAuthorList()
      this.$refs?.homeHotGoodsRef?.onClickDesc()
      prePage.data.needRefreshPopup = false
    }
  },
  onShareAppMessage(res) {
    const result = this.dingProductShareFunction()
    let { path } = result
    if (path.indexOf('?') !== -1) {
      path = `${path}&user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    } else {
      path = `${path}?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    }
    console.log('盯爆品onShareAppMessage：')
    console.log(path)
    return { ...result, path }
  },
  onReachBottom() {
    this.$refs?.homeHotGoodsRef?.getMoreList()
  },
  async onLoad(e) {
    this.author_id = e?.author_id || ''
  },
  async onPullDownRefresh() {
    this.$refs?.homeHotGoodsRef?.onClickAll()
    this.$refs?.homeHotGoodsRef?.getAuthorList()
    uni.stopPullDownRefresh()
  },
  methods: {
    onLeftClick() {
      uni.switchTab({
        url: '/pages/index/index'
      })
    },
    itemClickDetail() {
      trackEvent('PalletTalent', 'Click', 'GoodsDetail')
    },
    loginSuccess() {
      this.$refs?.homeHotGoodsRef?.onClickAll()
      this.$refs?.homeHotGoodsRef?.getAuthorList()
    },
    goLogin() {
      this.$refs.loginPopupRef.onOpen()
    },
    openKefu() {
      this.$refs.codePopupRef.onOpen({})
    },
    async downCallback() {
      try {
        this.$refs?.homeHotGoodsRef?.onClickAll(false)
        this.$refs?.homeHotGoodsRef?.getAuthorList()
      } catch (e) {
        console.log('e', e)
      } finally {
        this.mescroll.endSuccess()
      }
    }
  }
}
</script>

<style scoped lang="scss">
.page-index {
  //background-image: url("~@cdn?0835a700a0fd");
  //background-repeat: no-repeat;
  //background-position: 0 450rpx;
  //background-size: 100% 1360rpx;
  min-height: 100vh;
  padding-bottom: calc(env(safe-area-inset-bottom) + 70px);
  //background-color: #F1F1F1;
  background: repeating-linear-gradient(180deg, rgb(255 255 255 / 0%), #f5f5f5 500rpx, #f5f5f5 100%);
  //background-position-y: 450rpx;
  //background-size: 100% 100%;
  //background-repeat: no-repeat;
  .content {
    position: relative;
    //background: #F1F1F1;
  }

  .content-top {
    //  position: absolute;
    //  top: 0;
    //  left: 0;
    //  right: 0;
    //  background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #F1F1F1 100%);
    //  height: 1360rpx;
  }
}

.bottom-login-tips {
  position: fixed;
  bottom: 34rpx;
  left: 24rpx;
  background: #fff;
  border-radius: 26rpx;
  box-shadow: 0 0 40rpx 0 rgb(0 0 0 / 32%);

  .login-btn {
    width: 150rpx;
    height: 82rpx;
    background: #ff5628;
    border-radius: 16rpx;
  }
}
</style>
