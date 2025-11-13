<template>
  <div>
    <div
      v-if="overTop"
      :style="{
        height: topFoldHeight + 'rpx',
        boxShadow: overTop && !overTimeBottom ? '0 3px 11px rgb(147 147 147 / 15%)' : 'none'
      }"
      class="top-card-fold flex w100p"
    >
      <div
        class="flex justify-content-center align-items-center flex-1"
        :style="{ filter: topIconFlag ? 'blur(4px)' : 'none' }"
      >
        <img
          style="width: 58rpx; height: 58rpx; border: 1px solid #ccc; border-radius: 8rpx"
          :src="item.cover"
          alt=""
        />
        <!--        <cmm-image :src="item.cover | cdnImgResize(58)" width="58rpx" height="58rpx" border-radius="8"></cmm-image>-->
        <div class="c333 fs28 font-weight-600 ellipsis-1 flex-1 ml22 pr20">
          {{ item.shop_title }}
        </div>
      </div>
      <div style="width: 32rpx; height: 32rpx" class="flex mr30" @click="toggleTopFold">
        <img v-if="!topIconFlag" class="w100p h100p" src="@cdn?2e060cf312d0" alt="" />
        <img v-else class="w100p h100p" src="@cdn?9bd7f3a33e89" alt="" />
      </div>
    </div>
    <div :style="{ height: topUnFoldHeight + 'rpx' }" class="top-card-unfold">
      <div>
        <div class="flex overflow-hidden relative">
          <div>
            <img
              style="width: 108rpx; height: 108rpx; border: 1px solid #ccc; border-radius: 16rpx"
              :src="item.cover"
              alt=""
            />
          </div>
          <div class="flex flex-direction-column flex-1 justify-content-space-between ml24">
            <div class="c333 fs28 font-weight-600 ellipsis-1">
              {{ item.shop_title }}
            </div>
            <div class="font-weight-400">
              <span class="fs24 c999">商家体验分</span>
              <span class="fs28 c333 num-font">{{ item.shop_score }}</span>
            </div>
          </div>
          <div class="watermark">
            <img style="width: 180rpx; height: 100rpx" src="@cdn?49a229b6f15a" alt="" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getNumberShow } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import { FROMINDEX_MINIPROGRAM_BOMB_LIST } from '@/utils/const/from-index'

export default {
  name: 'TopTitle',
  props: {
    topUnFoldHeight: {
      type: Number
    },
    topFoldHeight: {
      type: Number
    },
    overTop: {
      type: Boolean
    },
    overTimeBottom: {
      type: Boolean
    },
    item: {
      type: Object
    }
  },
  data() {
    return {
      topIconFlag: false
    }
  },
  methods: {
    getNumberShow,
    toggleTopFold() {
      this.topIconFlag = !this.topIconFlag
    },
    goToDetail({ product_id, product_url }) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: FROMINDEX_MINIPROGRAM_BOMB_LIST
        },
        {
          cover: product_url ?? ''
        }
      )
    }
  }
}
</script>

<style lang="scss" scoped>
.watermark {
  position: absolute;
  right: 0;
  bottom: 0;
}

.top-card-unfold {
  padding: 32rpx 24rpx 0;
  background-color: #fff;
  box-sizing: border-box;
}

.top-card-fold {
  position: fixed;
  top: 0;
  z-index: 20000;
  display: flex;
  padding: 24rpx 32rpx;
  background-color: #fff;
  box-sizing: border-box;
  justify-content: center;
  align-items: center;
  //border-radius: 0 0 24rpx 24rpx;
}
</style>
