<template>
  <div class="pages pt24 page-background-F5F5F5">
    <!--商品-->
    <view class="goods-box flex flex-direction-row">
      <view class="mr24">
        <u--image :src="goodsInfo.cover" width="160rpx" height="160rpx" radius="8rpx"></u--image>
      </view>
      <view>
        <text class="goods-title ellipsis-3 fs28 font-weight-500">{{ goodsInfo.title }}</text>
        <view class="flex flex-direction-row justify-content-space-between cf03924">
          <view>
            <text>¥</text>
            <text class="fs40 font-weight-500">{{ goodsInfo.price_trans }}</text>
          </view>
          <view>
            <text class="mr8">高佣</text>
            <text class="fs40 font-weight-500">{{ goodsInfo.activity_cos_ratio_trans }}</text>
            <text>%</text>
          </view>
        </view>
      </view>
    </view>
    <!--物流-->
    <view v-if="activities && activities.length > 0" class="u-time-line-box">
      <u-steps direction="column" dot active-color="#FF5628" inactive-color="#969799">
        <u-steps-item
          v-for="(item, index) in activities"
          :key="index"
          node-top="2"
          :title="item.AcceptTime"
          :desc="item.AcceptStation"
        >
        </u-steps-item>
      </u-steps>
    </view>
    <NoDataCom v-else class="relative" style="top: 150rpx" />
  </div>
</template>

<script>
import { getDeliveryInfo } from '@/services/module/takeSample'
import NoDataCom from '@/components/common/no-data-com'

export default {
  name: 'Logistics',
  components: { NoDataCom },
  data() {
    return {
      activities: [],
      expressDelivery: {},
      apply_id: null,
      goodsInfo: {}
    }
  },
  onLoad(option) {
    const that = this
    that.apply_id = option.id
    that.getDeliveryInfo()
    // // #ifdef APP-NVUE
    // const eventChannel = that.$scope.eventChannel; // 兼容APP-NVUE
    // // #endif
    // #ifndef APP-NVUE
    const eventChannel = that.getOpenerEventChannel()
    // #endif
    eventChannel.on('emitGood', function (data) {
      that.goodsInfo = data.data
      console.log(that.goodsInfo)
    })
  },
  async onPullDownRefresh() {
    await this.getDeliveryInfo()
    uni.stopPullDownRefresh()
  },
  methods: {
    formatText(str) {
      //匹配手机号或者固话
      const phoneReg = /(1[0-9]{10})|([0-9]{3,4})?[0-9]{7,8}/g
      const templates = (text) => {
        return `<text class="cp">${text}</text>`
      }
      const aimlist = str.match(phoneReg)
      let strReg = str.replace(phoneReg, '%%stance%%')
      let textList = strReg.split('%%stance%%')
      if (textList && textList.length > 1) {
        let arr = []
        textList.forEach((item, index) => {
          arr.push(item)
          if (textList.length > index + 1) {
            arr.push(templates(aimlist[index]))
          }
        })
        textList = arr
      }
      return textList.join('')
    },

    getStatusText(key) {
      // 快递鸟状态码 0-无物流信息 2-在途 3-签收 4-问题件
      const obj = {
        0: '暂无物流信息',
        2: '正在派件',
        3: '已签收',
        4: '问题件'
      }
      return obj[key]
    },
    async getDeliveryInfo() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getDeliveryInfo({ apply_id: this.apply_id })
        if (!data.Success) return
        this.expressDelivery = data
        if (data?.Traces) {
          data.Traces = data.Traces.reverse()
        }
        this.activities = data?.Traces ?? []
        this.activities[this.activities.length - 1].color = '#FF5628'
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style scoped lang="scss">
@import 'style/conf';

.pages {
  background-color: #f5f5f5;
}

.goods-box {
  padding: 24rpx;
  margin: 0 24rpx 24rpx;
  background-color: #fff;
  border-radius: 16rpx;

  .goods-title {
    height: 120rpx;
  }
}

.u-time-line-box {
  padding: 24rpx;
  margin: 0 24rpx 24rpx;
  //::v-deep .u-time-axis {
  //  padding-left: 100rpx;
  //  position: relative;
  //  &::before {
  //    left: 30px;
  //  }
  //}
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 6px 22px -10px rgb(147 147 147 / 10%);

  .u-node {
    display: flex;
    width: 16rpx;
    height: 16rpx;
    background: #d0d0d0;
    border-radius: 100rpx;
    justify-content: center;
    align-items: center;
  }

  .uNodeActive {
    width: 24rpx;
    height: 24rpx;
    background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
  }

  .u-order-status {
    font-size: 32rpx;
    font-weight: bold;
  }

  .u-order-desc {
    margin-bottom: 6rpx;
  }

  .classCp {
    color: $primary-color;
  }
}
</style>
