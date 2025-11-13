<template>
  <div>
    <div
      class="flex p-20 bg-#FFF rounded-20"
      :class="{ 'pt-20': index === 0, 'pb-20': isHandlePB }"
      @click="goGoodsDetail"
    >
      <div class="w-200 h-200 rounded-8 overflow-hidden relative">
        <img :src="item.cover | cdnImgResize(200)" class="w-200 h-200 rounded-8" />
        <div v-if="isOffShelf" class="w-full h-full absolute top-0 left-0 flex-center bg-[rgba(0,0,0,0.6)]">
          <div class="max-w-56 h-80 cfff fs28">商品下架</div>
        </div>
      </div>
      <div class="ml-16 flex-1 flex-column-between">
        <div class="ellipsis-1 font-500 text-24 c202629">{{ item.title }}</div>
        <div class="flex items-center">
          <div class="flex items-baseline">
            <div class="text-20 c000">￥</div>
            <div class="text-28 c000 num-font-light ml-4">{{ item.price }}</div>
          </div>
          <div class="text-20 text-#86909C ml-16">您近30日售出</div>
          <div class="text-20 text-#1D2129 ml-8">{{ item.fuzzy_day30_volume }}</div>
        </div>
        <div class="flex">
          <div
            class="flex items-baseline py-4 px-8 rounded-8 bg-gradient-to-r from-[#FFECE5] to-[#FFF8F5] border-1 border-solid border-#FFD9CC"
          >
            <span class="cff5628 text-20" :class="{ 'opacity-30': isOffShelf }">
              {{ isPublicCommission ? '公开佣金' : '蝉选高佣' }}
            </span>
            <span class="ml-8 font-600 cff5628 text-20" :class="{ 'opacity-30': isOffShelf }">
              {{ item.new_cos_ratio }}%
            </span>
            <span
              v-if="[1, 2, 4, 6].includes(msgType)"
              class="ml-8 text-20 c999 line-through"
              :class="{ 'opacity-30': isOffShelf }"
            >
              {{ item.original_cos_ratio }}%
            </span>
          </div>
          <div v-if="[1, 2, 4, 6].includes(msgType)">
            <div
              v-if="item.new_cos_ratio - item.original_cos_ratio >= 0"
              class="flex items-center py-4 px-8 bg-#F2F3F5 rounded-8 ml-16 border-1 border-solid border-#E5E6EB"
            >
              <img src="@cdn?0d0b9db53a99" class="w-24 h-24" />
              <div class="ml-4 cff6d6d font-600 text-20">
                {{ getNumberFloorShow(item.new_cos_ratio - item.original_cos_ratio) }}%
              </div>
            </div>
            <div v-else class="flex items-center py-4 px-8 bg-#f4f4f4 rounded-8 ml-16">
              <img src="@cdn?c1792900d721" class="w-24 h-24" />
              <div class="ml-4 c51c09f font-600 text-20">
                {{ getNumberFloorShow(item.original_cos_ratio - item.new_cos_ratio) }}%
              </div>
            </div>
          </div>
        </div>
        <div class="flex justify-end">
          <template v-if="isDownMsgType">
            <div
              class="w-168 h-56 flex-center cff5628 border-1.25 border-solid border-[#ff5628] rounded-34 font-500 fs24 mt-12"
              @click.stop="onCopyLive(item)"
            >
              下架直播间
            </div>
            <div
              class="w-144 h-56 flex-center cff5628 border-1.25 border-solid border-[#ff5628] rounded-34 font-500 fs24 mt-12 ml-20"
              @click.stop="onDelShowcase(item)"
            >
              移出橱窗
            </div>
          </template>
          <template v-else>
            <div
              v-if="isGoodsType"
              class="w-144 h-56 flex-center cff5628 border-1.25 border-solid border-[#ff5628] rounded-34 font-500 fs24 mt-12"
              @click.stop="goCommissionPage"
            >
              相似高佣
            </div>
            <div
              v-else
              class="w-144 h-56 flex-center cff5628 border-1.25 border-solid border-[#ff5628] rounded-34 font-500 fs24 mt-12"
              @click.stop="openSimilarGoods(false)"
            >
              相似高佣
            </div>
          </template>
        </div>
      </div>
    </div>
    <template v-if="isShowSimilarGoods && similarGoodsList.length > 0">
      <div class="mb-40">
        <div v-if="isGoodsType" class="flex-between h-108">
          <div class="fs30 font-600 c333">相似高佣</div>
          <img src="@cdn?71fc07519016" class="w-20 h-20" @click.stop="isShowSimilarGoods = false" />
        </div>
        <div v-else class="flex-between h-108">
          <div class="fs30 font-600 c333">相似高佣</div>
          <div class="flex items-center" @click.stop="goSimilarCommissionPage">
            <div class="fs24 text-#4E5969">更多</div>
            <img src="@cdn?f317c526ddf6" class="w-32 h-32" />
          </div>
        </div>
        <scroll-view :scroll-x="true" class="bg-#FFF rounded-24 pt-20 pb-20">
          <div class="flex">
            <div class="px-10 h-2"></div>
            <div v-for="(it, idx) in similarGoodsList" :key="idx" class="mr-20">
              <similar-goods :goods-info="it" :is-goods-type="isGoodsType" />
            </div>
            <div class="flex-center flex-col pr-20" @click.stop="goSimilarCommissionPage">
              <img src="@cdn?05bb25fea4c4" class="w-70 h-70" />
              <div class="fs20 c999 mt-8 w-80">查看更多</div>
            </div>
          </div>
        </scroll-view>
      </div>
    </template>
    <div class="px-20 box-border">
      <div class="w-full h-2 bg-#f1f1f1"></div>
    </div>
  </div>
