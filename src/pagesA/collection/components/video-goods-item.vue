<template>
  <div class="goods-item bg-f br24" @click="gotoDetail">
    <div class="flex w100p">
      <div style="width: 240rpx; height: 320rpx" class="relative">
        <cmm-image
          :src="item.cover | cdnImgResize(200)"
          width="240rpx"
          height="320rpx"
          border-radius="16rpx"
        ></cmm-image>
        <div class="absolute video-info-box flex align-items-center justify-content-space-between">
          <img src="@cdn?20acc86ae4de" style="width: 28rpx; height: 32rpx" class="ml20" />
          <div class="mr16 cfff fs24">{{ sec2Time(item.duration / 1000) }}</div>
        </div>
      </div>
      <div class="ml16 flex-1" style="width: 0">
        <div class="title-box c333 fs32 font-weight-600 ellipsis-2">{{ item.aweme_title }}</div>
        <div class="flex justify-content-space-between mt16">
          <div class="c666 fs26 flex-1 ellipsis-1">{{ item.nickname }}</div>
          <div class="c666 fs26 ml24">粉丝{{ getNumberShow(item.follower_count) }}</div>
        </div>
        <div class="rank mt104 flex align-items-center">
          <div class="flex-1">
            <div class="c666 fs24">销量</div>
            <div class="c333 font-weight-600 fs28">
              {{ getNumberShow(item.volume) }}
            </div>
          </div>
          <div class="flex-1">
            <div class="c666 fs24">点赞</div>
            <div class="c333 font-weight-600 fs28">{{ getNumberShow(item.digg_count) }}</div>
          </div>
          <div class="flex-1">
            <div class="c666 fs24">评论</div>
            <div class="c333 font-weight-600 fs28">{{ getNumberShow(item.comment_count) }}</div>
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="item.product_title.length > 0"
      class="tips flex mt24 align-items-center"
      @click.stop="gotoProductDetail"
    >
      <img src="@cdn?6c7fc92c3153" style="width: 32rpx; height: 32rpx" class="ml20 mr20" />
      <div class="flex-1 ellipsis c333 fs20">{{ item.product_title }}</div>
      <u-icon name="arrow-right" style="color: #333" class="ml20 mr20"></u-icon>
    </div>
  </div>
</template>

<script>
import { getNumberShow, sec2Time } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { mapGetters } from 'vuex'

export default {
  name: 'VideoGoodsItem',
  props: {
    item: {
      type: Object,
      required: true
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser'])
  },
  methods: {
    getNumberShow,
    sec2Time,
    gotoDetail() {
      cmmRoutes.nav2_material_detail(this.item.aweme_id)
    },
    gotoProductDetail() {
      console.log('item', this.item)
      const f = false
      if (f) {
        //是精选的品
        cmmRoutes.nav2_goods_detail({
          product_id: this.item.promotion_id
        })
      } else {
        uni.navigateToMiniProgram({
          appId: 'wxad655dcf180ba09b',
          path: '/pages/promotion/detail?id=' + this.item.promotion_id,
          envVersion: require('@/../get-version-env')(),
          success: (res) => {
            // 打开成功
            console.log('打开成功', res)
          },
          fail: (err) => {
            console.log(err)
          }
        })
      }
    }
  }
}
</script>

<style scoped lang="scss">
.goods-item {
  position: relative;
  z-index: 2;
  width: 676rpx;
  padding: 12rpx;

  .video-info-box {
    bottom: 12rpx;
    left: 12rpx;
    width: 216rpx;
    height: 64rpx;
    background: rgb(0 0 0 / 50%);
    border-radius: 16rpx;
  }

  .tips {
    width: 676rpx;
    height: 72rpx;
    background: rgb(254 182 125 / 10%);
    border-radius: 16rpx;
  }
}
</style>
