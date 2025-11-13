<template>
  <div class="px-32 pt-20 pb-10 rounded-24 bg-#fff box-border activity-products-content relative overflow-hidden">
    <!-- 活动商品标题 -->
    <div class="flex justify-center mb-20">
      <image :src="require('@cdn?d337556bf6a8')" mode="widthFix" class="w-full h-56" />
    </div>

    <!-- 商品网格 -->
    <div class="flex flex-wrap gap-16 mb-6 overflow-hidden h-572">
      <!-- 加载状态 -->
      <div v-if="loading" class="flex justify-center items-center w-full h-full">
        <div class="text-24 text-#999">加载中...</div>
      </div>
      <!-- 商品列表 -->
      <template v-else>
        <div
          v-for="(product, index) in productList"
          :key="index"
          class="bg-white rounded-16 overflow-hidden flex-1"
          style="flex-basis: calc(50% - 12px)"
          @click="handleProductClick(product)"
        >
          <simple-image :src="product.image" mode="aspectFill" image-class="w-full h-316" />
          <div class="pb-16 px-16">
            <div class="text-24 font-medium text-#1D2129 mb-12 line-clamp-2">{{ product.title }}</div>
            <div class="flex items-baseline mb-8 justify-between">
              <span class="text-24 text-#1D2129">¥{{ product.price }}</span>
              <div
                class="text-20 text-#FF6B35 rounded-6 px-6 py-2"
                style="
                  background: linear-gradient(264.56deg, rgb(255 247 241) 0%, rgb(255 237 227) 100%);
                  border: 1rpx solid #ffd9cc;
                "
              >
                {{ product.jx_status === 2 ? '蝉选高佣' : '公开佣金' }}
                <span class="font-bold">{{ product.commission }}%</span>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>

    <!-- 底部蒙层遮罩 -->
    <div class="absolute bottom-140 left-0 right-0 h-188 mask-gradient pointer-events-none"></div>

    <!-- #ifdef H5 -->
    <div
      class="flex justify-center bg-transparent rounded-96 m-auto"
      style="width: 494rpx; height: 100rpx; box-shadow: 0 4.62px 12px 0 rgb(234 94 34 / 22%)"
    >
      <img
        :src="require('@cdn?80444ffb31a4')"
        style="width: 494rpx; height: 100rpx; border-radius: 96rpx"
        @click="handleGoToProducts"
      />
    </div>
    <!-- #endif -->
    <!-- #ifndef H5 -->
    <div
      class="flex justify-center bg-transparent rounded-96 h-100 w-494! m-auto"
      style="box-shadow: 0 4.62px 12px 0 rgb(234 94 34 / 22%)"
    >
      <image :src="require('@cdn?80444ffb31a4')" class="w-494 h-100" @click="handleGoToProducts" />
    </div>
    <!-- #endif -->
  </div>
</template>

<script>
import { reportWxEvent, trackEvent } from '@/common/event'
import SimpleImage from './simple-image.vue'

export default {
  name: 'ActivityProducts',
  components: {
    SimpleImage
  },
  props: {
    productList: {
      type: Array,
      default: () => []
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    handleProductClick(product) {
      this.$emit('product-click', product)
    },
    handleGoToProducts() {
      trackEvent('IncomeActivityPage', 'Click', 'SelectNow')
      reportWxEvent('IncomeActivityPage')
      this.$emit('go-to-products')
    }
  }
}
</script>

<style lang="scss" scoped>
.activity-products-content {
  height: 880rpx;
  background: #fff;
}

.line-clamp-2 {
  display: -webkit-box;
  overflow: hidden;
  word-break: break-all;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.mask-gradient {
  background: linear-gradient(
    to top,
    rgb(255 255 255 / 100%) 0%,
    rgb(255 255 255 / 80%) 50%,
    rgb(255 255 255 / 0%) 100%
  );
}
</style>
