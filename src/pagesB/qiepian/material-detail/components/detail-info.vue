<template>
  <div class="detail-info w-full">
    <div class="good-box p-24 flex items-stretch" @click="onClickDetail">
      <u-image :src="productInfo.cover" width="72" height="72" radius="4" />
      <div class="img-right w100p ml16 flex flex-direction-column font-weight-400 text-#333">
        <div class="ellipsis-1 fs24">{{ productInfo.title }}</div>
        <div class="flex justify-content-space-between">
          <div>
            <div class="font-weight-600 fs24">
              ￥
              <span class="num-font fs28">{{
                isShowSensitivePrice
                  ? productInfo && hasPath(productInfo, 'price')
                    ? formatPenny(productInfo.price)
                    : '-'
                  : '??.?'
              }}</span>
            </div>
            <div class="flex align-items-center">
              <div class="highlight-tip fs24 flex align-items-center">
                佣金率
                <span class="number fs28 ml7">{{
                  productInfo.cos_ratio ? productInfo.cos_ratio + '%' : '-'
                }}</span>
              </div>
              <div class="highlight-tip ml8 fs24 flex align-items-center">
                <div class="number fs28">
                  <span>￥</span>
                  <span class="mlf6">{{ productInfo.cos_fee ? formatPenny(productInfo.cos_fee) : '-' }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center">
            <div class="bg-[#E5E5E5] h-full w-2" />
            <div class="flex flex-direction-column ml-24" @click.stop="addWindow">
              <div class="flex-1" />
              <div class="add-btn font-weight-600 fs28" style="align-self: end">添加橱窗</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="w-full h-24" />
  </div>
</template>

<script>
import { formatPenny } from '@/utils/tools'
import { hasPath } from 'ramda'
import { mapGetters } from 'vuex'
import { isRelease } from '@/utils/env'

export default {
  name: 'DetailInfo',
  inject: ['product_info', 'addUser'],
  props: {
    currentName: String
  },
  data() {
    return {
      menuList: [],
      isRelease
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info', 'isShowSensitivePrice']),
    productInfo() {
      return this.product_info()
    }
  },
  watch: {},
  methods: {
    hasPath,
    formatPenny,
    addWindow() {
      this.addUser(true)
    },
    onClickDetail() {
      // cmmRoutes.nav2_goods_detail(
      //   {
      //     product_id: this.productInfo.product_id,
      //     from_index: this.from_index
      //   },
      //   {
      //     cover: this.productInfo?.cover ?? ''
      //   }
      // )
    }
  }
}
</script>

<style scoped lang="scss">
@import '@/style/utils.scss';

.mlf6 {
  margin-left: -6rpx;
}

.detail-info {
  .good-box {
    background: #fff;
    border-bottom-right-radius: 16rpx;
    border-bottom-left-radius: 16rpx;

    .highlight-tip {
      padding: 6rpx 10rpx;
      font-size: 24rpx;
      font-weight: 400;
      color: #ff5f5f;
      background-color: rgb(255 95 95 / 8%);
      border-radius: 8rpx;

      .number {
        font-weight: 600;
      }
    }

    .add-btn {
      padding: 20rpx 32rpx;
      font-size: 24rpx;
      font-weight: 600;
      color: #fff;
      text-align: center;
      background: #ff5628;
      border-radius: 16rpx;
    }
  }
}
</style>
