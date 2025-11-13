<template>
  <div class="goods">
    <div class="pt24 pl24 pr24">
      <div class="flex">
        <u--image
          :src="shopItem.cover | cdnImgResize(200)"
          width="240rpx"
          height="240rpx"
          radius="20rpx"
          class="flex-shrink-0"
        ></u--image>
        <div class="ml24 flex flex-direction-column flex-1">
          <div>
            <div class="ellipsis-1 fs32 font-weight-600 c333" style="max-width: 400rpx">{{ shopItem.title }}</div>
            <div class="fs32 num-font c333 font-weight-600 mt8">
              ¥<span class="ml4 num-font">{{ shopItem.price / 100 }}</span>
            </div>
          </div>
          <div class="flex mt36">
            <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6">
              {{ shopItem.activity_cos_ratio ? '蝉选高佣' : '公开佣金' }}
              <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                >{{ shopItem.activity_cos_ratio || shopItem.cos_ratio }}%</span
              >
            </div>
            <div v-if="isRelease" class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6 ml8">
              赚
              <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                >¥{{ (shopItem.activity_cos_fee || shopItem.cos_fee) / 100 }}</span
              >
            </div>
          </div>
          <div class="flex align-items-center nowrap justify-content-space-between">
            <span class="fs26 c666"
              >30日销量<span class="font-weight-600 c333 fs28 ml8">{{
                shopItem.day30_volume > 0 ? getNumberShow(shopItem.day30_volume) : '-'
              }}</span></span
            >
            <uni-ec-canvas
              v-if="hasPath(['info30_list'], shopItem)"
              ref="uni-ec-canvas"
              :force-use-old-canvas="forceUseOldCanvas"
              class="uni-ec-canvas"
              :canvas-id="'uni-ec-canvas'"
              :ec="setData(shopItem)"
              style="width: 200rpx; height: 74rpx"
            />
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="shopItem.recommend_tags && shopItem.recommend_tags.length"
      class="flex pl24 pb32"
      style="min-height: 50rpx"
      @click.stop="moreFlag = !moreFlag"
    >
      <div class="flex flex-1 fs20 cff5110 flex-flow-row-wrap overflow-hidden">
        <div
          v-for="(item, index) in shopItem.recommend_tags"
          :key="index"
          class="br4 pt2 pb2 pl8 pr8 mt8 mr16 bgfff brand-box flex align-items-center"
        >
          <div class="ellipsis-1">{{ item.tag_name }}</div>
        </div>
      </div>
      <image
        v-if="shopItem.recommend_tags.length > 2"
        :src="require('@cdn?dafb18bc34f1')"
        class="ml2 mt12 mr24"
        style="width: 20rpx; height: 20rpx; transition: 500ms ease"
        :style="{ transform: moreFlag ? 'rotate(180deg)' : '' }"
      />
    </div>
    <div class="flex justify-content-end mr24 pb40">
      <div class="del-btn flex justify-content-center align-items-center c666 font-weight-600 fs28" @click="del">
        删除
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import { hasPath, map } from 'ramda'
import { getNumberShow } from '@/utils/tools'
import echartOption from '../../../chart-config/home/line-chart-option.js'
import { isRelease } from '@/utils/env'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'DetailItem',
  components: {
    uniEcCanvas
  },
  props: {
    shopItem: Object,
    favId: String
  },
  data() {
    return {
      moreFlag: false,
      isRelease
    }
  },
  computed: {
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
    }
  },
  methods: {
    hasPath,
    getNumberShow,
    del() {
      this.$emit('del', this.shopItem.product_id)
    },
    setData({ info30_list } = {}) {
      return echartOption(info30_list)
    },
    recommend_reason(shopItem) {
      if (!shopItem.recommend_tags) return '-'
      let str = ''
      shopItem.recommend_tags
        |> map((item) => {
          str += item.tag_name + ';'
        })
      if (!str.length) return '-'
      return str
    }
  }
}
</script>

<style scoped lang="scss">
.goods {
  background: #fff;
  border-radius: 24rpx;
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

  .type-top {
    background: rgb(254 182 125 / 10%);
    border-radius: 12rpx;
  }

  .item-label {
    color: #ff5628;
    background: rgb(255 95 95 / 8%);
    border-radius: 8rpx;
  }

  .item-no-label {
    color: #666;
    background: rgb(255 95 95 / 8%);
    border-radius: 8rpx;
  }

  .brand-box {
    display: flex;
    height: 40rpx;
    background: #fff;
    border: 1px solid rgb(255 81 16 / 20%);
    border-radius: 4rpx;
    justify-content: center;
    align-content: center;
  }

  .del-btn {
    width: 166rpx;
    height: 72rpx;
    border: 2rpx solid #bdbdbd;
    border-radius: 36rpx;
  }
}
</style>
