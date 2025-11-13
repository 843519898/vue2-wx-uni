<template>
  <div class="px-30 mt-30">
    <div class="rounded-24 bg-#fff p-30">
      <img class="w-446 h-92" src="@cdn?dd2a9df9a293" alt="" />
      <table class="u-table-competition w100p mt-26">
        <tr class="u-tr-th">
          <th class="justify-content-start pl-40">奖励门槛</th>
          <th class="justify-content-end pr-40">奖励内容</th>
        </tr>
        <tr v-for="(item, index) in plusList" :key="index" class="table">
          <td class="justify-content-start pl-40 flex items-center">
            <img class="w-48 h-48 rounded-1/2" :src="item.avatar" alt="" />
            <span class="font-weight-500 ellipsis-1 ml-12">{{ item.nickname }}</span>
          </td>
          <td class="justify-content-end">
            <span class="font-weight-500 mr-40 ellipsis-1">{{ item.get_award }}元现金</span>
          </td>
        </tr>
      </table>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    plusList: {
      type: Array
    }
  },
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
