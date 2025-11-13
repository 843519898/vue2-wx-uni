<template>
  <div class="rounded-24 bg-#fff mt-24 pl-30 pr-30 pt-30 pb-20" @click="onClickDetail">
    <div class="flex justify-between items-center">
      <div class="flex">
        <img :src="item.avatar | cdnImgResize(80)" class="rounded-full w-80 h-80 flex-shrink-0" />
        <div class="flex flex-direction-column justify-between ml-14">
          <div class="text-#333 text-28 font-500">{{ item.author_name || item.nickname }}</div>
          <div class="text-#999 text-20">抖音号：{{ item.unique_id }}</div>
        </div>
      </div>
      <div
        v-if="hasPath(['live_info', 'room_status'], item) ? item.live_info.room_status === 2 : false"
        class="w-120 h-36 flex-shrink-0 rounded-40 text-#fff text-24 flex items-center justify-center"
        style="background: linear-gradient(77deg, #ff0095 -7.75%, #ff6567 102.63%)"
      >
        <div class="loader flex-shrink-0"></div>
        <span class="text-20 ml-6">直播中</span>
      </div>
      <div
        v-else-if="item.has_live_last_7_days !== 1"
        class="text-#666 text-20 h-36 flex items-center pl-8 pr-8 bg-#F2F3F5 rounded-4 flex-shrink-0 nowrap"
      >
        近7日没有直播
      </div>
    </div>
    <div
      v-if="item.has_live_last_7_days === 1"
      class="bg-#F7F8FA rounded-16 pt-22 pl-20 pb-22 pr-20 flex items-center justify-between mt-28"
    >
      <div class="max-w-400 flex-shrink-0">
        <div class="text-#333 text-24 ellipsis">
          {{ hasPath(['live_info', 'title'], item) ? item.live_info.title : '--' }}
        </div>
        <div class="text-#666 text-24 mt-16">{{ formatDate(item) }} 开播</div>
      </div>
      <div class="flex flex-direction-column items-end">
        <div class="text-#333 text-22 font-600 num-font">
          {{ totalGMV }}
        </div>
        <div class="text-#999 text-20 mt-8">直播累计GMV</div>
      </div>
    </div>
    <div v-if="item.has_live_last_7_days === 1" class="flex items-center justify-center mt-24">
      <span class="cFF5628 text-24 mr-8">抄直播货盘 · 复制高佣链接</span>
      <u-icon name="arrow-right" size="10" color="#FF5628"></u-icon>
    </div>
  </div>
</template>
<script>
import { getNumberShow } from '@/utils/tools'
import { hasPath } from 'ramda'
import { lastNDay } from '@/utils/date'
import dayjs from 'dayjs'
import { INDEX_1172 } from '@/utils/const/from-index'
const isToday = require('dayjs/plugin/isToday')
const isYesterday = require('dayjs/plugin/isYesterday')
import { mapGetters } from 'vuex'

dayjs.extend(isToday)
dayjs.extend(isYesterday)

export default {
  props: {
    item: {
      type: Object,
      default: () => {}
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser']),
    totalGMV() {
      // {{ hasPath(['live_info', 'total_gmv'], item) ? getNumberShow(item.live_info.total_gmv) : '--' }}
      const gmv = this.isWhiteUser ? this?.item?.live_info?.total_gmv : this?.item?.live_info?.total_gmv_value
      console.log('🚀 ~ totalGMV ~ gmv:', gmv)
      if (!gmv) {
        return '--'
      }
      return this.isWhiteUser ? getNumberShow(gmv) : gmv
    }
  },
  methods: {
    getNumberShow,
    hasPath,
    formatDate(item) {
      const v = item?.live_info?.start_time
      if (!v) return '--'
      const date = dayjs(v)

      const timeFormat = 'HH:mm'

      if (date.isToday()) {
        return `今日 ${date.format(timeFormat)}`
      } else if (date.isYesterday()) {
        return `昨日 ${date.format(timeFormat)}`
      } else {
        return date.format('YYYY-MM-DD HH:mm')
      }
    },
    onClickDetail() {
      uni.navigateTo({
        url: `/pagesC/talent/briefReport?from_index=${INDEX_1172}&source_position=${1}&author_id=${
          this.item.author_id
        }&currentTabs=${this.item.has_live_last_7_days === 1 ? 0 : 1}&start_date=${lastNDay(7)[0]}&end_date=${
          lastNDay(7)[1]
        }`
      })
    }
  }
}
</script>

<style scoped lang="scss">
.loader {
  position: relative;
  display: block;
  width: 4rpx;
  height: 6rpx;
  margin: 0 10rpx;
  color: #fff;
  background-color: currentcolor;
  border-radius: 4rpx;
  animation: animloader 0.3s 0.3s linear infinite alternate;
}

.loader::after,
.loader::before {
  position: absolute;
  top: 50%;
  left: 10rpx;
  width: 4rpx;
  height: 20rpx;
  background: currentcolor;
  border-radius: 4rpx;
  content: '';
  transform: translateY(-50%);
  animation: animloader 0.8s 0.45s linear infinite alternate;
}

.loader::before {
  left: -10rpx;
  animation-delay: 0s;
}

@keyframes animloader {
  0% {
    height: 20rpx;
  }

  100% {
    height: 2rpx;
  }
}
</style>
