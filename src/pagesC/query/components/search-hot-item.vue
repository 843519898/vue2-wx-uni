<template>
  <view class="page flex flex-direction-column p24">
    <view class="flex justify-content-space-between fs24">
      <img
        :style="{ width: msg.imgWidth, height: msg.imgHeight }"
        :src="msg.titleImg == null ? monthImg[Number(getNowMonth().split('-')[1] - 1)] : msg.titleImg"
        alt=""
      />
      <view class="c999" @click="onClickMore(more)">更多></view>
    </view>
    <view class="fs20 c979797 font-weight-400 mt8">{{ msg.title }}</view>
    <view class="mt24">
      <view
        v-for="(item, index) in rankList"
        :key="item.product_id"
        class="list-good-item flex font-weight-400"
        @click="onClickDetail(item)"
      >
        <view class="img-box mr16">
          <img class="w100p h100p" :src="item.product_url" alt="" />
          <div class="icon-box num-font" :style="{ background: colorList[index] }">
            {{ index + 1 }}
          </div>
        </view>
        <view class="flex-1 pr28 fs24 font-weight-400">
          <view class="ellipsis-1 c666">{{ item.title }}</view>
          <view class="mt4">¥{{ isShowSensitivePrice ? item.price : '??.?' }}</view>
          <view class="mt14 flex align-items-center"
            >蝉选高佣
            <div class="fs28 cff5628 mt2 font-weight-500">{{ item.cos_ratio }}%</div></view
          >
        </view>
        <view class="flex h100p justify-content-center flex-direction-column c666 sale-box">
          <view>销量</view>
          <view>{{ isWhiteUser ? getNumberShow(item.volume) : item.volume_value }}</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { getProductRank } from '@/services/module/column'
import { getNumberShow } from '@/utils/tools'
import { trackEvent } from '@/common/event'
import { cmmRoutes } from '@/routes'
import { FROM_INDEX_1054 } from '@/utils/const/from-index'
import { getNowMonth } from '@/utils/date'
import { SOURCE_POSITION_SEARCH_RANK_CARD_TO_DETAIL } from '@/utils/source-point/const'
import { mapGetters } from 'vuex'

export default {
  name: 'SearchHotItem',
  props: {
    msg: {
      type: Object,
      default() {
        return {
          title: '第一时间发现爆品（近2小时）',
          titleImg: '@cdn?6d0bd877aea1',
          moreSrc: 'pagesC/hotCake/index',
          rank_type: 0
        }
      }
    },
    trackeventText: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      more: {
        text: '爆品榜',
        url: `/pagesC/hotCake/index?index=${this.msg.rank_type}`,
        met: uni.navigateTo
      },
      monthImg: [
        'https://cdn-static.chanmama.com/sub-module/static-file/f/6/17b3d9a1fc',
        'https://cdn-static.chanmama.com/sub-module/static-file/f/6/17b3d9a1fc',
        'https://cdn-static.chanmama.com/sub-module/static-file/3/0/a89145fb48',
        'https://cdn-static.chanmama.com/sub-module/static-file/1/a/318434f3a9',
        'https://cdn-static.chanmama.com/sub-module/static-file/d/3/426e78fabf',
        'https://cdn-static.chanmama.com/sub-module/static-file/d/f/0f13604714',
        'https://cdn-static.chanmama.com/sub-module/static-file/0/7/5d61960bed',
        'https://cdn-static.chanmama.com/sub-module/static-file/8/a/27c6d2def2',
        'https://cdn-static.chanmama.com/sub-module/static-file/d/c/85b9f6a6d5',
        'https://cdn-static.chanmama.com/sub-module/static-file/8/c/26f78129c3',
        'https://cdn-static.chanmama.com/sub-module/static-file/5/0/d0cbb13ef3',
        'https://cdn-static.chanmama.com/sub-module/static-file/5/0/d0cbb13ef3'
      ],
      rankList: [],
      page: {
        page: 1,
        size: 6,
        order_by: 'desc',
        sort_column: 'volume'
      },
      colorList: [
        'linear-gradient(180deg, #FF805E 0%, #FF5628 100%);',
        'linear-gradient(180deg, #FFAA5C 0%, #FF8541 100%);',
        'linear-gradient(180deg, #FFD15C 0%, #FFCA41 100%)',
        'linear-gradient(180deg, #D9D9D9 0%, #CCCCCC 100%)',
        'linear-gradient(180deg, #D9D9D9 0%, #CCCCCC 100%)',
        'linear-gradient(180deg, #D9D9D9 0%, #CCCCCC 100%)'
      ]
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser', 'isShowSensitivePrice'])
  },
  created() {
    this.getProductList(this.msg.rank_type)
  },
  methods: {
    getNumberShow,
    getNowMonth,
    trackEvent,
    async getProductList(rank_type) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getProductRank({
          rank_type: rank_type,
          no_graph: true,
          ...this.page
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.rankList = data.list
        this.$emit('loadOk', rank_type)
      } catch (e) {
        console.log(e)
      }
    },
    onClickDetail({ product_id, product_url }) {
      trackEvent('Search', 'Click', this.trackeventText, '', {
        product_id
      })
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: FROM_INDEX_1054,
          source_position: SOURCE_POSITION_SEARCH_RANK_CARD_TO_DETAIL
        },
        {
          cover: product_url ?? ''
        }
      )
    },
    onClickMore({ url, text, met }) {
      trackEvent(
        'Search',
        'Click',
        this.trackeventText === 'RealtimeExplosiveList'
          ? 'RealtimeExplosiveListMore'
          : 'HistoricalContemporaneousListMore'
      )
      met({
        url
      })
    }
  }
}
</script>

<style scoped lang="scss">
.page {
  width: 580rpx;
  font-family: 'PingFang SC';
  background-color: #fff;
  border-radius: 24rpx;
}

.list-good-item {
  width: 100%;
  // #ifdef MP-WEIXIN
  height: 120rpx;
  // #endif
  padding-bottom: 32rpx;
  margin-bottom: 32rpx;
  border-bottom: 2rpx solid #e9e9e9;

  .img-box {
    position: relative;
    width: 120rpx;
    height: 100%;

    img {
      border-radius: 16rpx;
    }

    .icon-box {
      position: absolute;
      top: -4rpx;
      left: -4rpx;
      width: 36rpx;
      height: 48rpx;
      font-size: 24rpx;
      line-height: 48rpx;
      color: #fff;
      text-align: center;
      border: 4rpx solid #fff;
      border-radius: 16rpx 0rpx;
    }
  }

  .sale-box {
    width: 120rpx;
  }
}

.list-good-item:last-child {
  padding-bottom: 0;
  margin-bottom: 0;
  border: none;
}
</style>
