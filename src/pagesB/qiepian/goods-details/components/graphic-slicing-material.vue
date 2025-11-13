<template>
  <div class="details-card">
    <div class="flex items-center justify-between">
      <div class="details-title">蝉选切片素材</div>
      <div class="flex items-center" @click="toH5AppGuide">
        <div class="c-#333 text-28">更多</div>
        <img class="w-28 h-28" src="@cdn?02d48396fbff" alt="" />
      </div>
    </div>
    <div class="mt32">
      <div v-if="total > 0" class="grid grid-cols-4 gap-16">
        <div
          v-for="item in list"
          :key="item.id"
          class="rounded-8 h-246 overflow-hidden relative"
          @click="toH5AppGuide(item)"
        >
          <img src="@cdn?aa923545e463" alt="" class="absolute left-1/2 top-1/2 h-48 w-48 -translate-1/2 z-1" />
          <!-- <img src="@cdn?939a7a12302d" radius="8" width="100%" height="100%" /> -->
          <img :src="item.cover" class="w-full h-full" alt="" />
          <div class="absolute left-0 bottom-0 text-22 text-[#fff] w-full text-align-center font-400">
            <div>{{ getDate(item) }}</div>
            <div>{{ formatMilliseconds(item.duration) }}</div>
          </div>
        </div>
        <!--        <div-->
        <!--          class="rounded-8 h-186 overflow-hidden relative flex justify-content-center align-items-center"-->
        <!--          style="background: linear-gradient(180deg, #f1f1f1 0%, #f5f5f5 100%)"-->
        <!--          @click="toDetals({})"-->
        <!--        >-->
        <!--          <div class="w-1/2 text-24 c333 font-400 break-words before-icon">-->
        <!--            共{{ total }}张照片-->
        <!--            <img src="@cdn?ad37e22d28b9" class="ml-2 w-6 h-12" style="vertical-align: middle" alt="" />-->
        <!--          </div>-->
        <!--        </div>-->
      </div>
      <div v-if="total == 0" class="flex flex-direction-column justify-content-center align-items-center h-186">
        <template v-if="!loading">
          <img src="@cdn?9bca6c706f60" class="w-128 h-125" alt="" />
          <div class="mt-20 text-[#999] text-24">暂无素材</div>
        </template>
        <u-loading-icon v-else mode="semicircle" color="#ff5628" size="32"></u-loading-icon>
      </div>
    </div>
  </div>
</template>

<script>
import { listByProductId } from '@/pagesB/services/material.js'
import { formatTime, formatUnixTime } from '@/utils/tools.js'
import { reportWxEvent } from '@/common/event'
import dayjs from 'dayjs'
import { getCXQiepianAddress } from '@/common/login'

export default {
  name: 'GraphicSlicingMaterial',
  props: {
    kolId: {
      default: '',
      type: [String, Number]
    },
    productId: {
      default: '',
      type: [String, Number]
    },
    authorUniqueId: {
      default: '',
      type: [String, Number]
    }
  },
  data() {
    return {
      list: [],
      total: 0,
      loading: false
    }
  },
  watch: {
    kolId: {
      immediate: true,
      handler(val) {
        if (val) {
          this.total = 0
          this.getPublic()
        }
      }
    }
  },
  methods: {
    formatMilliseconds(seconds) {
      const minutes = Math.floor(seconds / 60)
      seconds = seconds % 60
      return minutes + '分' + seconds + '秒'
    },
    getDate(item) {
      const { created_at } = item
      if (created_at) {
        const date = dayjs(created_at)
        return date.format('YY/M/DD')
      } else return ''
    },
    async getPublic() {
      this.loading = true
      try {
        const {
          data: { data, errCode }
        } = await listByProductId({
          dy_uid: this.kolId,
          product_id: this.productId
        })
        if (!errCode) {
          this.list = data.clips ?? []
          this.total = this.list.length
          // this.total = data?.page_info?.total_count
        }
      } catch (error) {
        console.error(error)
      } finally {
        this.loading = false
      }
    },
    toH5AppGuide() {
      uni.navigateTo({
        url: `/pagesA/qiepian/index?fromWithEncode=${getCXQiepianAddress()}/h5/video-clip/download-guide-index`
      })
    },
    toDetals({ day = '' }) {
      reportWxEvent('SectionProductDetails', 'Click', 'GraphicMaterial')
      // const {}
      uni.navigateTo({
        url: `/pagesB/qiepian/material-detail/index?product_id=${this.productId}&kol_id=${this.kolId}&author_unique_id=${this.authorUniqueId}&day=${day}`
      })
    },
    formatTime,
    formatUnixTime
  }
}
</script>

<style lang="scss" scoped>
.before-icon {
  // &::after {
  //   content: ' ';
  //   width: 4rpx;
  //   height: 8rpx;
  //   background: url('~@cdn?ad37e22d28b9') 100%/100% 100% no-repeat;
  // }
}
</style>
