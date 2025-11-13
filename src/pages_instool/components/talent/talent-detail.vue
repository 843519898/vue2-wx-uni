<template>
  <view class="item bg-f br16 p24 relative flex">
    <view>
      <cmm-image
        :src="item.avatar | cdnImgResize(100)"
        shape="circle"
        width="128rpx"
        height="128rpx"
        border-radius="50%"
      />
      <template v-if="item.bring_product_level !== 'L0'">
        <view
          class="flex align-items-center justify-content-center"
          :class="computeLevel ? 'level-high' : 'level-little'"
        >
          <text class="num-font">{{ item.bring_product_level }}</text>
        </view>
      </template>
    </view>
    <view class="flex-1 ml28">
      <view class="flex justify-content-space-between">
        <view class="font-weight-500 c333 fs28">{{ item.author_nickname }}</view>
        <view class="flex">
          <text class="fs28 font-weight-600 c333">{{ getNumberShow(item.total_amount_7) }}</text>
          <template v-if="computeGmv !== 0">
            <view style="top: -10rpx" class="relative ml4 cf03924 font-weight-500">
              <img v-if="computeGmv > 0" src="@cdn?e69669b74835" style="width: 12rpx; height: 16rpx" />
              <img v-if="computeGmv < 0" src="@cdn?73b8331f0f2b" style="width: 12rpx; height: 16rpx" />
              <text :class="[computeGmv > 0 ? 'cf03924' : 'c18B72D', 'fs20']">{{
                getNumberShow(Math.abs(computeGmv))
              }}</text>
            </view>
          </template>
        </view>
      </view>
      <view class="flex justify-content-space-between align-items-center fs24 c999 mt8">
        <text>粉丝：{{ getNumberShow(item.follower_count) }}</text>
        <text>7日销售额</text>
      </view>
      <view class="fs24 c999 mt8 flex align-items-center"
        >抖音号：{{ item.author_unique_id }}
        <img
          class="ml4"
          :src="require('@cdn?360ef959f704')"
          style="width: 28rpx; height: 28rpx"
          @click.stop="copyToClipboard(item.author_unique_id)"
        />
      </view>
      <!--      <view class="fs24 c999 mt8">{{ formatCategory(item.bring_product_category) }}</view>-->
      <view class="flex nowrap fs24 mt8 flex-flow-row-wrap">
        <view :class="[formatStat(item.amount_7_stat), 'gmv', 'mr8']">{{ item.amount_7_stat }}</view>
        <view v-if="item.yesterday_liveshow_stat" class="gmv gmv-err mr8">昨日开播</view>
      </view>
      <view
        v-if="item.is_your_user"
        class="fs24 c333 font-weight-500 flex align-items-center mt16"
        @click="onContact"
      >
        <text>联系方式</text>
        <u-icon name="arrow-right" color="#333333" size="10"></u-icon>
      </view>
    </view>
    <image
      v-if="item.followed"
      class="followed"
      :src="require('@cdn?2f176a51ac94')"
      style="width: 122rpx; height: 122rpx"
    ></image>
    <contact-popup ref="contactPopup" />
  </view>
</template>

<script>
import { copyToClipboard, getNumberShow } from '@/utils/tools'
import ContactPopup from '@/pages_instool/components/talent/contact-popup'

export default {
  name: 'TalentDetail',
  components: { ContactPopup },
  props: {
    item: {
      type: Object,
      default: () => {
        return {}
      }
    },
    contactInfo: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  computed: {
    computeGmv() {
      if (this.item.total_amount_7 === undefined) {
        return 0
      }
      return Math.round((this.item.total_amount_7 - this.item.last_total_amount_7) * 100) / 100
    },
    computeLevel() {
      const level = {
        L0: false,
        L1: false,
        L2: false,
        L3: false,
        L4: true,
        L5: true,
        L6: true,
        L7: true
      }
      return level[this.item.bring_product_level]
    }
  },
  methods: {
    copyToClipboard,
    getNumberShow,
    onContact() {
      this.$refs.contactPopup.onOpen(this.contactInfo)
    },
    formatStat(amount_7_stat) {
      switch (amount_7_stat) {
        case '7日GMV暴涨':
          return 'gmv-primary'
        case '7日GMV暴跌':
          return 'gmv-success'
        case '7日无GMV':
          return 'gmv-info'
        default:
          return ''
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.item {
  border-radius: 16rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

  .level-high {
    position: absolute;
    top: 100rpx;
    left: 100rpx;
    width: 52rpx;
    height: 52rpx;
    background: linear-gradient(180deg, #4d4d4d 0%, #161616 100%);
    border: 2rpx solid #fff;
    border-radius: 50%;

    text {
      font-size: 24rpx;
      font-weight: 500;
      line-height: 32rpx;
      color: #ffcf21;
      background: linear-gradient(180deg, #fff 0%, #ffca1c 100%);
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  .level-little {
    position: absolute;
    top: 100rpx;
    left: 100rpx;
    width: 52rpx;
    height: 52rpx;
    background: #ff5110;
    border: 2rpx solid #fff;
    border-radius: 50%;

    text {
      font-size: 24rpx;
      font-weight: 500;
      line-height: 32rpx;
      color: #fff;
      background: linear-gradient(180deg, #fff 0%, #ffca1c 100%);
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  .gmv {
    display: flex;
    height: 40rpx;
    padding: 4rpx 8rpx;
    background: #fff;
    border-radius: 4rpx;
    align-items: center;
    justify-content: center;
  }

  .gmv-primary {
    color: #ff5110;
    border: 1px solid #ff5110;
  }

  .gmv-success {
    color: #18b72d;
    border: 1px solid #18b72d;
  }

  .gmv-info {
    color: #999;
    background: #f8f8f8;
    border: 1px solid #f8f8f8;
  }

  .gmv-err {
    color: #fa8c16;
    border: 1px solid #fa8c16;
  }

  .followed {
    position: absolute;
    right: 16rpx;
    bottom: 16rpx;
  }
}
</style>
