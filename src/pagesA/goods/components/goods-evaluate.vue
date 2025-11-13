<template>
  <div v-if="total !== 0" class="details-card">
    <div class="flex justify-content-space-between" @click="toEvaluateDetails">
      <div class="details-title">商品评价({{ total }})</div>
      <u-icon name="arrow-right" size="16rpx" color="#000000" class="ml8 opacity5"></u-icon>
    </div>
    <view class="fs24">
      <no-data-com v-if="dataList.length === 0" title="暂无评价"></no-data-com>
      <template v-else>
        <view v-for="(item, index) in dataList" :key="index" class="mt22">
          <view class="flex align-items-center">
            <view class="image-avater flex align-items-center justify-content-center">
              <u--image
                mode="aspectFill"
                :src="item.user_image"
                radius="50%"
                :width="32"
                :height="32"
                style="height: 32rpx; max-width: 32rpx; min-width: 32rpx"
              ></u--image>
            </view>
            <div class="c999 fs22 ml10">{{ item.user_name }}</div>
          </view>
          <view class="fs28 mt20 c333">{{ item.context }}</view>
          <view v-if="showImg(item)" class="image-list mt20">
            <div v-for="(img, indexImg) in take(4)(item.images)" :key="indexImg">
              <u--image
                :key="indexImg"
                mode="aspectFill"
                :src="img.url"
                radius="12rpx"
                width="160rpx"
                height="160rpx"
                @click="getImage(item.images, indexImg)"
              >
                <view slot="error" class="fs24">加载失败</view>
              </u--image>
            </div>
          </view>
        </view>
      </template>
    </view>
  </div>
</template>

<script>
import { commentsList } from '@/services/module/product'
import { map, take } from 'ramda'
import { showToast } from '@/utils/tools'

export default {
  name: 'GoodsEvaluate',
  props: {
    dataInfo: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  data() {
    return {
      isInited: false,
      resolve: null,
      product_id: null,
      dataList: [],
      total: 0
    }
  },
  watch: {
    dataInfo(newVal, oldVal) {
      this.getComment(newVal)
    }
  },
  methods: {
    take,
    async getComment({ product_id }) {
      this.product_id = product_id
      try {
        const {
          data: { data, errCode, errMsg }
        } = await commentsList({ product_id })
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.total = data.length
        this.dataList = take(1)(data)
      } catch (e) {
        console.log(e)
      }
    },
    getImage(images, index) {
      const list = images |> map((it) => it.url)
      uni.previewImage({
        urls: list,
        current: index
      })
    },
    showImg(item) {
      if (item.images?.length > 0) return true
    },
    toEvaluateDetails() {
      uni.navigateTo({
        url: `/pagesA/goods/evaluate?product_id=${this.dataInfo.product_id}`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.image-avater {
  height: 72rpx;
  max-width: 72rpx;
  min-width: 72rpx;
  overflow: hidden;
  border-radius: 50%;
}

.image-list {
  display: grid;
  overflow: hidden;
  //height: 152rpx;
  border-radius: 12rpx;
  grid-template-columns: repeat(4, 1fr);
  grid-gap: 20rpx;
}
</style>
