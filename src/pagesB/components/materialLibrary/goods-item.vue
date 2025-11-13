<template>
  <div class="goods-item bg-f br24 mt24" @click="gotoDetail">
    <div v-if="!isRelease">
      {{ item.product_info.product_range === 1 }}
    </div>
    <div class="flex w100p">
      <div style="width: 240rpx; height: 320rpx" class="relative">
        <u--image :src="item.aweme_info.aweme_cover" width="240rpx" height="320rpx" :radius="8"></u--image>
        <div class="absolute video-info-box flex align-items-center justify-content-space-between">
          <img src="@cdn?20acc86ae4de" style="width: 28rpx; height: 32rpx" class="ml20" />
          <div class="mr16 cfff fs24">{{ sec2Time(item.aweme_info.duration) }}</div>
        </div>
      </div>
      <div class="ml16 flex-1" style="width: 0">
        <div class="title-box c333 fs32 font-weight-600 ellipsis-2">{{ item.aweme_info.aweme_title }}</div>
        <div class="flex justify-content-space-between mt16">
          <div class="c666 fs26 flex-1 ellipsis">{{ item.author_info.nickname }}</div>
          <div class="c666 fs26 ml24">粉丝{{ getNumberShow(item.author_info.follower_count) }}</div>
        </div>
        <div class="rank mt104 flex align-items-center">
          <div
            class="flex-1"
            :class="{
              'mr-10':
                !isWhiteUser &&
                item.aweme_info.product_volume_value &&
                item.aweme_info.product_volume_value.length > 5
            }"
          >
            <div class="c666 fs24">销量</div>
            <div class="c333 font-weight-600 fs28 whitespace-nowrap">
              {{
                isWhiteUser ? getNumberShow(item.aweme_info.product_volume) : item.aweme_info.product_volume_value
              }}
            </div>
          </div>
          <div class="flex-1">
            <div class="c666 fs24">点赞</div>
            <div class="c333 font-weight-600 fs28">{{ getNumberShow(item.aweme_info.digg_count) }}</div>
          </div>
          <div class="flex-1">
            <div class="c666 fs24">评论</div>
            <div class="c333 font-weight-600 fs28">{{ getNumberShow(item.aweme_info.comment_count) }}</div>
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="item.product_info.title.length > 0"
      class="tips flex mt24 align-items-center"
      @click.stop="gotoProductDetail"
    >
      <img src="@cdn?6c7fc92c3153" style="width: 32rpx; height: 32rpx" class="ml20 mr20" />
      <div class="flex-1 ellipsis c333 fs20">{{ item.product_info.title }}</div>
      <!--      <u-icon name="arrow-right" style="color: #333" class="ml20 mr20"></u-icon>-->
      <img src="@cdn?5be7157bf0d5" style="width: 28rpx; height: 28rpx" class="mr12" />
    </div>
  </div>
</template>

<script>
import { getNumberShow, sec2Time } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { isRelease } from '@/utils/env'
import { SOURCE_POSITION_INSPIRATION_CARD_TO_DETAIL } from '@/utils/source-point/const'
import { FROM_INDEX_1110 } from '@/utils/const/from-index'
import { mapGetters } from 'vuex'

export default {
  name: 'GoodsItem',
  props: {
    item: {
      type: Object,
      required: true
    }
  },

  data() {
    return {
      isRelease
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser'])
  },
  methods: {
    getNumberShow,
    sec2Time,
    gotoDetail() {
      cmmRoutes.nav2_material_detail(this.item.aweme_info.aweme_id)
    },
    gotoProductDetail() {
      console.log('item', this.item)
      const f = this.item.product_info.product_range === 1
      if (f) {
        //是精选的品
        cmmRoutes.nav2_goods_detail({
          product_id: this.item.product_info.promotion_id,
          from_index: FROM_INDEX_1110,
          source_position: SOURCE_POSITION_INSPIRATION_CARD_TO_DETAIL
        })
      } else {
        const path = '/pages/promotion/detail?id=' + this.item.product_info.promotion_id
        console.log('path', path)
        uni.navigateToMiniProgram({
          appId: 'wxad655dcf180ba09b',
          path,
          envVersion: require('../../../../get-version-env')(),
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
  padding: 24rpx;

  .video-info-box {
    bottom: 12rpx;
    left: 12rpx;
    width: 216rpx;
    height: 64rpx;
    background: rgb(0 0 0 / 50%);
    border-radius: 16rpx;
  }

  .tips {
    width: 638rpx;
    height: 72rpx;
    background: rgb(254 182 125 / 10%);
    border-radius: 16rpx;
  }
}
</style>
