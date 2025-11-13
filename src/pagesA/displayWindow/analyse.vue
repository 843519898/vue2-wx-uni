<template>
  <div class="page-background-F5F5F5 overflow-hidden">
    <!-- 卡片1：商品信息 -->
    <view class="box" @click="onDetail">
      <div class="flex justify-content-space-between">
        <view class="flex align-items-center mb24">
          <image :src="item.shop_icon" class="br8 mr8" style="width: 40rpx; height: 40rpx" />
          <text class="c333 fs24">{{ item.shop_name }}</text>
        </view>
        <div>
          <span class="fs24 c666 mr10">详情</span>
          <img src="@cdn?9e9c0124240e" style="width: 10rpx; height: 16rpx" />
        </div>
      </div>
      <view class="flex mt28 ml8">
        <u--image
          :src="hasPath(['cover'], item) ? item.cover : ''"
          width="160rpx"
          height="160rpx"
          radius="16rpx"
        />
        <view class="flex flex-direction-column ml24 justify-content-space-between">
          <view class="ellipsis c333 fs28 font-weight-500" style="width: 469rpx">{{
            hasPath(['title'], item) ? item.title : '--'
          }}</view>
          <view class="flex justify-content-space-between c999 mt31 fs24">
            <text>价格¥{{ hasPath(['price'], item) ? formatPenny(item.price) : '--' }}</text>
            <text v-if="!item.is_jx_product">公开佣金：{{ item.cos_ratio }}%</text>
            <text v-else-if="item.activity_cos_ratio">当前佣金：{{ item.cos_ratio }}%</text>
          </view>
          <view class="flex mt13 justify-content-space-between align-items-center">
            <view class="flex align-items-baseline cf03924">
              <text class="fs24">赚</text>
              <view class="fs28 num-font ml4"
                >¥<text class="fs36">{{
                  hasPath(['activity_cos_fee'], item)
                    ? formatPenny(item.activity_cos_fee)
                    : formatPenny(item.cos_fee)
                }}</text></view
              >
            </view>
            <view v-if="item.is_jx_product" class="flex align-items-center fs24 c333">
              <text>{{ item.activity_cos_ratio ? '蝉选高佣佣金' : '蝉选专属佣金' }}</text>
              <view class="ml8">{{ item.activity_cos_ratio || item.cos_ratio }}%</view>
            </view>
          </view>
        </view>
      </view>
    </view>
    <!-- 卡片2：数据分析 -->
    <view class="top-info-box mt24 mr24 ml24">
      <view class="pt50 pb40 pl30 pr20 relative">
        <image
          src="@cdn?f640ba9a0720"
          class="absolute"
          style="top: 32rpx; right: 110rpx; width: 235rpx; height: 192rpx; pointer-events: none"
        />
        <view class="flex align-items-center">
          <view class="fs28" style="color: #ffd7c7">30日预估佣金</view>
          <view class="num-font ml16 cfff fs40">{{
            formatPenny(path(['statistics', 'day30_estimated_commission'], item))
          }}</view>
        </view>
        <view class="grid-four mt50">
          <view>
            <view class="cfff num-font fs32">{{
              getNumberShow(path(['statistics', 'yesterday_volume'], item))
            }}</view>
            <view class="cfff mt10 fs24">昨日销量</view>
          </view>
          <view>
            <view class="cfff num-font fs32">{{ getNumberShow(path(['statistics', 'day7_volume'], item)) }}</view>
            <view class="cfff mt10 fs24">7日销量</view>
          </view>
          <view>
            <view class="cfff num-font fs32">{{ getNumberShow(path(['statistics', 'day30_volume'], item)) }}</view>
            <view class="cfff mt10 fs24">30日销量</view>
          </view>
          <view>
            <view class="cfff num-font fs32">{{ path(['statistics', 'day30_refund_ratio'], item) || '--' }}%</view>
            <view class="cfff mt10 fs24">退货率</view>
          </view>
        </view>
      </view>
    </view>
    <!-- 卡片3：数据趋势 -->
    <view class="box">
      <view class="flex justify-content-space-between align-items-center mb20">
        <view class="flex align-items-center">
          <image
            :src="require('@cdn?4d295beed6d4')"
            style="max-width: 30rpx; max-height: 30rpx; min-width: 30rpx; min-height: 30rpx"
          ></image>
          <text class="fs28 c333 font-weight-500 ml18">30天数据趋势</text>
        </view>
        <view>
          <view class="flex align-items-center justify-content-center">
            <u-subsection
              :list="echartList"
              :current="echartSelectedIndex"
              item-width="100rpx"
              bg-color="#F5F5F5"
              active-color="#fff"
              @change="selectEChartItem"
            />
          </view>
        </view>
      </view>
      <no-data-com v-if="!productInfo.daily_data.length > 0" padding-top="0rpx"></no-data-com>
      <uni-ec-canvas
        v-else-if="echartSelectedIndex === 0"
        ref="uni-ec-canvas"
        :force-use-old-canvas="forceUseOldCanvas"
        class="uni-ec-canvas"
        canvas-id="uni-ec-canvas"
        :ec="setData(echartSelectedIndex)"
        @inited="initedChart"
      ></uni-ec-canvas>
      <uni-ec-canvas
        v-else
        ref="uni-ec-canvas"
        :force-use-old-canvas="forceUseOldCanvas"
        class="uni-ec-canvas"
        canvas-id="uni-ec-canvas1"
        :ec="setData(echartSelectedIndex)"
        @inited="initedChart"
      ></uni-ec-canvas>
    </view>
    <!-- 卡片4：热推榜 -->
    <view class="box">
      <view class="flex justify-content-space-between align-items-center mb20">
        <view class="flex align-items-center">
          <image
            :src="require('@cdn?6533e243c84f')"
            style="max-width: 30rpx; max-height: 30rpx; min-width: 30rpx; min-height: 30rpx"
          ></image>
          <text class="fs28 c333 font-weight-500 ml18">30天热推榜</text>
        </view>
        <view class="flex align-items-center justify-content-center">
          <u-subsection
            :list="hotList"
            :current="hotSelectedIndex"
            item-width="100rpx"
            bg-color="#F5F5F5"
            active-color="#fff"
            @change="selectHotItem"
          />
        </view>
      </view>
      <!-- 达人 -->
      <template v-if="hotSelectedIndex === 0">
        <no-data-com v-if="!hotPersonList.length > 0" padding-top="0rpx"></no-data-com>
        <table v-else class="u-table">
          <tr class="u-tr-th">
            <th>达人昵称</th>
            <th>预估销量</th>
            <th>预估销售额</th>
          </tr>
          <tr v-for="(item, index) in hotPersonList" :key="index" class="u-tr-th">
            <td class="table-ellipsis">
              <view class="table-image">
                <image :src="item.avatar" style="width: 100%; height: 100%; border-radius: 50%"></image>
              </view>
              <view style="width: 150rpx" class="ellipsis-1">{{ item.nickname }}</view>
            </td>
            <td>{{ getNumberShow(item.volume) }}</td>
            <td>{{ getNumberShow(keepTwoFloat(item.amount)) }}</td>
          </tr>
        </table>
      </template>
      <!-- 直播间 -->
      <template v-else>
        <no-data-com v-if="!hotLiveList.length > 0" padding-top="0rpx"></no-data-com>
        <table v-else class="u-table">
          <tr class="u-tr-th">
            <th style="min-width: 200rpx">直播</th>
            <th style="min-width: 200rpx">达人</th>
            <th>销量</th>
          </tr>
          <tr v-for="(item, index) in hotLiveList" :key="index" class="u-tr-th">
            <td class="table-ellipsis">
              <view class="table-image">
                <image :src="item.live_cover" style="width: 100%; height: 100%; border-radius: 50%"></image>
              </view>
              <view style="width: 150rpx" class="ellipsis-1">{{ item.room_title }}</view>
            </td>
            <td class="table-ellipsis">
              <view class="table-image">
                <image :src="item.avatar" style="width: 100%; height: 100%; border-radius: 50%"></image>
              </view>
              <view style="width: 150rpx" class="ellipsis-1">{{ item.nickname }}</view>
            </td>
            <td>{{ getNumberShow(item.volume) }}</td>
            <!--          <u-td>{{ getNumberShow(keepTwoFloat(item.amount)) }}</u-td>-->
          </tr>
        </table>
      </template>
    </view>
    <!--底部橱窗模块-->
    <view style="height: 120rpx"></view>
    <view
      class="bottom-view flex justify-content-space-between align-items-center pt18 pb18 safe-area-inset-bottom"
    >
      <view class="flex ml39">
        <view class="flex flex-direction-column align-items-center mr67" @click.stop="stick">
          <image :src="require('@cdn?f7c2f323fc47')" style="width: 38rpx; height: 38rpx" />
          <view class="fs20 c666">置顶</view>
        </view>
        <view class="flex flex-direction-column align-items-center" @click.stop="del">
          <image :src="require('@cdn?4b40ccc9908e')" style="width: 38rpx; height: 38rpx" />
          <view class="fs20 c666">删除</view>
        </view>
      </view>
      <view
        v-if="jx_activity_url"
        class="btn-bgff7 br43 flex justify-content-center align-items-center mr24 cfff fs28"
        style="width: 284rpx; height: 85rpx"
        @click.stop="change"
        >换蝉选高佣</view
      >
    </view>
  </div>
