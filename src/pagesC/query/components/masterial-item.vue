<template>
  <div class="bg-f br24 ml24 mr24 mb24 p24" @click="gotoDetail(item)">
    <div class="flex">
      <div class="flex-shrink-0 relative">
        <u--image
          :src="item.aweme_cover | cdnImgResize(200)"
          width="240rpx"
          height="320rpx"
          radius="16rpx"
        ></u--image>
        <div class="img-cover flex align-items-center justify-content-space-between pl20 pr20">
          <img src="@cdn?07fe13cd91e5" style="width: 28rpx; height: 28rpx" class="flex-shrink-0" />
          <span class="cfff fs24">{{ sec2Time(item.duration / 1000) }}</span>
        </div>
      </div>
      <div class="ml16 flex justify-content-space-between flex-direction-column flex-1">
        <div>
          <div class="ellipsis-2 fs36 c333 font-weight-600">{{ item.aweme_title }}</div>
          <div class="mt16 flex justify-content-space-between">
            <span class="fs26 c666">{{ item.nickname }}</span>
            <span class="fs26 c666"
              >粉丝 <span class="ml10">{{ getNumberShow(item.follower_count) }}</span></span
            >
          </div>
        </div>
        <div>
          <div class="fs24 c666 flex">
            <span class="flex-1">销量</span>
            <span class="flex-1">点赞</span>
            <span class="flex-1">评论</span>
          </div>
          <div class="fs28 c333 flex font-weight-600">
            <span class="flex-1">{{
              isWhiteUser ? getNumberShow(item.total_volume) : item.total_volume_value
            }}</span>
            <span class="flex-1">{{ getNumberShow(item.digg_count) }}</span>
            <span class="flex-1">{{ getNumberShow(item.comment_count) }}</span>
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="item.product_title"
      class="br16 mt24 flex align-items-center p20"
      style="background: rgb(254 182 125 / 10%)"
      @click.stop="onClickDetail(item)"
    >
      <div class="flex-1 flex align-items-center">
        <img src="@cdn?beb1ff4313ce" style="width: 32rpx; height: 32rpx" />
        <span class="c333 fs20 ml20 ellipsis-1 relative" style="top: 3rpx">{{ item.product_title }}</span>
      </div>
      <img src="@cdn?11248d9d5976" style="width: 8rpx; height: 14rpx" />
    </div>
  </div>
</template>

<script>
import { getNumberShow, sec2Time } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { mapGetters } from 'vuex'

export default {
  name: 'MasterialItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser'])
  },
  methods: {
    getNumberShow,
    sec2Time,
    onClickDetail({ product_id }) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: 0
        },
        {
          cover: ''
        }
      )
    },
    gotoDetail({ aweme_id }) {
      cmmRoutes.nav2_material_detail(aweme_id)
    }
  }
}
</script>

<style lang="scss" scoped>
.img-cover {
  position: absolute;
  right: 12rpx;
  bottom: 12rpx;
  left: 12rpx;
  height: 64rpx;
  background: rgb(0 0 0 / 50%);
  border-radius: 16rpx;
}
</style>
