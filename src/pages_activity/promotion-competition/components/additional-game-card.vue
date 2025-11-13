<template>
  <div class="px-30 mt-30">
    <div class="rounded-24 bg-#fff p-30">
      <img class="w-480 h-92" src="@cdn?6004ea86cb1b" alt="" />
      <div v-if="plusList.length > 0" class="bg-#F7F7F7 mt-30 rounded-12 px-28 py-34">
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
      <div v-else class="mt-30 w-full flex-center flex-col">
        <img class="w-140 h-140" src="@cdn?af52732d96f9" alt="" />
        <div class="c-#999 text-24 mt-20">你还没有抖音号参与“电商学员晋级赛”</div>
      </div>
      <div class="w-full box-border mt-36" @click="goPlusGame">
        <div
          style="background: linear-gradient(180deg, #ff8d6e 0%, #ff6a42 100%)"
          class="flex-center h-80 rounded-10 text-28 font-500 c-#fff"
        >
          {{ plusList.length > 0 ? '去躺“盈”主会场' : '立即报名晋级赛' }}
        </div>
        <!--        <img class="h-80 w-full" src="@cdn?761a4ce830b9" alt="" />-->
      </div>
    </div>
  </div>
</template>
<script>
import { plusRewardMap } from '@/pages_activity/promotion-competition/const'

export default {
  props: {
    plusList: {
      type: Array
    }
  },
  data() {
    return {
      plusRewardMap
    }
  },
  computed: {
    item() {
      if (this.plusList.length > 0) {
        return this.plusList[0]
      } else {
        return {}
      }
    }
  },
  methods: {
    goPlusGame() {
      if (this.plusList.length > 0) {
        uni.navigateTo({
          url: `/pages_activity/promotion-competition/plus`
        })
      } else {
        this.$emit('signUp')
      }
    },
    percentage(item) {
      const all = item.addition_gmv + item.gap_gmv
      return (item.addition_gmv / all) * 100
    }
  }
}
</script>
<style scoped lang="scss"></style>
