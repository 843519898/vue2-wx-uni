<template>
  <div class="ml24 mr24">
    <div v-for="(item, index) in dataList" :key="index" class="box">
      <div class="flex justify-content-space-between align-items-center">
        <div class="flex align-items-center">
          <img :src="item.user_image" style="width: 32rpx; height: 32rpx" class="br50p" alt="" />
          <div class="ml10 c999 fs22">{{ item.user_name }}</div>
        </div>
        <div class="ml10 c999 fs22">{{ item.comment_time }}</div>
      </div>
      <div class="mt20 fs28 c333">
        {{ item.context }}
      </div>
      <div class="mt20 img-grid">
        <div v-for="(img, indexImg) in item.images" :key="indexImg">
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
      </div>
    </div>
    <no-data-com v-if="dataList.length === 0" title="暂无评价"></no-data-com>
  </div>
</template>

<script>
import { commentsList } from '@/services/module/product'
import { map } from 'ramda'

export default {
  name: 'GoodsEvaluatePage',
  data() {
    return {
      product_id: null,
      dataList: [],
      total: 0
    }
  },
  onLoad(option) {
    this.product_id = option?.product_id
    this.getComment()
  },
  methods: {
    async getComment() {
      let product_id = this.product_id
      try {
        const {
          data: { data, errCode, errMsg }
        } = await commentsList({ product_id })
        this.total = data.length
        this.dataList = data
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
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  padding-bottom: 64rpx;
}

.img-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20rpx 20rpx;
}
</style>
