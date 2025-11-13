<template>
  <div class="px-30 mt-30">
    <div class="rounded-24 bg-#fff p-30">
      <img class="w-400 h-80" src="@cdn?3c9324609a47" alt="" />
      <div class="-mt-40 text-24 c-#999">
        注：抖音号指参加“电商学员晋级赛”的抖音号，指定货盘 GMV达到奖励门槛，可额外获得奖励
      </div>
      <div v-if="myShowList.length != 0" class="bg-#F7F7F7 rounded-12 px-28 mt-28">
        <div
          v-for="(item, index) in myShowList"
          :key="index"
          class="py-34"
          :class="[index == myShowList.length - 1 ? '' : 'border-bottom']"
        >
          <div class="w-full flex items-center box-border">
            <img class="w-96 h-96 rounded-1/2" :src="item.avatar" alt="" />
            <div class="ml-20 flex-1">
              <div class="flex justify-between">
                <div class="text-28 c-#333 font-500">{{ item.nickname }}</div>
                <div v-if="item.gap_gmv != 0" class="c-#999 text-20">
                  还差{{ Math.round(item.gap_gmv * 100) / 10000 }}领奖
                </div>
              </div>
              <div class="mt-12 w-full">
                <u-line-progress
                  inactive-color="#E7E8E9"
                  active-color="#FF683F"
                  :percentage="percentage(item)"
                  :show-text="false"
                ></u-line-progress>
              </div>
            </div>
            <img class="w-96 h-106 ml-18" :src="plusRewardMap.get(item.target_award)" alt="" />
          </div>
          <div
            v-if="item.get_award > 0"
            class="bg-#E9EEF1 mt-20 flex py-8 px-20 items-center c-#879DAA text-20 w-full rounded-4 box-border"
          >
            <img class="w-20 h-20 mr-8" src="@cdn?368b75775da7" alt="" />
            <div>
              <span>已可获奖{{ item.get_award }}元奖励</span
              ><span v-if="item.get_award != 1000">，下阶段可获得{{ item.target_award }}元奖</span>
            </div>
          </div>
        </div>
      </div>
      <div v-if="showMore" class="w-full flex-center c-#666 text-24 mt-30" @click="more">
        <div>{{ moreText }}</div>
        <img v-if="!moreFlag" class="ml-6 w-20 h-20" src="@cdn?df046634c6ee" alt="" />
        <img v-else class="ml-6 w-20 h-20" src="@cdn?11ce26926797" alt="" />
      </div>
      <div v-if="myShowList.length == 0" class="mt-28 w-full flex-center flex-col">
        <img class="w-140 h-140" src="@cdn?af52732d96f9" alt="" />
        <div class="c-#999 text-24 mt-20">你还没有抖音号参与“电商学员晋级赛”</div>
        <img class="mt-50 h-80 w-full" src="@cdn?5af676e07650" alt="" @click="goSignUp" />
      </div>
    </div>
  </div>
</template>
<script>
import { getUserParticipant } from '@/services/module/activity'
import { pluck } from 'ramda'
import { plusRewardMap } from '@/pages_activity/promotion-competition/const'

export default {
  inject: ['promotionConfig'],
  data() {
    return {
      rewardsList: [
        { door: 'GMV>=15000', reward: '300元现金/投流券' },
        { door: 'GMV>=30000', reward: '500元现金/投流券' },
        { door: 'GMV>=50000', reward: '1000元现金/投流券' }
      ],
      moreFlag: false,
      myList: [],
      myShowList: [],
      userParticipant: {},
      plusRewardMap
    }
  },
  computed: {
    showMore() {
      return this.myList.length > 3
    },
    moreText() {
      return this.moreFlag ? '收起抖音号' : '查看更多抖音号'
    }
  },
  mounted() {
    this.getUserInfo()
  },
  methods: {
    goSignUp() {
      uni.navigateTo({
        url: `/pages_activity/promotion-competition/index`
      })
    },
    percentage(item) {
      const all = item.addition_gmv + item.gap_gmv
      return (item.addition_gmv / all) * 100
    },
    async getUserInfo() {
      const {
        data: { data, errMsg, errCode }
      } = await getUserParticipant({ period: this.promotionConfig().period })
      this.userParticipant = data ?? []
      const participantArr = this.userParticipant |> pluck('participant')
      const allUserArr = []
      participantArr.forEach((item) => {
        allUserArr.push(...item)
      })
      allUserArr.sort((a, b) => {
        // 附加赛gmv从大到小 相等报名时间从小到大
        return b.addition_gmv - a.addition_gmv || a.participated_at - b.participated_at
      })
      this.myList = allUserArr
      if (this.myList.length > 3) {
        this.myShowList.push(...this.myList.slice(0, 3))
      } else {
        this.myShowList.push(...this.myList)
      }

      console.log(allUserArr, '55')
    },
    more() {
      this.moreFlag = !this.moreFlag
      this.myShowList = []
      if (this.moreFlag) {
        this.myShowList.push(...this.myList)
      } else {
        this.myShowList.push(...this.myList.slice(0, 3))
      }
    }
  }
}
</script>
<style scoped lang="scss">
.border-bottom {
  border-bottom: 2rpx solid #efefef;
}
</style>
