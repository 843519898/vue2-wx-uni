<template>
  <div class="px-32 pt-20 pb-40 rounded-24 bg-#fff box-border join-content">
    <div class="flex relative mb-16">
      <image :src="require('@cdn?8a9b045c45b9')" mode="widthFix" class="w-full h-56" />
    </div>
    <template v-if="rankingData.length > 0">
      <!-- 表头 -->
      <div class="flex items-center py-16 text-22 text-#4E5969 bg-#F2F3F5 rounded-t-16">
        <div class="w-100 text-center">排名</div>
        <div class="flex-1 text-center">达人</div>
        <div class="w-150 text-center">GMV</div>
        <div class="w-200 text-center">预估奖励</div>
      </div>

      <!-- 排行榜列表 -->
      <template v-if="rankingData.length > 0">
        <div
          v-for="(item, index) in currentPageData"
          :key="index"
          class="flex items-center py-20"
          :class="item.rankBgClass"
          :style="{
            borderBottom: index === currentPageData.length - 1 ? 'none' : '1rpx solid #f2f3f5'
          }"
        >
          <!-- 排名 -->
          <div class="w-100 flex justify-center">
            <div v-if="item.rankIndex === -1" class="text-20 text-#3C4D62">未上榜</div>
            <image
              v-else-if="item.rankIndex < 4 && item.rankIndex !== -1"
              :src="getRankIcon(item.rankIndex)"
              mode="aspectFit"
              class="w-30 h-40"
            />
            <div v-else class="text-28 font-bold text-#1F2329">
              {{ item.rankIndex }}
            </div>
          </div>

          <!-- 达人信息 -->
          <div class="flex-1 flex items-center w-full justify-center">
            <img
              v-if="item.avatar.includes('chanmama.com')"
              :src="item.avatar"
              class="w-48 h-48 rounded-full mr-16"
            />
            <image
              v-else
              src="https://cdn-static.chanmama.com/sub-module/static-file/8/e/caaa4dc2fe"
              mode="aspectFill"
              class="w-48 h-48 rounded-full mr-16"
            />
            <div class="text-28 font-medium text-#4E5969 truncate w-150">{{ item.name }}</div>
          </div>

          <!-- GMV -->
          <div class="w-150 text-center text-24 text-#4E5969">
            {{ formatBigNumber(item.gmv) }}
          </div>

          <!-- 预估奖励 -->
          <div class="w-200 text-center text-24 text-#4E5969 whitespace-nowrap">
            {{ item.reward || '-' }}
          </div>
        </div>
      </template>

      <!-- 分页 -->
      <div v-if="rankingData.length > 10" class="flex items-center justify-between mx-32">
        <div
          class="px-24 py-12 text-24 text-#4E5969 bg-#F2F3F5 rounded-96"
          :class="{ 'opacity-50': currentPage === 1 }"
          @click="prevPage"
        >
          上一页
        </div>
        <div class="text-24 text-#4E5969">{{ currentPage }} / {{ totalPages }}</div>
        <div
          class="px-24 py-12 text-24 text-#4E5969 bg-#F2F3F5 rounded-96"
          :class="{ 'opacity-50': currentPage === totalPages }"
          @click="nextPage"
        >
          下一页
        </div>
      </div>

      <!-- 报名更多抖音号按钮 -->
      <!-- #ifdef H5 -->
      <div
        class="flex justify-center rounded-96 m-auto mt-20"
        style="width: 494rpx; height: 100rpx; box-shadow: 0 4.62px 12px 0 rgb(234 94 34 / 22%)"
      >
        <img
          v-if="!activityEnd"
          :src="require('@cdn?2466deec218e')"
          style="width: 494rpx; height: 100rpx; border-radius: 96rpx"
          @click="handleSignup('ApplyMore')"
        />
        <img
          v-else
          :src="require('@cdn?a0aec33dd417')"
          style="width: 494rpx; height: 100rpx; border-radius: 96rpx"
        />
      </div>
      <!-- #endif -->
      <!-- #ifndef H5 -->
      <div
        class="flex justify-center rounded-96 h-100 w-494! m-auto mt-20"
        style="box-shadow: 0 4.62px 12px 0 rgb(234 94 34 / 22%)"
      >
        <image
          v-if="!activityEnd"
          :src="require('@cdn?2466deec218e')"
          class="w-494 h-100"
          @click="handleSignup('ApplyMore')"
        />
        <image v-else :src="require('@cdn?a0aec33dd417')" class="w-494 h-100" />
      </div>
      <!-- #endif -->
    </template>
    <div v-else class="flex flex-col justify-center items-center mt-40">
      <img src="@cdn?7766f5c96eab" class="w-160 h-160 mb-24" />
      <div class="text-24 text-#86909C mb-30">{{ activityEnd ? '本次活动已结束' : '你还没有报名本次活动' }}</div>
      <!-- #ifdef H5 -->
      <div
        class="rounded-96 m-auto"
        style="width: 494rpx; height: 100rpx; box-shadow: 0 4.62px 12px 0 rgb(234 94 34 / 22%)"
      >
        <img
          v-if="!activityEnd"
          :src="require('@cdn?63c82a168f54')"
          style="width: 494rpx; height: 100rpx; border-radius: 96rpx"
          @click="handleSignup('ApplyNow')"
        />
        <img
          v-else
          :src="require('@cdn?8c70b9ea67ab')"
          style="width: 494rpx; height: 100rpx; border-radius: 96rpx"
        />
      </div>
      <!-- #endif -->
      <!-- #ifndef H5 -->
      <div class="rounded-96 h-100! w-494! m-auto" style="box-shadow: 0 4.62px 12px 0 rgb(234 94 34 / 22%)">
        <image
          v-if="!activityEnd"
          :src="require('@cdn?63c82a168f54')"
          class="w-494! h-100!"
          @click="handleSignup('ApplyNow')"
        />
        <image v-else :src="require('@cdn?8c70b9ea67ab')" class="w-494! h-100!" />
      </div>
      <!-- #endif -->
    </div>
  </div>
