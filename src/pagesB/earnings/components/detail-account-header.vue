<template>
  <div>
    <div class="flex">
      <cmm-image :src="accountInfo.avatar" width="144rpx" height="144rpx" border-radius="50%" class="shrink-0" />
      <div class="flex-1 ml-22">
        <div class="flex items-center text-#1D2129 ellipsis-2 text-28 leading-44">
          <span>{{ accountInfo.nickname }}</span>
          <img
            v-if="accountInfo.jx_level_tip !== '-'"
            :src="levalUrl(accountInfo.jx_level_tip)"
            class="w-56 h-28 ml-8"
          />
        </div>
        <div v-if="!!tagsList.length" class="flex mt-8">
          <div v-for="(item, index) in tagsList" :key="index" class="tag-bg p-8 mr-16 rounded-4">
            <div class="text-#ff5628 text-20 leading-20">{{ item }}</div>
          </div>
        </div>
        <div class="flex mt-16 text-22">
          <div class="text-#86909C leading-32">粉丝数：</div>
          <div class="text-#4E5969 ml-4 w-100">{{ getNumberShow(accountInfo.follower_count) }}</div>
          <div class="text-#86909C leading-32">口碑分：</div>
          <div class="text-#4E5969 ml-4 w-100">{{ accountInfo.reputation_score }}</div>
        </div>
        <div v-if="isTeam" class="mt-8 flex text-22 leading-32">
          <div class="text-#86909C leading-32">运营人：</div>
          <div class="text-#4E5969 ml-4">{{ accountInfo.dy_remark }}</div>
          <div v-if="accountInfo.account_bind_time" class="text-#86909C leading-32 ml-48">加入时间：</div>
          <div v-if="accountInfo.account_bind_time" class="text-#4E5969 ml-4">
            {{ removeChinese(accountInfo.account_bind_time) }}
          </div>
        </div>
        <div
          v-if="accountInfo.unique_id"
          class="w-full h-56 mt-24 flex-center bg-#F7F8FA rounded-16"
          @click="onGoToDetail"
        >
          <img src="@cdn?523b5fd30bd8" class="w-28 h-28 mr-8" alt="" />
          <span class="text-24 text-#4E5969 font-500">账号详情</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { amountNumSplit, ratioFormat } from '../enum'
import { getNewDouyinList } from '@/services/module/dou'
import { getNumberShow, formatPenny, removeChinese } from '@/utils/tools.js'
import PersonalMixin from '@/pagesB/earnings/personal-menu-permissions.js'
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
      console.log('this.accountInfo', this.accountInfo)

      if (this.accountInfo.tags) {
        return this.accountInfo.tags.split(',')
      }
      return []
    }
  },
  methods: {
    amountNumSplit,
    ratioFormat,
    getNumberShow,
    formatPenny,
    removeChinese,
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
    },
    levalUrl(jx_leval) {
      const mapUrlField = {
        V0: require('@cdn?7974a54e4b91'),
        V1: require('@cdn?578feb8df719'),
        V2: require('@cdn?acc338bb74c2'),
        V3: require('@cdn?004d29fff367'),
        V4: require('@cdn?1f5196b3611b'),
        V5: require('@cdn?78fd46606ac7'),
        V6: require('@cdn?e9cf2eb98976'),
        V7: require('@cdn?58e1e06ddd96')
      }
      return mapUrlField[jx_leval] || require('@cdn?7974a54e4b91')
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
