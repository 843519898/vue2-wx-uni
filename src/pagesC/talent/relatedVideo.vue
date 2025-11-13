<template>
  <div class="relative overflow-hidden page-background-F5F5F5">
    <div class="p24 bg-f" style="border-radius: 0 0 24rpx 24rpx">
      <div>
        <div class="flex">
          <u--image
            :src="item.cover | cdnImgResize(140)"
            width="240rpx"
            height="240rpx"
            radius="20rpx"
            class="flex-shrink-0"
          ></u--image>
          <div class="ml24 flex flex-direction-column flex-1">
            <div>
              <div class="ellipsis-1 fs32 font-weight-600 c333">{{ item.title }}</div>
              <div class="fs28 num-font c333 font-weight-600 mt8">
                ¥<span class="ml4 num-font">{{ isShowSensitivePrice ? getNumberShow(item.price) : '??.?' }}</span>
              </div>
            </div>
            <div class="flex mt36">
              <div v-if="item.is_jx_product" class="item-label flex align-items-baseline fs24 pt6 pr12 pb6 pl12">
                蝉选高佣
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']">{{ item.cos_ratio }}%</span>
              </div>
              <div
                v-else
                class="flex align-items-baseline fs24 pt6 pr12 pb6 pl12 c666 br8"
                style="background: #f5f5f5"
              >
                公开佣金
                <span :class="['c666', 'font-weight-600', 'ml8', 'fs26']">{{ item.cos_ratio }}%</span>
              </div>
              <div
                v-if="item.is_jx_product"
                class="item-label flex align-items-baseline fs24 pt6 pl12 pr12 pb6 ml8"
              >
                <span :class="['cf03924', 'font-weight-600', 'ml8', 'fs26']">¥{{ item.cos_fee }}</span>
              </div>
            </div>
            <div class="flex align-items-center nowrap justify-content-space-between mt12">
              <span class="fs26 c666 mr8"
                >30日销量<span class="font-weight-600 c333 fs28 ml8">{{
                  item.day30_volume > 0
                    ? isWhiteUser
                      ? getNumberShow(item.day30_volume)
                      : item.day30_volume_value
                    : '-'
                }}</span>
              </span>
              <uni-ec-canvas
                v-if="hasPath(['info30_list'], item)"
                ref="uni-ec-canvas"
                :force-use-old-canvas="forceUseOldCanvas"
                class="uni-ec-canvas flex-shrink-0"
                :canvas-id="'uni-ec-canvas'"
                :ec="setData(item)"
                style="width: 200rpx; height: 74rpx"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="flex justify-content-space-between mt24">
        <div
          v-for="(params, index) in queryParams"
          :key="params.aweme_id"
          class="flex align-items-center"
          @click="onChange(params, index)"
        >
          <div :class="['c666', 'fs24', current === index ? 'cff5628' : '']">{{ params.name }}</div>
          <div class="flex flex-direction-column ml6">
            <template v-if="current === index">
              <u-icon
                name="arrow-up-fill"
                size="16rpx"
                :color="order_by === 'desc' ? '#BABBBC' : '#FF5628'"
              ></u-icon>
              <u-icon
                name="arrow-down-fill"
                size="16rpx"
                :color="order_by === 'asc' ? '#BABBBC' : '#FF5628'"
              ></u-icon>
            </template>
            <template v-else>
              <u-icon name="arrow-up-fill" size="16rpx" color="#BABBBC"></u-icon>
              <u-icon name="arrow-down-fill" size="16rpx" color="#BABBBC"></u-icon>
            </template>
          </div>
        </div>
      </div>
    </div>
    <img
      src="@cdn?09468ea979e5"
      class="mt-16 -mb-4 m-auto ml-16"
      style="width: 710rpx; height: 140rpx"
      @click="goKjWechat"
    />
    <div class="pl20 pr20 pt24">
      <div v-for="(params, index) in item.report_awemes" :key="index">
        <related-video-item :item="params"></related-video-item>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import { getNumberShow } from '@/utils/tools'
import echartOption from '../chart-config/home/line-chart-option'
import { hasPath, sort } from 'ramda'
import RelatedVideoItem from './components/related-video-item'
import { mapGetters } from 'vuex'
import { cmmRoutes } from '@/routes'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'RelatedVideo',
  components: { RelatedVideoItem, uniEcCanvas },
  data() {
    return {
      item: {},
      current: 0,
      order_by: 'desc',
      queryParams: [
        {
          name: '销售额',
          key: 'amount'
        },
        {
          name: '销量',
          key: 'volume'
        },
        {
          name: '发布时间',
          key: 'create_time'
        }
      ]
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
    }
  },
  onLoad() {
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('acceptDataFromOpenerPage', (data) => {
      this.item = data.item
    })
  },
  methods: {
    hasPath,
    getNumberShow,
    setData({ info30_list } = {}) {
      return echartOption(info30_list)
    },
    onChange(params, index) {
      this.current = index
      this.order_by = this.order_by === 'desc' ? 'asc' : 'desc'
      switch (this.current) {
        case 0:
          const diff1 = (a, b) => {
            if (this.order_by === 'asc') {
              return a.amount - b.amount
            } else {
              return b.amount - a.amount
            }
          }
          this.item.report_awemes = this.item.report_awemes |> sort(diff1)
          break
        case 1:
          const diff2 = (a, b) => {
            if (this.order_by === 'asc') {
              return a.volume - b.volume
            } else {
              return b.volume - a.volume
            }
          }
          this.item.report_awemes = this.item.report_awemes |> sort(diff2)
          break
        case 2:
          const diff3 = (a, b) => {
            if (this.order_by === 'asc') {
              return Date.parse(new Date(a.create_time)) - Date.parse(new Date(b.create_time))
            } else {
              return Date.parse(new Date(b.create_time)) - Date.parse(new Date(a.create_time))
            }
          }
          this.item.report_awemes = this.item.report_awemes |> sort(diff3)
          break
      }
    },
    goKjWechat() {
      cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/3TfFKhOvWetrzocMppTljQ' })
    }
  }
}
</script>

<style scoped></style>
