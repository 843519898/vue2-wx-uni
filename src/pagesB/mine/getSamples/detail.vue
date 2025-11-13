<template>
  <!-- #ifndef H5 -->
  <div class="pages c333 fs24 page-background-F5F5F5 pl24 pr24" style="height: 100vh">
    <!-- #endif -->
    <!-- #ifdef H5 -->
    <div class="pages c333 fs24" :style="{ height: `calc(100vh - ${customBar})` }">
      <!-- #endif -->
      <view class="samples-box samples-box-1 pt32 pb32 pl24 pr24 cfff">
        <view class="flex flex-direction-row align-items-baseline justify-content-space-between">
          <view class="flex flex-direction-row align-items-baseline">
            <view class="fs36 mb16 mr24 font-weight-500">{{
              isDeliveryStatus(path(['list_status'], infoData))
            }}</view>
            <!--状态：4，显示：时间-->
            <view v-if="path(['list_status'], infoData) == 4" class="fs28 flex nowrap">
              还剩
              <u-count-down
                :time="timestamp * 1000"
                separator="zh"
                bg-color="unset"
                separator-size="24"
                color="#ffffff"
                separator-color="#ffffff"
                :show-minutes="false"
                :show-seconds="false"
                @change="onChange"
              >
                <view>
                  <text>{{ timeData.days }}天</text>
                  <text>{{ timeData.hours > 10 ? timeData.hours : '0' + timeData.hours }}时</text>
                  <text>{{ timeData.minutes }}分</text>
                  <text>{{ timeData.seconds }}秒</text>
                </view>
              </u-count-down>
            </view>
          </view>
          <!--有物流时间：express_number，显示：查看物流详情 -->
          <view
            v-if="hasPath(['apply_good', 'express_number'], infoData) ? infoData.apply_good.express_number : false"
            class="samples-btn flex flex-direction-row align-items-center"
            style="z-index: 3"
            @click="onToLogistics()"
          >
            <text class="mr6">查看物流详情</text>
            <image :src="require('@cdn?88241a210e06')" style="width: 8rpx; height: 16rpx"></image>
          </view>
        </view>
        <!--状态：6，关闭 -->
        <view v-if="path(['list_status'], infoData) == 6"> {{ path(['close_msg'], infoData) }}</view>
        <image :src="require('@cdn?b596338f8f6b')" class="image-bgc"></image>
      </view>

      <view class="samples-box pl24 pr24 pt24 pb24">
        <view class="flex flex-direction-row align-items-baseline mb20">
          <view class="fs28 mr24 font-weight-500"
            >{{ hasPath(['apply_good', 'address', 'name'], infoData) ? infoData.apply_good.address.name : '--' }}
          </view>
          <view class="fs30 font-weight-500"
            >{{ hasPath(['apply_good', 'address', 'phone'], infoData) ? infoData.apply_good.address.phone : '--' }}
          </view>
        </view>
        <view class="c999"
          >{{
            hasPath(['apply_good', 'address', 'address'], infoData) ? infoData.apply_good.address.address : '--'
          }}
        </view>
      </view>

      <view class="samples-box flex flex-direction-row pl24 pr24 pt24 pb24">
        <u--image
          class="flex flex-shrink-0 mr24"
          width="160rpx"
          height="160rpx"
          :src="path(['goods', 'cover'], infoData)"
          lazy-load
          radius="8rpx"
        ></u--image>
        <view class="ml12">
          <view class="flex ellipsis-1 font-weight-500 fs28">
            {{ hasPath(['goods', 'title'], infoData) ? infoData.goods.title : '--' }}
          </view>
          <view class="flex flex-direction-row justify-content-space-between align-items-start">
            <view class="samples-sku fs22 c999 ellipsis-2"
              >规格：{{
                hasPath(['apply_good', 'spec'], infoData) ? isSku(path(['apply_good', 'spec'], infoData)) : ''
              }}
            </view>
            <view class="flex align-items-center fs22 c999"
              >x{{ hasPath(['apply_good', 'num'], infoData) ? infoData.apply_good.num : '--' }}
            </view>
          </view>
          <view class="cf03924 flex align-items-baseline">
            <text class="mr8">高佣</text>
            <text class="fs40 font-weight-500"
              >{{
                hasPath(['goods', 'activity_cos_ratio'], infoData)
                  ? `${infoData.goods.activity_cos_ratio / 100}`
                  : '--'
              }}
            </text>
            <text>%</text>
          </view>
        </view>
      </view>

      <view class="samples-box samples-box-2 flex flex-direction-row align-items-center fs28">
        <view class="c999 ml24 mr72 flex flex-shrink-0">申请账号</view>
        <u-image
          width="48rpx"
          height="48rpx"
          :src="path(['user_open_info', 'avatar'], infoData)"
          lazy-load
          shape="circle"
        ></u-image>
        <view class="ml16 ellipsis-1">
          {{ hasPath(['user_open_info', 'nickname'], infoData) ? infoData.user_open_info.nickname : '&#45;&#45;' }}
        </view>
      </view>

      <view
        class="service-text cp flex justify-content-center text-decoration-line-underline"
        @click="onOpenCustomerService"
      >
        专属客服
      </view>

      <CustomerServicePopup ref="customerServicePopup" />
      <code-sample-popup ref="codeSamplePopup"></code-sample-popup>
      <!-- #ifndef H5 -->
    </div>
    <!-- #endif -->
    <!-- #ifdef H5 -->
  </div>
  <!-- #endif -->
