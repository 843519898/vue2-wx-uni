<template>
  <view class="goods mt36" @click="onClickDetail">
    <template v-if="!shopItem.is_set_gray">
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
              <div class="ellipsis-1 fs32 font-weight-600 c333" style="max-width: 400rpx">
                {{ shopItem.title }}
              </div>
              <div class="fs32 num-font c333 font-weight-600 mt8">
                ¥<span class="ml4 num-font">{{
                  isShowSensitivePrice ? shopItem.activity_price / 100 : '??.?'
                }}</span>
              </div>
            </div>
            <div class="flex mt36">
              <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6">
                {{ shopItem.activity_cos_ratio ? '蝉选高佣' : '公开佣金' }}
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                  >{{ shopItem.activity_cos_ratio || shopItem.cos_ratio }}%</span
                >
              </div>
              <div class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6 ml8">
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']"
                  >¥{{ (shopItem.activity_cos_fee || shopItem.cos_fee) / 100 }}</span
                >
              </div>
            </div>
            <div class="flex align-items-center nowrap justify-content-space-between">
              <span class="fs26 c666"
                >30日销量<span class="font-weight-600 c333 fs28 ml8">{{
                  shopItem.day30_volume > 0
                    ? isWhiteUser
                      ? getNumberShow(shopItem.day30_volume)
                      : shopItem.day30_volume_value
                    : '-'
                }}</span>
              </span>
              <uni-ec-canvas
                v-if="path(['info30_list'], shopItem)"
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
        class="flex pl24 mt8"
        style="min-height: 50rpx"
        @click.stop="moreFlag = !moreFlag"
      >
        <div
          class="flex flex-1 fs20 cff5110 flex-flow-row-wrap overflow-hidden"
          :style="{
            minHeight: '50rpx',
            height: moreFlag ? 'auto' : '50rpx'
          }"
        >
          <div v-for="(item, index) in shopItem.recommend_tags" :key="index" class="br4 pl8 pr8 mr16 brand-box">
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
      <div class="flex justify-content-space-between align-items-center mr24 pb40 mt24">
        <div v-if="isSee" class="hasSee ml24 flex justify-content-center align-items-center c999 fs24">已查看</div>
        <div v-else></div>
        <div class="flex">
          <div
            class="mr16 fav-btn flex justify-content-center align-items-center c666 font-weight-600 fs28"
            @click.stop="fav"
          >
            {{ shopItem.is_fav ? '取消收藏' : '收藏' }}
          </div>
          <div
            class="add-btn flex justify-content-center align-items-center cfff font-weight-600 fs28"
            @click.stop="addWindow"
          >
            加橱窗
          </div>
        </div>
      </div>
    </template>
    <div v-else class="relative" @click.stop="badProductToast">
      <div class="pt24 pl24 pr24">
        <div class="flex relative">
          <u--image
            :src="shopItem.cover | cdnImgResize(200)"
            width="240rpx"
            height="240rpx"
            radius="20rpx"
            style="min-width: 240rpx; opacity: 0.2"
          ></u--image>
          <div class="ml24 flex flex-direction-column flex-1">
            <div>
              <div class="ellipsis-1 fs32 font-weight-600 c333" style="max-width: 400rpx; opacity: 0.4">
                {{ shopItem.title }}
              </div>
              <div class="fs32 num-font c333 font-weight-600 mt8" style="opacity: 0.4">
                ¥<span class="ml4 num-font">{{
                  isShowSensitivePrice ? shopItem.activity_price / 100 : '??.?'
                }}</span>
              </div>
            </div>
            <div class="flex mt36">
              <div class="item-label deActive flex align-items-baseline fs24 pt6 pl12 pr12 pb6">
                {{ shopItem.activity_cos_ratio ? '蝉选高佣' : '公开佣金' }}
                <span :class="['font-weight-600', 'ml8', 'fs26']"
                  >{{ shopItem.activity_cos_ratio || shopItem.cos_ratio }}%</span
                >
              </div>
              <div class="item-label deActive flex align-items-baseline fs24 pt6 pl12 pr12 pb6 ml8">
                <span :class="['font-weight-600', 'ml8', 'fs26']"
                  >¥{{ (shopItem.activity_cos_fee || shopItem.cos_fee) / 100 }}</span
                >
              </div>
            </div>
            <div class="flex align-items-center nowrap justify-content-space-between" style="opacity: 0.4">
              <span class="fs26 c666"
                >30日销量<span class="font-weight-600 c333 fs28 ml8">{{
                  shopItem.day30_volume > 0
                    ? isWhiteUser
                      ? getNumberShow(shopItem.day30_volume)
                      : shopItem.day30_volume_value
                    : '-'
                }}</span>
              </span>
              <uni-ec-canvas
                v-if="path(['info30_list'], shopItem)"
                ref="uni-ec-canvas"
                :force-use-old-canvas="forceUseOldCanvas"
                class="uni-ec-canvas"
                :canvas-id="'uni-ec-canvas'"
                :ec="setData(shopItem, 'rgba(153,153,153,0.4)')"
                style="width: 200rpx; height: 74rpx"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        v-if="shopItem.recommend_tags && shopItem.recommend_tags.length"
        class="flex pl24 pb24 mt8"
        style="min-height: 50rpx"
        @click.stop="moreFlag = !moreFlag"
      >
        <div
          class="flex flex-1 fs20 cff5110 flex-flow-row-wrap overflow-hidden"
          :style="{
            minHeight: '50rpx',
            height: moreFlag ? 'auto' : '50rpx'
          }"
        >
          <div
            v-for="(item, index) in shopItem.recommend_tags"
            :key="index"
            class="br4 pl8 pr8 mr16 brand-box deActive"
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

      <img
        src="@cdn?ef58429063e8"
        class="absolute"
        style="top: 76rpx; left: 76rpx; width: 122rpx; height: 122rpx"
      />
    </div>
  </view>
