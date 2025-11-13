<template>
  <div class="pt-20 pb-40 rounded-24 box-border gmv-content" :class="{ 'px-32': activityStatus !== 0 }">
    <div class="flex relative flex-col" :class="{ 'mb-16': activityStatus !== 2 }">
      <image :src="require('@cdn?bc5d4748dee3')" mode="widthFix" class="w-full h-56" />
    </div>
    <div v-if="activityStatus === 2" class="text-24 text-#4E5969 line-height-40 mb-16">
      活动已结束，最终榜单采用结算GMV排名，获奖小伙伴请联系客服领取奖励！
    </div>
    <!-- 未开始展示揭榜倒计时 -->
    <template v-if="countdownTime">
      <div class="text-24 text-#4E5969 px-32 text-center">活动预热中！将于09月25日早上00:00展示榜单排名数据</div>
      <!-- 倒计时 -->
      <div class="countdown-container relative flex justify-center items-center mb-20">
        <image
          :src="require('@cdn?9447823e3e9d')"
          mode="widthFix"
          class="countdown-bg w-full h-568"
          @load="onCountdownBgLoad"
          @click="handleToGuide"
        />
        <div class="countdown-content absolute">
          <u-count-down
            :time="countdownTime"
            separator="zh"
            bg-color="unset"
            separator-size="24"
            color="#8b4513"
            separator-color="#8b4513"
            :auto-start="true"
            @finish="onCountdownFinish"
            @change="onCountdownChange"
          >
            <view class="flex items-center justify-center text-center">
              <div v-if="timeData.days != 0" class="countdown-item">
                <div class="countdown-number">{{ timeData.days || '0' }}</div>
                <div class="countdown-label">天</div>
              </div>
              <div class="countdown-item">
                <div class="countdown-number">{{ timeData.hours || '00' }}</div>
                <div class="countdown-label">时</div>
              </div>
              <div class="countdown-item">
                <div class="countdown-number">{{ timeData.minutes || '00' }}</div>
                <div class="countdown-label">分</div>
              </div>
              <div class="countdown-item">
                <div class="countdown-number">{{ timeData.seconds || '00' }}</div>
                <div class="countdown-label">秒</div>
              </div>
            </view>
          </u-count-down>
        </div>
      </div>
    </template>
    <template v-else>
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
            <div class="flex-1 flex items-center min-w-0">
              <image
                v-if="item.avatar.includes('chanmama.com')"
                :src="item.avatar"
                mode="aspectFill"
                class="w-48 h-48 rounded-full mr-16 flex-shrink-0"
              />
              <image
                v-else
                src="https://cdn-static.chanmama.com/sub-module/static-file/8/e/caaa4dc2fe"
                mode="aspectFill"
                class="w-48 h-48 rounded-full mr-16 flex-shrink-0"
              />
              <div class="text-28 font-medium text-#4E5969 flex-1 min-w-0 truncate">{{ item.name }}</div>
            </div>

            <!-- GMV -->
            <div class="w-150 text-center text-24 text-#4E5969">
              {{ formatBigNumber(item.gmv) }}
            </div>

            <!-- 预估奖励 -->
            <div class="w-200 text-center text-24 text-#4E5969">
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
      </template>
      <div v-else class="flex flex-col justify-center items-center mt-40">
        <img src="@cdn?7766f5c96eab" class="w-160 h-160 mb-24" />
        <div class="text-24 text-#86909C mb-30">
          {{ !isLogin ? '你还没有报名本次活动' : '暂无相关排名数据' }}
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { getCountDownTime } from '../service/index'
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
    activityStatus: {
      type: Number,
      default: 1 // 1未开始 2进行中 3已结束
    },
    // 是否已登录
    isLogin: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      currentPage: 1,
      countdownTime: 0, // 倒计时时间，单位毫秒
      countdownBgWidth: 0,
      countdownBgHeight: 0,
      timeData: {
        days: '0',
        hours: '00',
        minutes: '00',
        seconds: '00'
      }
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
  mounted() {
    this.getCountdownData()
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
    // 倒计时背景图加载完成
    onCountdownBgLoad(e) {
      const { width, height } = e.detail
      this.countdownBgWidth = width
      this.countdownBgHeight = height
    },
    // 倒计时结束
    onCountdownFinish() {
      this.$emit('countdown-finish')
    },
    // 倒计时变化
    onCountdownChange(timeData) {
      this.timeData = timeData
    },
    handleToGuide() {
      uni.navigateTo({
        url: '/pages_activity/thousand-competition/guide'
      })
    },
    // 获取倒计时数据
    async getCountdownData() {
      try {
        const {
          data: { code, data }
        } = await getCountDownTime({ period: 101 })
        if (code === 0 && data) {
          // 将秒转换为毫秒
          this.countdownTime = data * 1000
        } else {
          this.countdownTime = 0
        }
      } catch (error) {
        console.error('获取倒计时数据失败:', error)
        // 接口失败时使用默认24小时倒计时
        this.countdownTime = 0
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.gmv-content {
  background: linear-gradient(0deg, rgb(255 240 233 / 0%) 89.57%, #ffdece 100%), #fff;
  border: 4rpx solid #fff;

  .rank-first {
    background: linear-gradient(90deg, #fff7de 0%, #fff 100%);
  }

  .rank-second {
    background: linear-gradient(90deg, #eef9ff 0%, #fff 100%);
  }

  .rank-third {
    background: linear-gradient(90deg, #fff2ee 0%, #fff 100%);
  }

  .countdown-container {
    .countdown-bg {
      display: block;
    }

    .countdown-content {
      top: 34%;
      left: 50%;
      z-index: 2;
      transform: translate(-50%, -50%);
    }

    .countdown-item {
      display: flex;
      margin: 0 8rpx;
      flex-direction: row;
      align-items: center;
    }

    .countdown-number {
      display: flex;
      width: 70rpx;
      height: 70rpx;
      margin-right: 10rpx;
      font-size: 36rpx;
      font-weight: bold;
      line-height: 1;
      color: #9a2e15;
      background: #fff5f0;
      border-radius: 16rpx;
      align-items: center;
      justify-content: center;
    }

    .countdown-label {
      font-size: 24rpx;
      line-height: 1;
      color: #9a2e15;
    }
  }
}
</style>