</template>

<script>
import SimilarGoods from './similar-goods.vue'
import { getNumberShow, getNumberFloorShow } from '@/utils/tools'
import { getSimilarProducts } from '@/services/module/product'
import { reportWxEvent, trackEvent } from '@/common/event'
import {
  FROM_INDEX_NOTICE_CARD,
  FROM_INDEX_COMMISSION_LIBRARY,
  FROM_INDEX_GO_MORE_COMMISSION
} from '@/utils/const/from-index'

export default {
  name: 'GoodsCell',
  components: { SimilarGoods },
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    msgType: {
      type: Number,
      default: 0
    },
    isGoodsType: {
      type: Boolean,
      default: false
    },
    index: {
      type: Number,
      default: 0
    },
    listLength: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      isRequested: false,
      isShowSimilarGoods: false,
      similarGoodsList: []
    }
  },
  computed: {
    isOffShelf() {
      return this.msgType === 3 || this.msgType === 5
    },
    isPublicCommission() {
      return this.msgType === 4 || this.msgType === 6
    },
    isHandlePB() {
      return this.index === this.listLength - 1 && this.similarGoodsList.length === 0
    },
    isDownMsgType() {
      return (
        this.msgType === 1 || this.msgType === 3 || this.msgType === 4 || this.msgType === 5 || this.msgType === 6
      )
    }
  },
  mounted() {
    if ([1, 3, 4, 5, 6].includes(this.msgType) && this.listLength === 1) {
      this.openSimilarGoods(true)
    }
  },
  methods: {
    getNumberShow,
    getNumberFloorShow,
    onDelShowcase(item) {
      uni.navigateTo({
        url: `/pagesA/displayWindow/newIndex?product_id=${item.product_id_string}&isFromSuccess=2`
      })
    },
    onCopyLive(item) {
      this.$emit('onCopyLive', item)
    },
    openSimilarGoods(isBeginRequest = false) {
      this.isShowSimilarGoods = true
      if (this.similarGoodsList.length > 0) return
      if (this.isRequested) {
        uni.showToast({ title: '抱歉，该商品没有相似高佣', icon: 'none' })
        return
      }
      reportWxEvent('notificationdetails_click_productsearchforsimilarhighcommission')
      trackEvent('Notificationdetails', 'Click', 'Productcardsearchforsimilarhighcommission')
      this.getSimilarProductsList(isBeginRequest)
    },
    async getSimilarProductsList(isBeginRequest = false) {
      const {
        data: { data, code, errMsg }
      } = await getSimilarProducts({
        product_id: this.item.product_id_string, //'YuZ-FigFq4vBsyE6wd_HB8jmH6GR2eTj'
        page: 1,
        size: 5
      })
      if (code !== 0) {
        uni.showToast({ title: errMsg, icon: 'none' })
        return
      }
      this.similarGoodsList = data?.list || []
      if (this.similarGoodsList.length === 0) {
        this.isShowSimilarGoods = false
        if (isBeginRequest) return
        uni.showToast({ title: '抱歉，该商品没有相似高佣', icon: 'none' })
      }
      this.isRequested = true
    },
    goGoodsDetail() {
      uni.navigateTo({
        url: `/pagesA/goods/detail?product_id=${this.item.product_id_str}&from_index=${FROM_INDEX_NOTICE_CARD}`
      })
    },
    goSimilarCommissionPage() {
      reportWxEvent('notificationdetails_click_findmorehighcommissionforproduct')
      trackEvent('Notificationdetails', 'Click', 'Findmorehighcommissionforproduct')
      uni.navigateTo({
        url: `/pagesA/goods/similar?product_id=${this.item.product_id_str}&from_index=${FROM_INDEX_COMMISSION_LIBRARY}`
      })
    },
    goCommissionPage() {
      if (this.isRequested && this.similarGoodsList.length === 0) {
        uni.showToast({ title: '抱歉，该商品没有相似高佣', icon: 'none' })
        return
      }
      // uni.navigateTo({
      //   url: `/pagesA/commission/index?from_index=${FROM_INDEX_GO_MORE_COMMISSION}`
      // })
    }
  }
}
</script>