</template>

<script>
import { formatPenny, getNumberShow } from '@/utils/tools'
import { getJudgeSample } from '@/services/module/product'
import { mapGetters } from 'vuex'
import { map, path } from 'ramda'
import Vue from 'vue'
import echartOption from '../../chart-config/home/line-chart-option'
import { SourcePositionAction } from '@/utils/source-point/action'
import { isRelease } from '@/utils/env'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'GoodsItem',
  components: {
    uniEcCanvas
  },
  props: {
    source_position: String,
    shopItem: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      sold: true,
      need_fold: false,
      isGettingTakeSampleStatus: false,
      canSample: false,
      observer: null,
      isAppear: false,
      hasLoaded: false,
      moreFlag: false,
      isSee: false,
      isRelease
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info', 'isWhiteUser', 'isShowSensitivePrice']),
    recommend_reason() {
      if (!this.shopItem.recommend_tags) return '-'
      let str = ''
      this.shopItem.recommend_tags
        |> map((item) => {
          str += item.tag_name + ';'
        })
      if (!str.length) return '-'
      return str
    },
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
    }
  },
  watch: {
    recommend_reason() {
      this.$nextTick(() => {
        this.isEllipsis('recommend-reason', 'recommend-reason-txt')
      })
    }
  },
  created() {
    this.getTakeSampleStatus()
  },
  beforeDestroy() {
    this?.observer?.disconnect()
  },
  methods: {
    path,
    fav() {
      this.$emit('fav', this.shopItem)
    },
    setData({ info30_list } = {}, lineColor = '#FF8260') {
      return echartOption(info30_list, lineColor)
    },
    badProductToast() {
      uni.showToast({
        title: '该商品已失效',
        icon: 'none'
      })
    },
    onClickDetail() {
      this.$emit('onClickDetail', this.shopItem)
      this.isSee = true
    },
    copy() {
      this.$emit('copy', this.shopItem)
    },
    addWindow() {
      SourcePositionAction('AddShowcase', this.source_position)
      this.$emit('addWindow', this.shopItem)
    },
    async takeSample() {
      await this.getTakeSampleStatus(true)
      this.$emit('takeSample', this.shopItem, this.canSample)
    },
    async getTakeSampleStatus(needToast = false) {
      this.isGettingTakeSampleStatus = true
      if (!this.info?.phone || this.shopItem.jx_status !== 2) {
        this.canSample = false
        return
      }
      try {
        const { product_id } = this.shopItem
        const {
          data: { data, errCode, errMsg }
        } = await getJudgeSample({
          product_id
        })
        if (errCode !== 0) {
          if (needToast) {
            uni.showToast({
              title: errMsg,
              icon: 'none'
            })
          }
          return
        }
        console.log('judgeSample data', data)
        this.canSample = !!data
        console.log(this.canSample)
      } catch (e) {
        console.log(e)
      } finally {
        this.isGettingTakeSampleStatus = false
        this.hasLoaded = true
      }
    },
    /**
     * 文字是否被省略
     * */
    isEllipsis(id, id2) {
      const query = uni.createSelectorQuery().in(this)
      query
        .select(`#${id}`)
        .boundingClientRect()
        .select(`#${id2}`)
        .boundingClientRect()
        .exec((res) => {
          const allWidth = res[0].width
          const txtWidth = res[1].width
          const w = allWidth - txtWidth
          this.need_fold = w !== 0
        })
    },
    formatPenny,
    getNumberShow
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

    &.deActive {
      color: #ccc;
      background: #fff;
      border: 2rpx solid rgb(209 209 209 / 50%);
    }
  }

  .item-no-label {
    color: #666;
    background: rgb(255 95 95 / 8%);
    border-radius: 8rpx;

    &.deActive {
      color: #ccc;
      border: 1px solid rgb(209 209 209 / 50%);
    }
  }

  .brand-box {
    display: flex;
    height: 40rpx;
    background: #fff;
    border: 2rpx solid rgb(255 81 16 / 20%);
    border-radius: 4rpx;
    justify-content: center;
    align-items: center;

    &.deActive {
      color: #ccc;
      border: 1px solid rgb(209 209 209 / 50%);
    }
  }

  .fav-btn {
    width: 166rpx;
    height: 72rpx;
    border: 2rpx solid #bdbdbd;
    border-radius: 36rpx;
  }

  .hasSee {
    width: 110rpx;
    height: 48rpx;
    background: #f9f9f9;
    border-radius: 8rpx;
  }

  .add-btn {
    width: 166rpx;
    height: 72rpx;
    background: #ff5110;
    border-radius: 36rpx;
  }
}

.sales-box {
  padding: 2rpx 6rpx;
  background: #fff6f3;

  &.deActive {
    background: #f9f9f9;
  }
}

.recommend-box {
  .recommend-title {
    width: 96rpx;
    height: 40rpx;
    color: #fa8c16;
    border: 1rpx solid #fa8c16;

    &.sold-point {
      color: #ff5110;
      border: 1px solid #ff5110;
    }

    &.deActive {
      color: #ccc;
      border: 1px solid rgb(209 209 209 / 50%);
    }
  }

  .recommend-reason {
    width: 450rpx;
    height: 36rpx;
    line-height: 32rpx;

    &.deActive {
      width: 336rpx;
    }
  }
}

.line {
  height: 2rpx;
  background: #ebebeb;
  border-radius: 1rpx;
}

.takeSample,
.addUser {
  width: 160rpx;
  height: 60rpx;
  margin-left: 124rpx;
  border: 2rpx solid #d1d1d1;
  border-radius: 43rpx;
}

.addUser {
  margin-left: 20rpx !important;
  border: 2rpx solid #ff5110 !important;
}
</style>
