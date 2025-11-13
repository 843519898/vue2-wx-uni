<template>
  <div class="material-page material-tabs-ui">
    <div class="bg-line relative" style="top: -30rpx">
      <div class="pl24 pr24 bg-f pt64">
        <u-search
          v-model="keyword"
          show-action
          :animation="false"
          :height="40"
          placeholder="搜索商品标题/ID/链接"
          :search-icon-size="14"
          bg-color="#F9F9F9"
          :action-style="{
            fontSize: '28rpx',
            fontWeight: 400,
            color: '#333333'
          }"
          search-icon="https://cdn-static.chanmama.com/sub-module/static-file/7/8/2622135979"
          style="width: 100%"
          disabled
          @search="onQuery"
          @custom="onQuery"
          @click.native="onQuery"
        />
      </div>
      <div class="relative bg-f pt-24" style="z-index: 1000">
        <img src="@cdn?8805159cffbc" class="ml-24 h-244 w-702" @click="goKjWechat" />
      </div>
      <div class="bg-f flex pl-24 pr-24 pt-12 nowrap">
        <div
          class="bg-gradient-to-r from-[#FFD9E0] to-[#FFF0F3] rounded-16 pt-20 pl-24 flex flex-1 h-124 relative mr-18 box-sizing-border-box"
          @click="onClickTools(1)"
        >
          <div>
            <div class="flex align-items-center">
              <span class="fs-24 c333 font-weight-500">去水印</span>
              <img src="@cdn?2cb01bfff7ce" class="w-24 h-24" />
            </div>
            <div class="c666 fs-18 mt-8">免费且无广</div>
          </div>
          <img src="@cdn?4fd685373bb4" class="w-84 h-80 absolute right-0 bottom-0" />
        </div>
        <div
          class="bg-gradient-to-r from-[#FFE2D9] to-[#FFF3F1] rounded-16 pt-20 pl-24 flex flex-1 h-124 relative mr-18 box-sizing-border-box"
          @click="onClickTools(2)"
        >
          <div>
            <div class="flex align-items-center">
              <span class="fs-24 c333 font-weight-500">文案提取</span>
              <img src="@cdn?2cb01bfff7ce" class="w-24 h-24" />
            </div>
            <div class="c666 fs-18 mt-8">创作有灵感</div>
          </div>
          <img src="@cdn?0626c117b4e8" class="w-84 h-80 absolute right-0 bottom-0" />
        </div>
        <div
          class="bg-gradient-to-r from-[#E0EEFF] to-[#F3F9FF] rounded-16 pt-20 pl-24 flex flex-1 h-124 relative box-sizing-border-box"
          @click="onClickTools(3)"
        >
          <div>
            <div class="flex align-items-center">
              <span class="fs-24 c333 font-weight-500">审词大师</span>
              <img src="@cdn?2cb01bfff7ce" class="w-24 h-24" />
            </div>
            <div class="c666 fs-18 mt-8">内容更合规</div>
          </div>
          <img src="@cdn?c5e23ee243c6" class="w-84 h-80 absolute right-0 bottom-0" />
        </div>
      </div>
      <div class="bg-f">
        <u-tabs
          :list="tabList"
          :current="current"
          line-color="#FF5628"
          :height="45"
          :active-style="{ color: '#333333', fontWeight: 600, fontSize: '32rpx' }"
          :inactive-style="{ color: '#666666', fontsize: '28rpx' }"
          :line-width="16"
          :line-height="4"
          @change="change"
        ></u-tabs>
      </div>
      <u-sticky :offset-top="statusHeight" z-index="100">
        <select-box
          ref="selectBoxRef"
          :type-info="typeInfo"
          @onClickQuery="confirmParams"
          @onClickSelect="onClickSelect"
        />
      </u-sticky>
      <div class="pt24 pl24 pr24 relative bg-[#F5F5F5]">
        <div class="relative z1">
          <original-material-item
            v-for="(item, index) in materialList"
            :key="index"
            :item="item"
            :is-has-wx-status="isHasWxStatus"
            :is-has-material-belong="false"
            @onResetPage="onResetPage"
            @onClickDetail="onClickDetail"
            @onOpenPopup="onOpenPopup"
            @onFinishTime="onFinishTime"
          >
          </original-material-item>
          <div v-if="loadStatus === 'nomore'" class="mb24 br24" @click="onOpenCode">
            <div class="mt24">
              <img src="@cdn?ff15b3ac9574" alt="" style="width: 702rpx; height: 106rpx" />
            </div>
          </div>
          <u-loadmore
            v-if="loadStatus !== 'nomore'"
            :status="loadStatus"
            icon-color="#FF7752"
            @loadmore="loadMore"
          ></u-loadmore>
        </div>
      </div>
    </div>
    <code-popup ref="codePopupRef" />
    <detail-popup ref="detailPopupRef" />
    <attention-masterial-popup ref="attentionMasterialPopupRef"></attention-masterial-popup>
    <category-popup ref="categoryPopupRef" @confirmParams="confirmParams"></category-popup>
    <u-popup :show="showJumpWechat" mode="center" :round="10" :safe-area-inset-bottom="false" @close="onClose">
      <div class="popup-content">
        <div class="text-center text-36 font-bold mb-16">前往获取素材</div>
        <div class="text-center text-28 text-#86909C mb-32">最新原创素材，请前往公众号查看</div>
        <div class="flex flex-col">
          <div class="flex-1">
            <div class="confirm-btn" @click="onConfirm">立即前往</div>
          </div>
          <div class="flex-1">
            <div class="cancel-btn" @click="onClose">取消</div>
          </div>
        </div>
      </div>
    </u-popup>
  </div>
