<template>
  <u-popup
    :show="show"
    mode="center"
    :safe-area-inset-bottom="false"
    :close-on-click-overlay="true"
    round="24rpx"
    z-index="99999"
    :overlay-style="{ zIndex: 99998 }"
    @close="onClose"
  >
    <div class="flex flex-direction-column align-items-center pt32 pl48 pr48 pb48 relative">
      <div class="c333 fs32 font-weight-600">
        未能识别商品，为你推荐相似品
        <img src="@cdn?b8d7daee8514" class="w-48 h-50 absolute right-[24rpx] top-[28rpx]" @click="onClose" />
      </div>
      <div v-if="isRelease" class="w-586 bg-[#F8F8F8] br12 mt32">
        <div class="p16 flex">
          <u--image
            :src="goodsInfo.cover | cdnImgResize(200)"
            width="200rpx"
            height="200rpx"
            radius="16rpx"
            class="flex-shrink-0"
          ></u--image>
          <div class="flex-column-between ml16">
            <div class="fs28 c333 ellipsis-2 flex-shrink-0">{{ goodsInfo.title }}</div>
            <div class="flex-between cff5628 fs28">
              <div class="fs24">
                蝉选高佣<span class="font-weight-600 ml8">{{ goodsInfo.activity_cos_ratio }}%</span>
              </div>
              <div class="fs24">
                赚<span class="font-weight-600 ml8">¥{{ goodsInfo.activity_cos_fee / 100 }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex justify-content-center mt32">
        <u-button
          type="primary"
          color="#ffffff"
          :custom-style="{
            width: '276rpx',
            height: '90rpx',
            borderRadius: '16rpx',
            fontWeight: '600',
            color: '#333333',
            border: '2rpx solid rgba(189, 189, 189, 0.4)',
            fontSize: '28rpx',
            marginRight: '34rpx'
          }"
          @click="onFuncButton()"
          >更多相似品
        </u-button>
        <u-button
          type="primary"
          color="#ff5628"
          :custom-style="{
            width: '276rpx',
            height: '90rpx',
            borderRadius: '16rpx',
            fontWeight: '600',
            fontSize: '28rpx'
          }"
          @click="onGoDetail()"
          >查看详情
        </u-button>
      </div>
      <div class="fs28 c333 mt32" @click="onClickAgree">关闭识别</div>
    </div>
    <dy-confirm-popup ref="dyConfirmPopupRef" @ok="onClose"></dy-confirm-popup>
  </u-popup>
</template>

<script>
import { cmmRoutes } from '@/routes'
import DyConfirmPopup from './dy-confirm-popup'
import { isRelease } from '@/utils/env'

export default {
  name: 'DyGoodsSimilarPopup',
  components: { DyConfirmPopup },
  data() {
    return {
      show: false,
      goodsInfo: {},
      isRelease
    }
  },
  methods: {
    onOpen(info) {
      this.goodsInfo = info
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onFuncButton() {
      uni.navigateTo({
        url: `/pagesC/query/index?searchType=0&keyword=${encodeURIComponent(this.goodsInfo.detail_url)}`
      })
    },
    onGoDetail() {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: this.goodsInfo.product_id_enc,
          from_index: 0
        },
        {
          cover: this.goodsInfo.cover ?? ''
        }
      )
    },
    onClickAgree() {
      this.$refs.dyConfirmPopupRef.onOpen()
    }
  }
}
</script>

<style scoped></style>
