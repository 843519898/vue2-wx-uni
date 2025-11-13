<template>
  <div class="relative">
    <div class="pt20">
      <div class="pt4">
        <div class="flex relative">
          <u--image
            :src="item.cover | cdnImgResize(180)"
            width="240rpx"
            height="240rpx"
            radius="20rpx"
            class="flex-shrink-0"
          ></u--image>
          <div class="ml24 flex flex-direction-column flex-1">
            <div>
              <div class="ellipsis-1 fs32 font-weight-600 c333">{{ item.title }}</div>
              <div class="fs32 num-font c333 font-weight-600 mt8">
                ¥<span class="ml4 num-font">{{ isShowSensitivePrice ? item.price / 100 : '??.?' }}</span>
              </div>
            </div>
            <div class="flex mt20">
              <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6">
                {{ item.jx_status === 2 ? '蝉选高佣' : '公开佣金'
                }}<span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                  >{{ item.jx_status === 2 ? item.activity_cos_ratio : item.cos_ratio }}%</span
                >
              </div>
              <div v-if="isRelease" class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6 ml8">
                预估佣金<span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                  >¥{{
                    item.jx_status === 2 ? Math.floor(item.activity_cos_fee) / 100 : Math.floor(item.cos_fee) / 100
                  }}</span
                >
              </div>
            </div>
            <div class="flex align-items-center nowrap justify-content-space-between mt12">
              <span class="fs26 c666"
                >30天销量<span class="font-weight-600 c333 fs28 ml8">{{
                  isWhiteUser
                    ? item.day30_volume > 0
                      ? getNumberShow(item.day30_volume)
                      : '-'
                    : item.day30_volume_value
                }}</span></span
              >
              <uni-ec-canvas
                v-if="info30_list.length"
                ref="uni-ec-canvas"
                :force-use-old-canvas="forceUseOldCanvas"
                class="uni-ec-canvas"
                :canvas-id="'uni-ec-canvas'"
                :ec="setData"
                style="width: 220rpx; height: 74rpx"
              ></uni-ec-canvas>
            </div>
          </div>
        </div>
      </div>
    </div>
    <u-line margin="16rpx 0 0 0"></u-line>
  </div>
</template>

<script>
import Vue from 'vue'
import echartOption from '../../../chart-config/home/line-chart-option'
import { formatNumber, getNumberShow } from '@/utils/tools'
import { hasPath, map } from 'ramda'
import { isRelease } from '@/utils/env'
import { getSpread } from '@/services/module/person.js'
import { mapGetters } from 'vuex'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'SimilarGoodsItem',
  components: {
    uniEcCanvas
  },
  props: {
    item: {
      type: Object,
      default: () => {
        return {}
      }
    },
    product_id: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      isRelease,
      info30_list: []
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser', 'isShowSensitivePrice']),
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
    },
    setData() {
      return echartOption(this.info30_list)
    }
  },
  mounted() {
    this.getSoreadMet()
  },
  methods: {
    formatNumber,
    getNumberShow,
    hasPath,
    async getSoreadMet() {
      const {
        data: { data, errCode, errMsg }
      } = await getSpread({
        product_id: this.product_id,
        day_type: 3
      })
      if (!errCode) {
        this.info30_list =
          data.daily_data
          |> map((item) => {
            return {
              date: item.date,
              sales: item.sales_num
            }
          })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.goods {
  background: #fff;
  border-radius: 24rpx;
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.item-label {
  color: #ff5628;
  white-space: nowrap;
  background: rgb(255 95 95 / 8%);
  border-radius: 8rpx;
}
</style>