</template>

<script>
import { formatBigNumber } from '@/utils/tools'

export default {
  name: 'GmvRanking',
  props: {
    // 排行榜数据
    rankingData: {
      type: Array,
      default: () => []
    },
    // 每页显示条数
    pageSize: {
      type: Number,
      default: 10
    },
    activityEnd: {
      type: Boolean,
      default: false
    },
    // 是否已登录
    isLogin: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      currentPage: 1
    }
  },
  computed: {
    totalPages() {
      return Math.ceil(this.rankingData.length / this.pageSize)
    },
    currentPageData() {
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      return this.rankingData.slice(start, end).map((item, index) => {
        const rankIndex = item.rank
        return {
          ...item,
          rankIndex,
          rankBgClass: this.getRankBgClass(rankIndex)
        }
      })
    }
  },
  methods: {
    formatBigNumber,
    getRankIcon(index) {
      const icons = [
        require('@cdn?054142a96fef'), // 第一名
        require('@cdn?d76d5bd0ebc7'), // 第二名
        require('@cdn?9b828797d293') // 第三名
      ]
      return icons[index - 1]
    },
    getRankBgClass(index) {
      if (index === 1) return 'rank-first'
      if (index === 2) return 'rank-second'
      if (index === 3) return 'rank-third'
      return ''
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--
        this.$emit('page-change', this.currentPage)
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
        this.$emit('page-change', this.currentPage)
      }
    },
    handleSignup(type) {
      this.$emit('signup', type)
    }
  }
}
</script>

<style lang="scss" scoped>
.join-content {
  background: #fff;

  .rank-first {
    background: linear-gradient(90deg, #fff7de 0%, #fff 100%);
  }

  .rank-second {
    background: linear-gradient(90deg, #eef9ff 0%, #fff 100%);
  }

  .rank-third {
    background: linear-gradient(90deg, #fff2ee 0%, #fff 100%);
  }
}
</style>