</template>

<script>
import Vue from 'vue'
import echartOption from './chart-config/line-chart-option'
import { getHotLiveStreaming, getIntelligentPerson, getSpread } from '@/services/module/person'
import { lastNDay } from '@/utils/date'
import { formatPenny, getNumberShow, keepTwoFloat } from '@/utils/tools'
import { hasPath, path } from 'ramda'
import { addRecStoreGoods, delStore, stickTop } from '@/services/module/store'
import { SOURCE_MINIPROGRAM_SHOWCASE_REPLACE, SOURCE_MINIPROGRAM_SHOWCASE_TOP } from '@/utils/const/add-source'
import { cmmRoutes } from '@/routes'

/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  name: 'Analyse',
  components: {
    uniEcCanvas
  },
  data() {
    return {
      product_id: '',
      access_id: '',
      promotion_id: '',
      jx_activity_url: '',
      echartSelectedIndex: 0,
      echartList: [
        {
          name: '订单量',
          key: 'order_num',
          title: '订单量'
        },
        {
          name: '达人',
          key: 'kol_num',
          title: '达人数'
        }
      ],
      productInfo: {
        dy_overview: {},
        statistics: {},
        daily_data: []
      },
      dateTime: {
        start_date: this.lastNDay(30)[0],
        end_date: this.lastNDay(30)[1],
        day: 30
      },
      // 热推达人列表
      hotPersonList: [],
      // 直播间数据
      hotLiveList: [],
      hotList: [
        {
          key: 'hotPersonList',
          name: '达人'
        },
        {
          key: 'hotLiveList',
          name: '直播间'
        }
      ],
      hotSelectedIndex: 0,
      item: {}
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
  onLoad(query) {
    console.log('query', query)
    this.access_id = +query.access_id
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('analyse', (data) => {
      console.log('analyse', data)
      this.item = data
      this.product_id = data.product_id_str
      this.promotion_id = data.promotion_id_str
      this.jx_activity_url = data.jx_activity_url
      this.getSpread()
      this.getIntelligentPerson()
      this.getHotLiveStreaming()
    })
  },
  methods: {
    selectEChartItem(index) {
      this.echartSelectedIndex = index
    },
    setData(index) {
      return do {
        if (index === 0) {
          echartOption(
            this.item.daily_statistics,
            this.productInfo.daily_data,
            this.echartList[index].key,
            this.echartList[index].title
          )
        } else {
          echartOption([], this.productInfo.daily_data, this.echartList[index].key, this.echartList[index].title)
        }
      }
    },
    initedChart(chart) {},
    async getSpread() {
      const { product_id } = this
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getSpread({
          product_id,
          day_type: 3
        })
        this.productInfo = data
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      }
    },
    selectHotItem(index) {
      this.hotSelectedIndex = index
    },
    // 获取热推达人列表
    async getIntelligentPerson() {
      try {
        const { product_id } = this
        const { start_date, end_date } = this.dateTime
        const {
          data: { data, errCode, errMsg }
        } = await getIntelligentPerson({
          product_id,
          start_date,
          end_date
        })
        this.hotPersonList = data.list ?? []
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      }
    },
    // 获取直播间列表
    async getHotLiveStreaming() {
      try {
        const { product_id } = this
        const { start_date, end_date } = this.dateTime
        const {
          data: { data, errCode, errMsg }
        } = await getHotLiveStreaming({
          product_id,
          start_date,
          end_date
        })
        this.hotLiveList = data.list ?? []
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      }
    },
    async stick() {
      try {
        uni.showLoading({
          title: '加载中'
        })
        const {
          data: { errMsg, errCode }
        } = await stickTop({
          access_id: this.access_id,
          add_source: SOURCE_MINIPROGRAM_SHOWCASE_TOP,
          products: [{ product_id: this.product_id }]
        })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.$emit('refreshDisplayWindow', { text: '置顶成功' })
        uni.navigateBack({ delta: 1 })
      } catch (e) {
        console.log(e)
      } finally {
        uni.hideLoading()
      }
    },
    //删除
    async del() {
      try {
        uni.showLoading({
          title: '加载中'
        })
        const {
          data: { errMsg, errCode }
        } = await delStore({
          access_id: this.access_id,
          add_source: 6,
          products: [
            {
              product_id: this.product_id,
              promotion_id: this.promotion_id
            }
          ]
        })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.$emit('refreshDisplayWindow', { text: '删除成功' })
        uni.navigateBack({ delta: 1 })
      } catch (e) {
        console.log(e)
      } finally {
        uni.hideLoading()
      }
    },
    // 换高佣
    async change() {
      try {
        uni.showLoading({
          title: '加载中'
        })
        const {
          data: { errMsg, errCode }
        } = await addRecStoreGoods({
          access_id: this.access_id,
          add_source: SOURCE_MINIPROGRAM_SHOWCASE_REPLACE,
          products: [
            {
              product_id: this.product_id,
              activity_url: this.jx_activity_url,
              old_cos_ratio: this.item.cos_ratio || 0,
              new_cos_ratio: this.item.activity_cos_ratio || 0,
              product_price: this.item.price || 0,
              add_cos_fee:
                ((this.item.activity_cos_ratio || 0) - (this.item.cos_ratio || 0)) * (this.item.price || 0) || 0
            }
          ]
        })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.$emit('refreshDisplayWindow', { text: '换高佣成功' })
        uni.navigateBack({ delta: 1 })
      } catch (e) {
        console.log(e)
      } finally {
        uni.hideLoading()
      }
    },
    onDetail() {
      cmmRoutes.nav2_goods_detail(
        {
          product_id: this.product_id,
          from_index: 0
        },
        {
          cover: ''
        }
      )
    },
    formatPenny,
    lastNDay,
    getNumberShow,
    keepTwoFloat,
    path,
    hasPath
  }
}
</script>

<style scoped lang="scss">
::v-deep {
  .u-subsection {
    border-radius: 30rpx !important;
    //padding: 5rpx !important;

    .u-subsection__item {
      width: 144rpx;
    }

    .u-subsection__bar {
      background-color: #ff7752 !important;
      border-radius: 30rpx !important;
    }

    .u-subsection__item__text {
      padding: 20rpx;
    }
  }
}

.box {
  padding: 24rpx;
  margin: 24rpx 24rpx 0;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.uni-ec-canvas {
  display: block;
  width: 100%;
  height: 360rpx;
}

.bottom-view {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 999;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);
}

.top-info-box {
  background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
  border-radius: 16rpx;
  box-shadow: 0 10px 100px -10px rgb(255 119 82 / 50%);
}

.grid-four {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}
</style>
