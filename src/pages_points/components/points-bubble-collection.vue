<template>
  <div
    v-if="(type !== 0 && !cardHiddenFlag) || cardHiddenFlag"
    class="bg-#fff w-full rounded-24 relative p-30 box-border"
    :class="[cardHiddenFlag && !firstInit ? 'card-hidden' : '']"
  >
    <!--    <button class="fixed z-999 top-30 left-50" @click="make">动画</button>-->
    <img class="w-40 h-22 absolute -top-20 left-96" src="@cdn?818d1738cc12" alt="" />
    <div class="w-full justify-between flex items-center">
      <div class="c-#1A1A1A text-32 font-600">销售额积分</div>
      <div v-if="expiringScore !== 0" class="c-#FF5628 text-24">{{ expiringScore }}积分即将过期</div>
      <div v-else class="c-#999 text-24">所有授权账号销售额赠送积分,7天有效期</div>
    </div>
    <div class="mt-10 relative h-102 w-full">
      <div class="overflow-x-scroll py-20 flex relative h-full" style="width: calc(100% - 180rpx)">
        <div
          v-for="item in dataList"
          :key="item.author_openid"
          class="float-points absolute mr-14"
          :style="{
            left: item.index * 76 + 'rpx'
          }"
          :class="[animateArr.includes(item.author_openid) ? 'go-point' : '']"
          @click="getPoint(item.author_openid)"
        >
          {{ formatPoint(item.total_score) }}
        </div>
      </div>
      <div
        class="absolute right-0 h-full w-200 top-0 flex items-center justify-end"
        style="background: linear-gradient(to right, rgb(255 255 255 / 20%) 0%, white 10%, white 100%)"
      >
        <div
          class="px-24 py-16 flex-center bg-#FF5628 h-60 rounded-36 w-180 c-#fff text-24 font-600 box-border"
          @click="claimPoint"
        >
          <button
            :loading="loadingButton"
            class="p-0 m-0 border-none bg-transparent rounded-0 shareBtn c-#fff text-24 font-600"
          >
            立即领取
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { updateScore } from '@/pages_points/points'
import { getGmvScoreList, receiveScore } from '@/services/module/points'
import { showToast } from '@/utils/tools'
import { pluck } from 'ramda'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  data() {
    return {
      list: [
        { author_openid: 1 },
        { author_openid: 2 },
        { author_openid: 3 },
        { author_openid: 4 },
        { author_openid: 5 },
        { author_openid: 6 },
        { author_openid: 7 },
        { author_openid: 8 },
        { author_openid: 9 },
        { author_openid: 10 },
        { author_openid: 11 },
        { author_openid: 12 }
      ],
      animateArr: [],
      pointInfo: {},
      dataList: [],
      loadingButton: false,
      show: true,
      removeIndex: 0,
      boxHeight: 216,
      firstInit: true,
      cardHiddenFlag: false
    }
  },
  computed: {
    expiringScore() {
      return this.pointInfo?.expiring_score ?? 0
    },
    type() {
      // return 0
      return this.pointInfo?.typ ?? 0
    }
  },
  watch: {
    type: {
      handler(v) {
        if (v === 0) {
          this.cardHiddenFlag = true
          setTimeout(() => {
            this.cardHiddenFlag = false
            //同步底下css的card-hidden的时间
          }, 700)
        }
      }
    }
  },
  mounted() {
    // this.getData()
  },
  methods: {
    async getPoint(author_openid) {
      reportWxEvent('centerscore_click_nowget')
      trackEvent('CenterScore', 'Click', 'NowGet', JSON.stringify({ name: '点球领取' }))
      // const ids = [author_openid]
      // await this.savePoint(ids)
      if (this.type === 2) {
        this.$emit('claimPoint')
        return
      }
      if (this.animateArr.includes(author_openid)) return
      this.animateArr.push(author_openid)
      const index = this.dataList.find((item) => {
        return item.author_openid === author_openid
      }).index
      this.removeIndex = index
      let indexlist = ''
      this.dataList.forEach((item) => {
        if (item.index > this.removeIndex) {
          item.index = item.index - 1
        }
        indexlist += item.index
      })
      const ids = [author_openid]
      this.savePoint(ids, false)
      this.claimGetData()
    },
    async claimPoint() {
      // this.loadingButton = true
      // setTimeout(() => {
      //   this.loadingButton = false
      // }, 2000)
      // return
      reportWxEvent('centerscore_click_nowget')
      trackEvent('CenterScore', 'Click', 'NowGet', JSON.stringify({ name: '立即领取' }))
      if (this.type === 1) {
        this.loadingButton = true
        const ids = this.dataList |> pluck('author_openid')
        await this.savePoint(ids)
        this.loadingButton = false
      } else if (this.type === 2) {
        this.$emit('claimPoint')
      }
    },
    async claimGetData() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getGmvScoreList()
        if (errCode != 0) {
          showToast(errMsg)
          return
        }
        this.pointInfo = data
        const { gmv_score_list } = data
      } catch (e) {
        console.log(e)
      }
    },
    async getData(firstInit = false) {
      if (firstInit) {
        this.firstInit = true
      }
      this.loading = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getGmvScoreList()
        if (errCode != 0) {
          showToast(errMsg)
          return
        }
        this.pointInfo = data
        const { gmv_score_list } = data
        this.dataList = gmv_score_list || []
        // this.dataList = this.list
        // this.pointInfo.typ = 1
        this.dataList.forEach((item, index) => {
          item.index = index
          item.animate = false
        })
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
        this.firstInit = false
      }
    },
    async savePoint(ids, refresh = true) {
      try {
        const {
          data: { code, msg }
        } = await receiveScore({
          author_openids: ids
        })
        if (code === 0) {
          showToast('领取成功')
        } else {
          showToast(msg)
        }
        updateScore()
        if (refresh) this.getData()
      } catch (e) {
        console.log(e)
      }
    },
    formatPoint(point) {
      if (point < 1000) return point
      else {
        return '999+'
      }
    },
    make() {
      if (this.pointInfo.typ === 0) {
        this.pointInfo.typ = 1
      } else {
        this.pointInfo.typ = 0
      }
    }
  }
}
</script>
<style scoped lang="scss">
.float-points {
  display: flex;
  width: 62rpx;
  height: 62rpx;
  font-size: 16rpx;
  font-weight: 500;
  color: #fff;
  background-image: url('@cdn?680d25dd45a4');
  background-repeat: no-repeat;
  background-size: 100% 100%;
  animation: float-up-down 6s linear infinite forwards;
  transition: left 1s;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}

.height-transition {
  transition: height 1s;
}
@for $i from 1 through 10 {
  .float-points:nth-child(#{$i}) {
    animation-delay: #{0.1 * ($i - 1)}s;
  }
}

.go-point {
  animation: go-away 1s forwards;
}
@keyframes go-away {
  0% {
    opacity: 1;
    transform: translateX(0);
  }

  100% {
    opacity: 0;
    transform: translateX(-400rpx);
  }
}
@keyframes float-up-down {
  0% {
    transform: translateY(0);
  }

  25% {
    transform: translateY(-10rpx);
  }

  75% {
    transform: translateY(10rpx);
  }

  100% {
    transform: translateY(0);
  }
}

.card-hidden {
  animation: card-hidden-set 0.7s forwards;
}
@keyframes card-hidden-set {
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0.1;
  }
}

button.shareBtn {
  &::after {
    border: none;
  }
}

.v-enter-active,
.v-leave-active {
  transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>
