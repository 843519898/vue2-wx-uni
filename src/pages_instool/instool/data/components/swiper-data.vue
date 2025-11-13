<template>
  <view class="swiper-com">
    <swiper class="swiper" :indicator-dots="false" @change="onChange">
      <swiper-item>
        <view class="swiper-item">
          <image :src="require('@cdn?6bc061bfb603')" class="image-bg" />
          <u-grid :col="3" :border="false">
            <u-grid-item
              v-for="(item, index) in statisticalList.slice(0, 5)"
              :key="index"
              :index="index"
              bg-color="unset"
              :custom-style="{ padding: '60rpx 0 0 0' }"
            >
              <text class="grid-value cfff fs40 num-font">
                <text v-if="item.isDealWith && item.key !== 'refund_rate'" class="fs24 mr2">¥</text>
                {{ item.value }}
              </text>
              <div class="grid-name cffc6af fs24 flex align-items-center">
                {{ item.name }}
                <div style="width: 0; height: 28rpx">
                  <img
                    class="ml8"
                    src="@cdn?e4d432d4c427"
                    style="width: 25rpx; height: 25rpx"
                    @click.stop="onClickMark(item)"
                  />
                </div>
              </div>
            </u-grid-item>
          </u-grid>
        </view>
      </swiper-item>
      <swiper-item>
        <view class="swiper-item">
          <image :src="require('@cdn?6bc061bfb603')" class="image-bg" />
          <u-grid :col="3" :border="false">
            <u-grid-item
              v-for="(item, index) in statisticalList.slice(5, 11)"
              :key="index"
              :index="index"
              bg-color="unset"
              :custom-style="{ padding: '60rpx 0 0 0' }"
            >
              <text class="grid-value cfff fs40 num-font">
                <text v-if="item.isDealWith && item.key !== 'refund_rate'" class="fs24 mr2">¥</text>
                {{ item.value }}
              </text>
              <div class="grid-name cffc6af fs24 flex align-items-center">
                {{ item.name }}
                <div style="width: 0; height: 28rpx">
                  <img
                    class="ml8"
                    src="@cdn?e4d432d4c427"
                    style="width: 25rpx; height: 25rpx"
                    @click.stop="onClickMark(item)"
                  />
                </div>
              </div>
            </u-grid-item>
          </u-grid>
        </view>
      </swiper-item>
      <swiper-item>
        <view class="swiper-item">
          <image :src="require('@cdn?6bc061bfb603')" class="image-bg" />
          <u-grid :col="3" :border="false">
            <u-grid-item
              v-for="(item, index) in statisticalList.slice(11, 13)"
              :key="index"
              :index="index"
              bg-color="unset"
              :custom-style="{ padding: '60rpx 0 0 0' }"
            >
              <text class="grid-value cfff fs40 num-font">
                <text v-if="item.isDealWith && item.key !== 'refund_rate'" class="fs24 mr2">¥</text>
                {{ item.value }}
              </text>
              <div class="grid-name cffc6af fs24 flex align-items-center">
                {{ item.name }}
                <div style="width: 0; height: 28rpx">
                  <img
                    class="ml8"
                    src="@cdn?e4d432d4c427"
                    style="width: 25rpx; height: 25rpx"
                    @click.stop="onClickMark(item)"
                  />
                </div>
              </div>
            </u-grid-item>
          </u-grid>
        </view>
      </swiper-item>
    </swiper>
    <view class="swiper-dots">
      <view class="swiper-dots-item" :class="{ actionDots: current === 0 }"></view>
      <view class="swiper-dots-item" :class="{ actionDots: current === 1 }"></view>
      <view class="swiper-dots-item" :class="{ actionDots: current === 2 }"></view>
    </view>
    <u-modal :show="show" :show-title="false" confirm-color="#ff7752" @confirm="show = false">
      <div slot="default" class="text-align-center fs30 c666">
        {{ content }}
      </div>
    </u-modal>
  </view>
</template>

