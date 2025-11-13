<template>
  <div class="goods">
    <!--    <div class="type-top pl24 pr24 flex align-items-center ml24 mr24 mb20 pt10 pb10" v-if="recommend_reason(shopItem) !== '-'">-->
    <!--      <img src="@cdn?f899801e4347" style="width: 44rpx;height: 44rpx">-->
    <!--      <div class="fs24 ml16" style="color: #584532;">{{ recommend_reason(shopItem) }}</div>-->
    <!--    </div>-->
    <div class="flex justify-content-space-between align-items-center pt24 pl24 pr24 pb24">
      <cx-radio
        :width="36"
        :value="getRadioValue(shopItem.product_id)"
        @change="clickRadio(shopItem.product_id)"
      />
      <img src="@cdn?cf9446d50133" style="width: 32rpx; height: 32rpx" @click="del(shopItem.product_id)" />
    </div>
    <div class="pt4 pl24 pr24 pb24">
      <div class="flex">
        <u--image
          :src="shopItem.cover | cdnImgResize(150)"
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
  </div>
</template>

<script>
import { hasPath, map } from 'ramda'
import { getNumberShow } from '@/utils/tools'
import CxRadio from '@/components/common/cx-radio.vue'
import Vue from 'vue'
import echartOption from '../../chart-config/home/line-chart-option.js'

import { isRelease } from '@/utils/env'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'PalletItem',
  components: { CxRadio, uniEcCanvas },
  props: {
    shopItem: Object,
    selectedIdList: Array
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
    setData({ info30_list } = {}) {
      return echartOption(info30_list)
    },
    getRadioValue(product_id) {
      return this.selectedIdList.includes(product_id)
    },
    del(product_id) {
      this.$emit('del', product_id)
    },
    clickRadio(product_id) {
      this.$emit('clickRadio', product_id)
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
    border: 1rpx solid #ff5110;
    justify-content: center;
    align-content: center;
  }
}
</style>
