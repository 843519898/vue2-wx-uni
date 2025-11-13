<template>
  <view class="shop-card ml24 bg-f overflow-hidden mb24 pb24">
    <view @click="onClickDetail">
      <view class="flex pt24 pl24 pb24">
        <u--image :src="item.cover | cdnImgResize(100)" :width="80" :height="80" :radius="8"></u--image>
        <view class="goods-detail ml16">
          <view class="goods-title c333 font-weight-600 fs24" style="line-height: 32rpx">
            <text>{{ item.title }}</text>
          </view>
          <view class="flex c999 fs20 font-weight-400 mt8">
            <view class="mr72">
              <text
                >近7日销量：{{
                  hasPath(['day7_order_count'], item)
                    ? isWhiteUser
                      ? getNumberShow(item.day7_order_count)
                      : item.day7_order_count_value
                    : '--'
                }}</text
              >
            </view>
            <text>带货达人：{{ isWhiteUser ? item.day7_author_count : item.day7_author_count_value }}</text>
          </view>
          <view v-if="isRelease" class="mt20 c333 font-weight-400">
            <text class="fs24 num-font mr2">¥</text>
            <text class="fs36 num-font">{{
              isShowSensitivePrice
                ? item.activity_price !== 0
                  ? getNumberFloorShow(item.activity_price / 100)
                  : getNumberFloorShow(item.price)
                : '??.?'
            }}</text>
          </view>
        </view>
      </view>
      <div class="mt-10 flex items-center justify-between px-24">
        <div class="relative h-96 w-520 flex">
          <img class="absolute left-0 z-1 h-96 w-236" src="@cdn?f73806699035" alt="" />
          <img class="absolute right-0 z-2 h-96 w-316" src="@cdn?91399f265b29" alt="" />
          <div class="z-3 w-196 px-20 py-16">
            <div class="text-20 leading-20 c-#333">公开佣金</div>
            <div class="num-font mt-14 flex text-30 font-400 leading-30 c-#666">
              <div>{{ dyRate }}%</div>
              <div class="ml-20">¥{{ dyMoney }}</div>
            </div>
          </div>
          <div class="z-3 flex flex-1 items-center justify-between px-20 py-16">
            <div v-if="cmmExist">
              <div class="text-20 font-600 leading-20 c-#333">带货佣金</div>
              <div class="num-font mt-14 flex text-30 font-600 leading-30 c-#333">
                <div>{{ cmmRate }}%</div>
                <div class="ml-20">¥{{ cmmMoney }}</div>
              </div>
            </div>
            <div v-else>
              <view class="flex font-weight-400 c999 fs20">
                <view class="mr16">蝉选</view>
                <view>暂无此产品</view>
              </view>
              <view class="mt8 cff7752 font-weight-600 fs24" @click="onOpenCustomerService">委托蝉选招商></view>
            </div>
            <div
              v-if="item.activity_cos_ratio > item.cos_ratio && isRelease"
              class="h-44 w-44 flex-center rounded-1/2 bg-#FF5628 text-24 c-#fff"
            >
              高
            </div>
          </div>
        </div>
        <div class="flex-center rounded-56 bg-#FF5628 px-24 py-16 text-24 font-600 c-#fff" @click.stop="addUser">
          加橱窗
        </div>
      </div>
    </view>
    <!--    <view v-if="cmmExist" class="flex justify-content-end mt32 mb16">-->
    <!--      &lt;!&ndash;      <view class="btn">联系我们</view>&ndash;&gt;-->
    <!--      <div-->
    <!--        v-if="item.free_sample_status === 2"-->
    <!--        class="c666 fs28 br43 flex align-items-center justify-content-center mr16"-->
    <!--        style="width: 166rpx; height: 72rpx; border: 2rpx solid rgb(189 189 189 / 40%)"-->
    <!--        @click="takeSample"-->
    <!--      >-->
    <!--        免费领样-->
    <!--      </div>-->
    <!--      <view class="btn fs28" @click="addUser">添加橱窗</view>-->
    <!--    </view>-->
  </view>
</template>

<script>
import { equals, gt, gte, hasPath } from 'ramda'
import { mapGetters } from 'vuex'
import { cmmRoutes } from '@/routes'
import { trackEvent } from '@/common/event'
import { formatPenny, getNumberFloorShow, getNumberShow } from '@/utils/tools'
import { isRelease } from '@/utils/env'

const gtdouyin_img = require('@cdn?abbf4e7274af')
const eqdouyin_img = require('@cdn?c0a15db2fae8')
const ltdouyin_img = require('@cdn?9a3737d11976')
export default {
  name: 'CommissionItem',
  props: {
    source_position_self: {
      type: String,
      default: ''
    },
    source_position_detail: {
      type: String,
      default: ''
    },
    from_index: {
      type: String,
      required: true
    },
    item: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      isRelease
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info', 'isWhiteUser', 'isShowSensitivePrice']),
    higherIconLeft() {
      if (!this.cmmExist) return 'left:578rpx'
      return this.gtDouyin ? 'left:248rpx' : 'left:578rpx'
    },
    gtDouyin() {
      return gt(this.cmmRate, this.dyRate)
    },
    gteDouyin() {
      return gte(this.cmmRate, this.dyRate)
    },
    eqDouyin() {
      return equals(this.cmmRate, this.dyRate)
    },
    cmmExist() {
      return this.item.activity_cos_ratio > 0
    },
    cmmMoney() {
      return getNumberShow(this.item.activity_cos_fee - 0)
    },
    dyMoney() {
      return getNumberShow(this.item.cos_fee - 0)
    },
    cmmRate() {
      return this.item.activity_cos_ratio
    },
    dyRate() {
      return this.item.cos_ratio
    }
  },
  methods: {
    formatPenny,
    getNumberFloorShow,
    getCompareBG() {
      if (!this.cmmExist) return ltdouyin_img
      if (this.gtDouyin) return gtdouyin_img
      if (!this.gteDouyin) return ltdouyin_img
      return eqdouyin_img
    },
    //点击商品进入商品详情
    onClickDetail() {
      trackEvent('Commission', 'Click', 'GoodsDetail')
      if (!this.cmmExist) return
      const good = this.item
      trackEvent('查高佣', '点击', '商品', good.product_id)
      cmmRoutes.nav2_goods_detail(
        {
          product_id: good.product_id,
          from_index: this.from_index,
          source_position: this.source_position_detail
        },
        {
          cover: good.cover ?? ''
        }
      )
    },
    addUser() {
      // SourcePositionAction('AddShowcase', this.source_position_self)
      this.$emit('addUser', this.item)
    },
    takeSample() {
      this.$emit('takeSample', this.item)
    },
    onOpenCustomerService() {
      this.$emit('onOpenCustomerService')
    },
    getNumberShow,
    hasPath
  }
}
</script>

<style scoped lang="scss">
@import '@/style/conf.scss';

.shop-card {
  width: 702rpx;
  border-radius: 16rpx;
  box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

  .goods-detail {
    .goods-title {
      width: 478rpx;
      height: 66rpx;
      font-family: PingFangSC-Semibold, 'PingFang SC';
      line-height: 32rpx;
    }
  }

  .compare-card {
    width: 654rpx;
    height: 96rpx;
  }

  .btn {
    display: flex;
    width: 166rpx;
    height: 72rpx;
    margin-right: 16rpx;
    color: $primary-color;
    background: #fff;
    border: 2rpx solid $primary-color;
    border-radius: 43rpx;
    justify-content: center;
    align-items: center;

    &:last-child {
      margin-right: 24rpx;
      color: #fff;
      background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
      border: none;
    }
  }
}
</style>