</template>

<script>
import OriginalMaterialItem from '@/components/materialLibrary/original-material-item.vue'
import { getMaterialList } from '@/services/module/material'
import { clone, concat, map } from 'ramda'
import CodePopup from '@/components/home/code-popup'
import AttentionMasterialPopup from '@/components/materialLibrary/attention-masterial-popup'
import { mapGetters } from 'vuex'
import { CX_MASTERIAL_LIST_GOODS } from '@/utils/const/from-index'
import { reportWxEvent, trackEvent } from '@/common/event'
import DetailPopup from '@/components/materialLibrary/detail-popup'
import CategoryPopup from '@/components/materialLibrary/category-popup.vue'
import SelectBox from '@/components/materialLibrary/select-box.vue'
import Vue from 'vue'
import { cmmRoutes } from '@/routes'
import { myCache } from '@/utils/storage'

export default {
  name: 'OriginalMaterial',
  components: {
    SelectBox,
    CategoryPopup,
    AttentionMasterialPopup,
    CodePopup,
    OriginalMaterialItem,
    DetailPopup
  },
  props: {
    navbarHeight: String,
    typeInfo: Object
  },
  data() {
    return {
      current: 0,
      tabList: [
        {
          name: '蝉选原创'
        },
        {
          name: '商家自制'
        }
      ],
      keyword: '',
      materialList: [],
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      },
      loadStatus: 'loading',
      isHasWxStatus: true,
      // 和首页联动业务需求，修改queryInfo默认值请到父组件的onLoad方法修改
      queryInfo: {
        category: '',
        material_type: 2,
        sort_field: '', //初始值默认
        sort_type: 'desc'
      },
      tabHeight: '',
      scrollTop: 0,
      statusHeight: 0,
      showJumpWechat: false
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  watch: {
    navbarHeight() {
      this.setSwiperHeight()
    },
    typeInfo: {
      handler(val) {
        this.$nextTick(() => {
          this.current = val.category ? Number(val.category) : 0
          this.$refs.selectBoxRef.currentType = val.type ? Number(val.type) : 0
          this.$refs.selectBoxRef.currentCategory = val.sort ? Number(val.sort) : -1
        })
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    // #ifdef H5
    this.statusHeight = Vue.prototype.statusBar
    // #endif
    // #ifndef H5
    this.statusHeight = Vue.prototype.statusBar + Vue.prototype.customBar - 4
    // #endif
  },
  methods: {
    change({ index }) {
      this.current = index
      this.confirmParams()
    },
    onQuery() {
      cmmRoutes.nav2_query(1)
    },
    resetList() {
      this.materialList = []
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
      this.getDataList()
    },
    pageScroll(e) {
      this.scrollTop = e.scrollTop
      this.$refs.categoryPopup?.onClose()
      this.$refs.typePopup?.close()
      this.$refs.sortPopup?.close()
      this.setSwiperHeight()
    },
    confirmParams(obj = {}, isCategoryPopup = false) {
      this.queryInfo = {
        ...this.queryInfo,
        ...obj
      }
      if (isCategoryPopup) {
        this.$refs.selectBoxRef.setSelect(obj)
      }
      this.resetList()
    },
    setFold(t, f) {
      this.fold[t] = f
      this.$emit('isPullDown', !f)
    },
    //高度
    setSwiperHeight() {
      let element = '#select-box'
      let query = uni.createSelectorQuery().in(this)
      query.select(element).boundingClientRect()
      query.exec((res) => {
        if (res && res[0]) {
          this.tabHeight = res[0].top + res[0].height - 1 + 'px'
          // this.tabHeight = res[0].top + 158 + 'px'
        }
      })
    },
    async getDataList() {
      try {
        this.loadStatus = 'loading'
        const {
          data: {
            data: { list, page_info }
          }
        } = await getMaterialList({
          ...this.pageInfo,
          ...this.queryInfo,
          search_str: this.keyword,
          material_belong: this.current + 1
        })
        this.materialList = list |> concat(this.materialList)
        this.pageInfo = clone(page_info)
        this.$nextTick(() => {
          this.materialList.map((item, index) => {
            if (item.isBrowse || !item.product_id) {
              return item
            } else {
              const observer = uni.createIntersectionObserver(this)
              observer
                .relativeTo('.material-page')
                .relativeToViewport({ bottom: -20 })
                .observe(`#originalMaterialItem${index}`, (res) => {
                  if (res.intersectionRatio > 0) {
                    trackEvent('MaterialOriginal', 'View', 'CommodityCard', '', {
                      product_id: item.product_id,
                      material_id: item.material_id,
                      from_index: CX_MASTERIAL_LIST_GOODS,
                      index: index
                    })
                    reportWxEvent('materialoriginal_view_commoditycard', {
                      product_id: item.product_id,
                      material_id: item.material_id,
                      from_index: CX_MASTERIAL_LIST_GOODS,
                      index: index
                    })
                    item.isBrowse = true
                    observer.disconnect()
                  }
                })
              return item
            }
          })
        })
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    loadMore() {
      if (!this.pageInfo || this.loadStatus === 'loading') return
      if (this.pageInfo.page > this.pageInfo.total_page) {
        return
      }
      this.getDataList()
    },
    onOpenCode() {
      trackEvent('MaterialOriginal', 'Click', 'ContactXiaoCicada')
      reportWxEvent('materialoriginal_cick_contactxiaocicada')
      this.$refs.codePopupRef.onOpen([
        {
          preferenceOfficer: {
            address: require('@cdn?cde08e80eb4e')
          }
        }
      ])
    },
    onResetPage() {
      this.materialList = []
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
      this.getDataList()
    },
    onOpenPopup() {
      this.$refs.attentionMasterialPopupRef.onOpen()
    },
    onClickDetail() {
      // if (BAND_MATERIAL_DETAIL) {
      //   this.$refs.detailPopupRef.onOpen()
      // }
      // this.showJumpWechat = true
    },
    onFinishTime(item) {
      this.materialList
        |> map((i) => {
          if (i.tg_id === item.tg_id) {
            i.download_permission = 2
            i.lingqu_status = 2
          }
          return i
        })
    },
    onClickSelect(currentType, currentCategory) {
      this.$refs.categoryPopupRef.onOpen(currentType, currentCategory)
    },
    getSelectBoxRef() {
      return this.$refs.selectBoxRef?.currentType ?? 0
    },
    onClickTools(num) {
      switch (num) {
        case 1:
          trackEvent('MaterialOriginal', 'Click', 'VideoWatermarking')
          reportWxEvent('materialoriginal_click_videowatermarking')
          uni.navigateToMiniProgram({
            appId: 'wx356ebceeaabf57ec',
            path: `package-tools/watermark/index`,
            envVersion: require('@/../get-version-env')(),
            extraData: {
              formCxWxapp: {
                cx_token: this.token ?? '',
                user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
              }
            }
          })
          break
        case 2:
          trackEvent('MaterialOriginal', 'Click', 'CopyExtraction')
          reportWxEvent('materialoriginal_click_copyextraction')
          uni.navigateToMiniProgram({
            appId: 'wx0de94807fae25a30',
            path: `package-tools/copywriting/index`,
            envVersion: require('@/../get-version-env')(),
            extraData: {
              formCxWxapp: {
                cx_token: this.token ?? '',
                user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
              }
            }
          })
          break
        case 3:
          trackEvent('MaterialOriginal', 'Click', 'MasterReview')
          reportWxEvent('materialoriginal_click_masterreview')
          uni.navigateToMiniProgram({
            appId: 'wx0de94807fae25a30',
            path: `package-tools/wordReview/index`,
            envVersion: require('@/../get-version-env')(),
            extraData: {
              formCxWxapp: {
                cx_token: this.token ?? '',
                user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
              }
            }
          })
          break
      }
    },
    onClose() {
      this.showJumpWechat = false
    },
    onConfirm() {
      this.showJumpWechat = false
      cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/3TfFKhOvWetrzocMppTljQ' })
    },
    goKjWechat() {
      cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/3TfFKhOvWetrzocMppTljQ' })
    }
  }
}
</script>

<style lang="scss" scoped>
.bg-line {
  background: repeating-linear-gradient(180deg, #ffefea 0%, #f5f5f5 444rpx, #f5f5f5 100%);
  border-radius: 30rpx 30rpx 0 0;
}

.popup-content {
  width: 600rpx;
  padding: 48rpx 32rpx 32rpx;
  background: #fff;
  border-radius: 20rpx;
}

.cancel-btn {
  height: 88rpx;
  font-size: 32rpx;
  line-height: 88rpx;
  color: #7f7f7f;
  text-align: center;
  border-radius: 44rpx;
}

.confirm-btn {
  height: 88rpx;
  font-size: 32rpx;
  line-height: 88rpx;
  color: #fff;
  text-align: center;
  background: #ff5628;
  border-radius: 44rpx;
}
</style>
