<template>
  <div class="douyin-page">
    <template v-if="!teamLoading">
      <PersonalDouyin
        v-if="isPersonal"
        :list="dataList"
        :loading="loading"
        @refresh="getData"
        @auth-success="fetchInfo"
      ></PersonalDouyin>
      <TeamDouyin
        v-else
        ref="teamDouyinRef"
        :list="dataList"
        :loading="loading"
        @auth-success="fetchInfo"
      ></TeamDouyin>
    </template>

    <cash-remind-popup ref="cashRemindPopup" />
  </div>
</template>

<script>
import { map } from 'ramda'
import CashRemindPopup from '@/pagesA/components/douyin/cash-remind-popup.vue'
import { checkJxGrowPlanActivity, authList, getDouyinTeamInfo } from '@/services/module/dou'
import PersonalDouyin from './components/personal.vue'
import TeamDouyin from './components/team.vue'
import lottery from '@/mixins/lottery'
import globalGestureMixin from '@/mixins/globalGestureMixin'
import routeMixin from '@/mixins/route'
import store from '@/store'
import { platformEnum } from '@/store/modules/platform'

export default {
  components: { PersonalDouyin, TeamDouyin, CashRemindPopup },
  mixins: [lottery, globalGestureMixin, routeMixin],
  data() {
    return {
      isPersonal: false,
      dataList: [],
      loading: false,
      teamLoading: true
    }
  },
  onLoad() {
    store.commit('platform/setCurrentPlatform', platformEnum.DOUYIN)
    this.fetchInfo()
  },
  onUnload() {
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.off('onRefresh')
  },
  async onPullDownRefresh() {
    if (this.isPersonal) {
      await this.getData()
    } else {
      this.$refs.teamDouyinRef.refreshDouyinList()
    }
    uni.stopPullDownRefresh()
  },
  // 页面触底事件
  onReachBottom() {
    if (!this.isPersonal) {
      this.$refs.teamDouyinRef.loadMoreData()
    }
  },
  methods: {
    async getData() {
      try {
        this.loading = true
        const {
          data: { data, errCode, errMsg }
        } = await authList({ all: true })
        if (errCode != 0) {
          return
        }
        this.dataList =
          data?.list
          |> map((item) => {
            return {
              ...item,
              ...item.info,
              show: false
            }
          })
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    async fetchInfo() {
      await this.getNewTeamInfo()
      if (this.isPersonal) {
        this.getData()
      }
      //判断是否需要弹出弹窗
      this.judgeOpenCashRemindPop()
    },
    async getNewTeamInfo() {
      try {
        this.teamLoading = true
        const {
          data: {
            data: { flag }
          }
        } = await getDouyinTeamInfo()
        // 是否为个人非团队版
        this.isPersonal = !flag
      } catch (error) {
        console.log('🚀 ~ getNewTeamInfo ~ error:', error)
      } finally {
        this.teamLoading = false
      }
    },
    //判断是否显示引导提现弹窗
    async judgeOpenCashRemindPop() {
      //读取接口判断  true是 false否
      try {
        const {
          data: { data, errCode, errMsg }
        } = await checkJxGrowPlanActivity()
        const isOpen = JSON.parse(data)
        if (isOpen) {
          this.$refs.cashRemindPopup.open()
        }
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style lang="scss">
.douyin-page {
  ::v-deep .u-navbar__content__left--hover {
    opacity: 1 !important;
  }
}

.don-box-personal {
  ::v-deep {
    .u-swipe-action-item {
      overflow: hidden;
      border: 1rpx solid #d1d1d1 !important;
      border-radius: 8rpx;
    }
  }
}

.don-box-team {
  ::v-deep {
    .u-swipe-action-item {
      border-radius: 23rpx !important;
    }

    .u-swipe-action-item__right__button__wrapper {
      border-radius: 0 24rpx 24rpx 0 !important;
    }

    .u-swipe-action-item__content {
      background-color: #fff !important;
    }

    .u-swipe-action-item + .u-swipe-action-item {
      margin-top: 16rpx;
    }

    .u-modal__title {
      font-size: 36rpx !important;
      font-weight: 500;
      line-height: 50rpx;
      color: #1d2129 !important;
    }

    .u-modal__content {
      padding: 24rpx 24rpx 48rpx !important;
    }
  }
}
</style>