<script>
export default {
  name: 'SwiperCom',
  props: {
    statisticalList: {
      type: Array,
      default: () => {
        return []
      }
    }
  },
  data() {
    return {
      current: 0,
      show: false,
      content: ''
    }
  },
  methods: {
    onChange(item) {
      this.current = item.detail.current
    },
    onClickMark(item) {
      console.log('onClickMark', item)
      switch (item.key) {
        case 'total_gmv':
          this.content = '显示通过推品小程序单品分享和货盘分享产生的支付GMV'
          break
        case 'pallet_gmv':
          this.content = '显示通过推荐小程序货盘分享产生的支付GMV'
          break
        case 'product_gmv':
          this.content = '显示通过推荐小程序单品分享产生的支付GMV'
          break
        case 'invited_author_cnt':
          this.content = '发出邀请的达人数'
          break
        case 'success_invited_author_cnt':
          this.content = '发出邀请且确认的达人数'
          break
        case 'rec_pallet_cnt':
          this.content = '显示推荐货盘数据。若点击【推送货盘】按钮，点击一次算推荐货盘次数。'
          break
        case 'rec_product_cnt':
          this.content = '显示推荐单个品推荐。若点击【分享】按钮，点击一次算推荐商品次数。'
          break
        case 'rec_author_cnt':
          this.content =
            '显示单个品推荐或货盘推荐达人数（去重）。1）若在达人详情页面“打开商品详情”或“点击商品分享按钮”，算一个推荐达人数。2）若蝉选用户点击【货盘】查看，算一次推荐达人。3）若查看的蝉选用户下有n个达人，均算查看达人数。'
          break
        case 'visited_pallet_cnt':
          this.content =
            '显示达人查看货盘的次数。1）若一个达人重复查看时，仍算一次查看。2）若蝉选用户下n个达人，查看了一个货盘，n个达人均算查看数。'
          break
        case 'visited_product_cnt':
          this.content =
            '显示达人查看推单品的商品详情的次数。1）若一个达人重复查看时，仍算一次查看。2）若蝉选用户下n个达人，查看了一个单品详情，n个达人均算查看数。'
          break
        case 'visited_author_cnt':
          this.content =
            '显示查看单品或货盘详情的达人数。1）若一个达人重复查看推荐的单品或货盘时，算一个达人数。若蝉选用户下n个达人，查看了一个单品详情或货盘详情，n个达人均算查看。'
          break
        case 'sus_product_cnt':
          this.content = '显示产生动销的商品数（包含单品推荐或货盘推荐的商品）'
          break
        case 'sus_author_cnt':
          this.content = '显示单品推荐产生的动销和货盘推荐产生的动销达人数（去重）'
          break
      }
      this.show = true
    }
  }
}
</script>

<style lang="scss" scoped>
.swiper-com {
  position: relative;

  .swiper {
    position: relative;
    left: 0;
    width: 100%;
    height: 426rpx;
    box-shadow: 0rpx 10rpx 100rpx -10rpx rgb(255 119 82 / 28%);

    .swiper-item {
      height: 378rpx;
      margin: 24rpx;
      background: linear-gradient(135deg, #ff6e40 0%, #ff5110 100%);
      border-radius: 16rpx;
      box-shadow: 0rpx 10rpx 100rpx -10rpx rgb(255 119 82 / 50%);

      .image-bg {
        position: absolute;
        top: 154rpx;
        right: 60rpx;
        width: 236rpx;
        height: 194rpx;
      }
    }
  }

  .swiper-dots {
    position: absolute;
    bottom: 40rpx;
    display: flex;
    width: 100%;
    flex-direction: row;
    justify-content: center;

    .swiper-dots-item {
      width: 8rpx;
      height: 8rpx;
      margin: 0 6rpx;
      background-color: rgb(255 255 255 / 30%);
      border-radius: 20rpx;
      transition: all 0.5s;
    }

    .actionDots {
      width: 16rpx;
      background-color: #fff;
    }
  }
}
</style>
