<template>
  <div class="flex justify-content-space-between">
    <div class="flex">
      <cmm-image
        :src="avatarDefault(accountInfo.avatar)"
        width="128rpx"
        height="128rpx"
        border-radius="50%"
        class="shrink-0"
      />
      <div class="flex-1 ml-22 flex flex-col justify-content-center">
        <div class="text-#333 ellipsis-2 text-32 leading-44">
          {{ accountInfo.nickname }}
        </div>
        <div class="flex mt-8">
          <div v-for="(item, index) in tagsList" :key="index" class="tag-bg p-8 mr-16 rounded-4">
            <div class="text-#ff5628 text-20 leading-20">{{ item }}</div>
          </div>
        </div>
        <!--        <div class="flex mt-16">-->
        <!--          <div class="text-#86909C text-24 leading-36">粉丝数：</div>-->
        <!--          <div class="text-#000 text-24 font-600 ml-4 w-100">{{ getNumberShow(accountInfo.follower_count) }}</div>-->
        <!--          <div class="text-#86909C text-24 leading-36">口碑分：</div>-->
        <!--          <div class="text-#000 text-28 font-600 ml-4 w-100">{{ accountInfo.reputation_score }}</div>-->
        <!--        </div>-->
        <div v-if="isTeam" class="mt-8 flex text-24 leading-36">
          <div class="text-#86909C text-24 leading-36">运营人：</div>
          <div class="text-#4E5969 text-24 ml-4">{{ accountInfo.dy_remark }}</div>
        </div>
      </div>
    </div>
    <!--    <div class="flex text-#86909C text-22 leading-24 shrink-0" @click="onGoToDetail">-->
    <!--      <div class="">详情</div>-->
    <!--      <img src="@cdn?113d2ff892cc" class="ml-4 w-28 h-28" alt="" />-->
    <!--    </div>-->
  </div>
</template>

<script>
import { amountNumSplit, ratioFormat, avatarDefault } from '../enum'
import { getNewDouyinList } from '@/services/module/dou'
import { getNumberShow, formatPenny } from '@/utils/tools.js'
import PersonalMixin from '@/pages_earnings/earnings/personal-menu-permissions.js'
export default {
  mixins: [PersonalMixin],
  props: {
    accountInfo: {
      default: () => {},
      type: Object
    }
  },
  computed: {
    tagsList() {
      if (this.accountInfo.tags) {
        return this.accountInfo.tags.split(',')
      }
      return []
    }
  },
  methods: {
    avatarDefault,
    amountNumSplit,
    ratioFormat,
    getNumberShow,
    formatPenny,
    async onGoToDetail() {
      const { unique_id, tiktok_status } = this.accountInfo
      if (unique_id && tiktok_status === 0) {
        uni.navigateTo({
          url: `/pagesA/douyin/detail?unique_id=${unique_id}`
        })
      } else {
        uni.showToast({
          title: '该账号已删除，请重新授权',
          icon: 'none'
        })
      }
    },
    async getDouyinList(search) {
      try {
        this.loadStatus = 'loading'
        const {
          data: { errCode, errMsg, data }
        } = await getNewDouyinList({
          page: 1,
          size: 10,
          search
        })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'error'
          })
          return null
        }
        return data.list.length > 0 ? data.list[0] : null
      } catch (error) {
        console.log(error)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.tag-bg {
  background: linear-gradient(265deg, #fff7f1 -14.93%, #ffe0d5 89.95%, #ffede3 89.95%);
  border: 0.5px solid #ffd9cc;
  opacity: 0.5;
}
</style>