</template>

<script>
import { getSampleInfo } from '@/services/module/takeSample'
import { hasPath, join, map, path } from 'ramda'
import dayjs from 'dayjs'
import CustomerServicePopup from '@/components/common/customer-service-popup'
import Vue from 'vue'
import { it } from 'partial-application.macro'
import { cmmRoutes } from '@/routes'
import CodeSamplePopup from '@/pagesB/components/take-sample/code-sample-popup.vue'
import { formatSeconds } from '@/utils/tools'

export default {
  name: 'Detail',
  components: {
    CodeSamplePopup,
    CustomerServicePopup
  },
  data() {
    return {
      customBar: Vue.prototype.customBar + Vue.prototype.statusBar - 1 + 'px',
      infoData: {},
      timestamp: 10000000,
      apply_id: null,
      timeData: {}
    }
  },
  onLoad(options) {
    console.log('options', options)
    this.apply_id = options.id
    this.getSampleInfo()
  },
  async onPullDownRefresh() {
    await this.getSampleInfo()
    uni.stopPullDownRefresh()
  },
  methods: {
    hasPath,
    path,
    formatSeconds,
    isSku(str) {
      const val = JSON.parse(str) ?? '--'
      return val |> map(it.spec_items[0]?.name ?? []) |> join(' ')
    },
    onOpenCustomerService() {
      // this.$refs.codeSamplePopup.onOpen()
      this.$refs.customerServicePopup.onOpen({
        title: '',
        img: require('@cdn?fe58e5c8496b'),
        desc: '长按二维码联系专属微信客服'
      })
    },
    onToLogistics() {
      cmmRoutes.nav2_logistics(this.infoData.apply_good.id, { data: this.infoData.goods })
    },
    isDeliveryStatus(val) {
      const obj = {
        2: '待发货',
        3: '快递中',
        4: '待交作业',
        5: '已完成',
        6: '已关闭',
        7: '待审核'
      }
      return obj[val]
    },
    async getSampleInfo() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getSampleInfo({ apply_id: this.apply_id })
        const [info] = data
        this.infoData = info
        this.infoData.apply_good.address = JSON.parse(this.infoData.apply_good.address)
        if (path(['list_status'], this.infoData) == 4) {
          this.timestamp = dayjs(this.infoData.end_submit_time).unix() - dayjs().unix()
        }
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        this.loading = false
      }
    },
    onChange(e) {
      this.timeData = e
    }
  }
}
</script>

<style scoped lang="scss">
.pages {
  position: relative;
  padding-top: 24rpx;
  background-color: #f5f5f5;
}

.samples-box {
  position: relative;
  min-height: 100rpx;
  margin: 0 auto 24rpx;
  //width: 702rpx;
  background-color: #fff;
  border-radius: 16rpx;
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

  .samples-sku {
    height: 66rpx;
  }
}

.samples-box-1 {
  min-height: 120rpx;
  background: linear-gradient(-90deg, #f03924 -15.18%, #ff7752 89.62%);
  box-shadow: 0 5px 50px -5px rgb(255 119 82 / 50%);
}

.samples-box-2 {
  background-image: url('~@cdn?bb97d3c07973');
  background-repeat: no-repeat;
  background-size: 190rpx 124rpx;
  background-position-x: right;
}

.image-bgc {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 177rpx;
  height: 120rpx;
}

.samples-btn {
  padding: 10rpx 16rpx;
  font-size: 24rpx;
  color: #fff;
  border: 1rpx solid #fff;
  border-radius: 30rpx;
}

.service-text {
  position: absolute;
  bottom: 64rpx;
  width: 100%;
}
</style>
