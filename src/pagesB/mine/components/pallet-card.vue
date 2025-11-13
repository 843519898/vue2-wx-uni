<template>
  <div class="pl-32 pr-32 bg-f rounded-24 flex align-items-center pt-24 pb-24 ml-24 mr-24">
    <div class="flex flex-1 align-items-center flex-col" @click="onJumpPallet">
      <div class="flex justify-between items-center w-full box-border">
        <div class="c333 fs-28 font-weight-600">我的货盘({{ categoryList.length }}）</div>
        <img src="@cdn?d8cf2a54a30b" class="w-24 h-24" />
      </div>
      <div class="flex nowrap mt-16 w-full h-48">
        <div
          v-for="(item, index) in take(2)(categoryList)"
          :key="index"
          class="bg-[#FCEFEB] text-[#FF5628] w-88 h-40 fs-18 flex-center rounded-4 mr-8 pl-8 pr-8"
        >
          <div class="ellipsis">{{ item.pallet_name }}</div>
        </div>
        <div class="bg-[#FCEFEB] text-[#FF5628] rounded-4 h-40 fs-24 pl-8 pr-8 mr-44">...</div>
      </div>
    </div>
    <div class="w-1 h-64 bg-[#EBEBEB] ml-24 mr-24 flex-shrink-0"></div>
    <div class="flex flex-1 align-items-center flex-col" @click="onJumpDing">
      <div class="flex justify-between items-center w-full box-border">
        <div class="c333 fs-28 font-weight-600">关注达人({{ authorList.length }})</div>
        <img src="@cdn?d8cf2a54a30b" class="w-24 h-24" />
      </div>
      <div class="flex nowrap mt-12 w-full h-48">
        <div
          v-for="(item, index) in take(7)(authorList)"
          :key="index"
          class="bg-f w-48 h-48 fs-18 flex-center rounded-full relative flex-shrink-0 box-sizing-border-box"
          :style="{
            transform: `translateX(${-index * 14}rpx)`,
            zIndex: 10 - index
          }"
        >
          <img :src="item.avatar" class="w-40 h-40 rounded-full" />
          <div
            v-if="index === 6"
            class="absolute left-4 top-4 right-4 bottom-4 bg-[rgba(0,0,0,0.5)] rounded-full cfff flex-center fs-24"
            style="line-height: 40rpx"
          >
            <span class="relative bottom-5 left-2">...</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { getHomeCategoryList } from '@/services/module/column'
import { getAuthorList, getDefaultAuthorList } from '../../../services/module/see-hot-goods'
import { take } from 'ramda'
import { mapGetters } from 'vuex'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  name: 'PalletCard',
  data() {
    return {
      categoryList: [],
      authorList: []
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token'])
  },
  mounted() {
    this.getCategoryList()
    this.getAuthorList()
  },
  methods: {
    take,
    async getCategoryList() {
      try {
        const {
          data: { data, errCode }
        } = await getHomeCategoryList()
        if (errCode != 0) {
          return
        }
        this.categoryList = data || []
      } catch (e) {
        console.log(e)
      }
    },
    async getAuthorList() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = this.token ? await getAuthorList() : await getDefaultAuthorList()
        this.authorList = data?.list
      } catch (e) {
        console.log(e)
      }
    },
    onJumpPallet() {
      reportWxEvent('mine_click_mypallet')
      trackEvent('Mine', 'Click', 'Mypallet')
      if (!this.token) {
        this.$emit('goLogin')
        // uni.navigateTo({
        //   url: '/pagesA/common/login/index'
        // })
        return
      }
      uni.navigateTo({
        url: '/pagesA/myDirection/myDirection'
      })
    },
    onJumpDing() {
      reportWxEvent('mine_click_followinfluencers')
      trackEvent('Mine', 'Click', 'Followinfluencers')
      if (!this.token) {
        this.$emit('goLogin')
        // uni.navigateTo({
        //   url: '/pagesA/common/login/index'
        // })
        return
      }
      uni.navigateTo({
        url: '/pagesA/seeHotGoods/talent-new-manage'
      })
    }
  }
}
</script>

<style scoped lang="scss"></style>
