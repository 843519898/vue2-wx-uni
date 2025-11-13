<template>
  <div class="px-30 -mt-10">
    <div class="rounded-24 bg-#fff p-30">
      <img class="w-400 h-80" src="@cdn?4380f386de87" alt="" />
      <div class="-mt-40 text-24 c-#999">
        参加电商学院晋级赛的抖音号，带指定货盘商品的支付GMV 达到奖励门槛即可额外获得奖励
        <span class="c-#FF683F" @click="goRules">具体规则</span>
      </div>
      <table class="u-table-competition w100p mt-26">
        <tr class="u-tr-th">
          <th class="justify-content-start pl-40">奖励门槛</th>
          <th class="justify-content-end pr-40">奖励内容</th>
        </tr>
        <tr v-for="(item, index) in rewardsList" :key="index" class="table">
          <td class="justify-content-start">
            <span class="font-weight-500 ml-40 ellipsis-1">{{ item.door }}</span>
          </td>
          <td class="justify-content-end">
            <span class="font-weight-500 mr-40 ellipsis-1">{{ item.reward }}</span>
          </td>
        </tr>
      </table>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      rewardsList: [
        { door: 'GMV>=15000', reward: '300元现金/投流券' },
        { door: 'GMV>=30000', reward: '500元现金/投流券' },
        { door: 'GMV>=50000', reward: '1000元现金/投流券' }
      ]
    }
  },
  methods: {
    goPlusGame() {
      uni.navigateTo({
        url: `/pages_activity/promotion-competition/plus`
      })
    },
    goRules() {
      this.$emit('openRules')
    }
  }
}
</script>
<style scoped lang="scss"></style>
