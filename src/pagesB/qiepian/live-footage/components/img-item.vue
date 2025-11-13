<template>
  <div class="bg-f rounded-24 p-24 relative">
    <div class="flex justify-stretch">
      <div class="w-194 h-260 rounded-16 relative">
        <u--image :src="item.image_slice_url" width="196rpx" mode="aspectFit" radius="16rpx" height="260rpx">
          <view slot="error" style="font-size: 24rpx">加载失败</view>
        </u--image>
        <div class="absolute top-20 left-12 rounded-8 pl-8 pr-8 img-time-bg pt-2 pb-1 fs-16 cfff">
          {{ formatUnixTime(item.image_slice_date, 'M.D') }}
        </div>
        <div class="absolute left-0 bottom-0 right-0 h-72 img-bg flex align-items-center">
          <div class="pl-12 text-20 cfff font-400">{{ item.image_slice_count }}张图片</div>
        </div>
      </div>
      <div class="ml-24 flex-1">
        <div class="flex align-items-center">
          <u--image
            :src="item.cover"
            class="shrink-0"
            width="84rpx"
            radius="8rpx"
            height="84rpx"
            @click="shopDetailsTo"
          >
            <view slot="error" style="font-size: 24rpx">加载失败</view>
          </u--image>
          <div class="ml-10">
            <div class="ellipsis-1 text-24 c333 font-400" @click="shopDetailsTo">{{ item.product_name }}</div>
            <div class="mt-12 flex align-items-center">
              <img src="@cdn?d0b8b6307df3" class="w-12 h-20" />
              <div class="ml-8 c333 num-font text-28 font-600">{{ formatPenny(item.price) }}</div>
            </div>
          </div>
        </div>
        <div class="flex mt-30">
          <div class="bg-rate rounded-8 text-[#ff5628] text-24 pt-6 pb-6 pl-16 pr-16 flex align-items-center">
            <div>佣金率</div>
            <div class="ml-8 text-28 font-500">{{ item.cos_ratio }}%</div>
          </div>
        </div>
        <div class="mt-22 flex justify-content-end">
          <div>
            <u-button :custom-style="buttonStyle" color="#FF5628" text="下载" @click="materialGo"></u-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatPenny, formatUnixTime } from '@/utils/tools.js'
export default {
  props: {
    item: {
      default: () => {
        return {}
      },
      type: Object
    }
  },
  data() {
    return {
      buttonStyle: {
        width: '120rpx',
        height: '80rpx',
        fontSize: '24rpx',
        fontWeight: '600',
        color: '#ffffff',
        backgoundColor: '#FF5628',
        borderRadius: '16rpx'
      }
    }
  },
  methods: {
    formatPenny,
    formatUnixTime,
    materialGo() {
      this.$emit('materialGo', this.item)
    },
    shopDetailsTo() {
      this.$emit('toProductDtails', this.item)
    }
  }
}
</script>

<style lang="scss" scoped>
.img-time-bg {
  background: rgb(0 0 0 / 25%);
}

.bg-rate {
  background: rgb(255 97 97 / 8%);
}

.img-bg {
  background: linear-gradient(180deg, rgb(0 0 0 / 0%) 0%, #000 100%);
  border-radius: 16rpx;
  opacity: 0.8;
}
</style>
