<template>
  <div class="pl30 pr30 u-notice-bar-activity relative">
    <div class="mt30 bg-f br24 flex justify-content-space-between align-items-center overflow-hidden pl10">
      <u-notice-bar
        :text="text"
        bg-color="#ffffff"
        color="#333333"
        font-size="12"
        direction="column"
        speed="250"
        icon=""
      ></u-notice-bar>
      <div class="w-220">
        <u-notice-bar
          :text="text1"
          bg-color="#ffffff"
          color="#999999"
          font-size="10"
          direction="column"
          speed="250"
          icon=""
        ></u-notice-bar>
      </div>
    </div>
    <div class="absolute left-0 top-0 right-0 bottom-0" style="z-index: 1"></div>
  </div>
</template>
<script>
import { getParticipant } from '../../../services/module/activity'
import { map } from 'ramda'

export default {
  name: 'ShareNotice',
  data() {
    return {
      text: [],
      text1: []
    }
  },
  mounted() {
    this.getDataList()
  },
  methods: {
    async getDataList() {
      const {
        data: { data }
      } = await getParticipant()
      this.text = data |> map((i) => i.split(' ')[0])
      this.text1 =
        data
        |> map((i) => {
          return i.split(' ')[1] + ' ' + i.split(' ')[2]
        })
    }
  }
}
</script>

<style scoped lang="scss"></style>
