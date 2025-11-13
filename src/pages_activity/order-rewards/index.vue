<template>
  <div class="min-h-100vh from-#FF307A to-#FF1A96 bg-gradient-to-b relative pb-100">
    <img src="@cdn?d365590ac41d" class="w-64 h-64 absolute left-16 top-100 z-1000" @click="onHome" />
    <img src="@cdn?dbf29a08125e" class="w100p h-1738 absolute top-0 left-0 right-0 z-1" />
    <div class="z-100 relative flex flex-col items-center pt-600">
      <div v-if="userList.length !== 0" class="bg-top w-710 h-530 flex flex-col pt-100 items-center">
        <div class="h-300 overflow-y-auto">
          <div
            v-for="(item, index) in userList"
            :key="index"
            class="h-96 w-630 rounded-full pt-16 pl-20 pr-10 pb-16 box-border flex"
            :class="[index % 2 !== 0 ? 'from-#FFF3F3 to-#FFF bg-gradient-to-r' : '']"
          >
            <img :src="item.author_avatar" class="w-64 h-64 rounded-full flex-shrink-0" />
            <div class="flex justify-between flex-col ml-16 flex-1">
              <div class="flex justify-between items-center">
                <span class="text-#220A04 text-20 ellipsis-1">{{ item.author_name }}</span>
                <span class="text-#95746B text-20 nowrap"
                  >报名用户：{{ item.user_name }}｜{{ item.registration_time_str }}</span
                >
              </div>
              <div v-if="item.reward_jd_card_count < 10" class="text-#220A04 text-22">
                已获得<span class="text-#FF456A font-600">{{ item.reward_jd_card_count }}张京东卡</span>，还差
                <span class="text-#FF456A font-600">{{ getNumberShow(item.settlement_gmv) }}GMV</span>
                获得下张京东卡
              </div>
              <div v-else class="text-#220A04 text-22">
                已获得最大<span class="text-#FF456A font-600">10张京东卡</span>，奖励将在活动结束后统一发放
              </div>
            </div>
          </div>
        </div>
        <div class="pl-40 pr-40 flex-1 box-border mt-20">
          <div class="h-132 bg-#FAFAFA flex items-center rounded-20">
            <div class="flex-1 pl-32">
              <div class="text-#3A1C4C text-20">GMV进度每日8:00前更新 活动以结算GMV为准</div>
              <div class="flex items-center mt-12">
                <!--                <span class="text-18 text-#5F4C6A">查看出单明细</span>-->
                <!--                <img src="@cdn?8e4b5fb924d2" class="w-20 h-20" />-->
              </div>
            </div>
            <div class="flex-shrink-0 w-2 bg-#F4F4F4 h-96 ml-64 mr-64"></div>
            <div class="flex-1" @click="onJump">
              <div class="text-#3A1C4C text-20">奖励将在活动结束后<br />发放至积分中心</div>
              <div class="flex items-center mt-12">
                <span class="text-18 text-#5F4C6A">去积分商城</span>
                <img src="@cdn?8e4b5fb924d2" class="w-20 h-20" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <!--      v-if="userList.length === 0"-->
      <!--      <div-->
      <!--        class="bg-box3 w-710 h-588 pt-100 overflow-hidden box-border"-->
      <!--        :class="[userList.length === 0 ? '' : '']"-->
      <!--      >-->
      <!--        <div class="h-430 flex flex-col items-center overflow-hidden">-->
      <!--          <div-->
      <!--            v-for="(item, index) in nameList"-->
      <!--            :key="item.name"-->
      <!--            class="h-88 w-630 rounded-full p-20 box-border flex justify-between item"-->
      <!--            :class="[-->
      <!--              item.show ? '' : index === 0 ? 'item-y' : '',-->
      <!--              item.isLine ? 'from-#FFF3F3 to-#FFF bg-gradient-to-r' : ''-->
      <!--            ]"-->
      <!--          >-->
      <!--            <div class="flex items-center">-->
      <!--              <img :src="item.img" class="w-48 h-48 rounded-full" />-->
      <!--              <span class="ml-16 text-#220A04 text-28 font-500 ellipsis-1">{{ item.name }}</span>-->
      <!--            </div>-->
      <!--            <div class="flex items-center justify-between w-100 flex-shrink-0">-->
      <!--              <span class="text-#401E16 text-28">已报名</span>-->
      <!--            </div>-->
      <!--          </div>-->
      <!--        </div>-->
      <!--      </div>-->
      <div
        v-if="userList.length === 0"
        class="bg-box1 w-710 h-1021 flex flex-col items-center pt-100 overflow-y-auto"
      >
        <div
          v-for="(item, index) in rank"
          :key="index"
          class="h-88 w-630 rounded-full p-20 box-border flex justify-between"
          :class="[index % 2 !== 0 ? 'from-#FFF3F3 to-#FFF bg-gradient-to-r' : '']"
        >
          <div class="flex items-center">
            <img :src="item.author_avatar" class="w-48 h-48 rounded-full" />
            <span class="ml-16 text-#220A04 text-28 font-500 ellipsis-1">{{ item.author_name }}</span>
          </div>
          <div class="flex items-center justify-between w-100 flex-shrink-0">
            <img src="@cdn?44ee6bea6611" class="w-44 h-30" />
            <span class="text-#401E16 text-28">x{{ item.reward_jd_card_count }}</span>
          </div>
        </div>
      </div>
      <div v-else class="bg-box w-710 h-1124 flex flex-col items-center pt-200 overflow-y-auto relative -top-110">
        <div
          v-for="(item, index) in rank"
          :key="index"
          class="h-88 w-630 rounded-full p-20 box-border flex justify-between"
          :class="[index % 2 !== 0 ? 'from-#FFF3F3 to-#FFF bg-gradient-to-r' : '']"
        >
          <div class="flex items-center">
            <img :src="item.author_avatar" class="w-48 h-48 rounded-full" />
            <span class="ml-16 text-#220A04 text-28 font-500 ellipsis-1">{{ item.author_name }}</span>
          </div>
          <div class="flex items-center justify-between w-100 flex-shrink-0">
            <img src="@cdn?44ee6bea6611" class="w-44 h-30" />
            <span class="text-#401E16 text-28">x{{ item.reward_jd_card_count }}</span>
          </div>
        </div>
      </div>
      <div class="relative" :class="[userList.length === 0 ? '-top-120' : '-top-360']">
        <img src="@cdn?6f3fcb15b269" class="w-714 h-740" />
        <div class="absolute bottom-40 left-170 right-180 h-60" @click="onJump"></div>
      </div>
    </div>
    <div class="fixed bottom-0 left-0 right-0 z-1000">
      <img
        :src="userList.length === 0 ? require('@cdn?b252ac645765') : require('@cdn?d5fed76a8a9a')"
        :class="[userList.length === 0 ? 'h-200' : 'h-180', 'w100p']"
      />
      <button class="absolute w-220 h-100 left-20 bottom-65 opacity-0" open-type="share"></button>
      <div class="absolute w-460 h-100 right-20 bottom-65" @click="onDou"></div>
    </div>
    <rewards-dou-popup ref="rewardsDouPopupRef" @ok="onReset"></rewards-dou-popup>
  </div>
</template>

<script>
import { getRewardsRank, getRewardsUser } from '../../services/module/activity'
import RewardsDouPopup from './components/rewards-dou-popup.vue'
import { getNumberShow } from '@/utils/tools'
import { mapGetters } from 'vuex'
import { reportWxEvent, trackEvent } from '../../common/event'

export default {
  name: 'Index',
  components: { RewardsDouPopup },
  data() {
    return {
      rank: [],
      userList: [],
      fromPage: '',
      nameList: [
        {
          img: require('@cdn?4d1d9e2501b3'),
          show: true,
          name: '咸****燕',
          isLine: false
        },
        {
          img: require('@cdn?64a8d5c82b90'),
          show: true,
          name: '乙****安',
          isLine: true
        },
        {
          img: require('@cdn?70efcf2bb877'),
          show: true,
          name: '沃****柳',
          isLine: false
        },
        {
          img: require('@cdn?dba26123057e'),
          show: true,
          name: '无****蕾',
          isLine: true
        },
        {
          img: require('@cdn?d67031ebda16'),
          show: true,
          name: '竭****芳',
          isLine: false
        },
        {
          img: require('@cdn?f554bb0f9ca9'),
          show: true,
          name: '诺****谨',
          isLine: true
        },
        {
          img: require('@cdn?8098eff0cfe4'),
          show: true,
          name: '疏****绿',
          isLine: false
        },
        {
          img: require('@cdn?f3819a0c4064'),
          show: true,
          name: '但****和',
          isLine: true
        },
        {
          img: require('@cdn?64a8d5c82b90'),
          show: true,
          name: '莘****天',
          isLine: false
        },
        {
          img: require('@cdn?f554bb0f9ca9'),
          show: true,
          name: '字****瀚',
          isLine: true
        },
        {
          img: require('@cdn?70efcf2bb877'),
          show: true,
          name: '文****槐',
          isLine: false
        },
        {
          img: require('@cdn?64a8d5c82b90'),
          show: true,
          name: '针****敏',
          isLine: true
        },
        {
          img: require('@cdn?64a8d5c82b90'),
          show: true,
          name: '战****童',
          isLine: false
        },
        {
          img: require('@cdn?d67031ebda16'),
          show: true,
          name: '姚****朝',
          isLine: true
        },
        {
          img: require('@cdn?64a8d5c82b90'),
          show: true,
          name: '钞****菡',
          isLine: false
        },
        {
          img: require('@cdn?64a8d5c82b90'),
          show: true,
          name: '郯****惠',
          isLine: true
        },
        {
          img: require('@cdn?f3819a0c4064'),
          show: true,
          name: '叶****泽',
          isLine: false
        },
        {
          img: require('@cdn?8098eff0cfe4'),
          show: true,
          name: '嬴****蕊',
          isLine: true
        },
        {
          img: require('@cdn?f554bb0f9ca9'),
          show: true,
          name: '集****明',
          isLine: false
        },
        {
          img: require('@cdn?d67031ebda16'),
          show: true,
          name: '幸****典',
          isLine: true
        },
        {
          img: require('@cdn?dba26123057e'),
          show: true,
          name: '诗****兰',
          isLine: false
        },
        {
          img: require('@cdn?70efcf2bb877'),
          show: true,
          name: '揭****方',
          isLine: true
        },
        {
          img: require('@cdn?64a8d5c82b90'),
          show: true,
          name: '铁****贤',
          isLine: false
        },
        {
          img: require('@cdn?4d1d9e2501b3'),
          show: true,
          name: '天****瑾',
          isLine: true
        }
      ]
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token'])
  },
  onLoad(options) {
    this.fromPage = options?.fromPage
    trackEvent(
      'OrderIncentiveActivity',
      'View',
      '',
      JSON.stringify({
        from_resource: options?.fromPage === 'share' ? '分享' : '小程序'
      })
    )
    reportWxEvent('orderincentiveactivity_view')
    if (this.token) {
      this.getRank()
      this.getUserList()
    }
    this.animateItems()
  },
  onShow() {
    let pages = getCurrentPages() // 获取页面栈
    let prePage = pages[pages.length - 1] //上一页面
    if (prePage?.data?.backSuccessInfo) {
      this.getRank()
      this.getUserList()
      prePage.data.backSuccessInfo = false
    }
  },
  onShareAppMessage(res) {
    return {
      title: '出单满额奖励京东卡！',
      imageUrl: require('@cdn?be228ce2d336'),
      path: 'pages_activity/order-rewards/index?fromPage=share'
    }
  },
  methods: {
    getNumberShow,
    async getRank() {
      const {
        data: { data, errCode, errMsg }
      } = await getRewardsRank()
      this.rank = data
    },
    async getUserList() {
      const {
        data: { data, errCode, errMsg }
      } = await getRewardsUser()
      this.userList = data
    },
    onJump() {
      uni.navigateTo({
        url: '/pages_points/points-mall'
      })
    },
    onJumpOrder() {
      uni.reLaunch({
        url: '/pages/order/index'
      })
    },
    onDou() {
      if (!this.token) {
        uni.navigateTo({
          url: '/pagesA/common/login/index'
        })
        return
      }
      trackEvent(
        'OrderIncentiveActivity',
        'Click',
        'AttendActivity',
        JSON.stringify({
          from_resource: this.fromPage === 'share' ? '分享' : '小程序'
        })
      )
      reportWxEvent('orderincentiveactivity_click_attendactivity')
      this.$refs.rewardsDouPopupRef.onOpen()
    },
    onReset() {
      this.getRank()
      this.getUserList()
    },
    animateItems() {
      setInterval(() => {
        const item = JSON.parse(JSON.stringify(this.nameList[0]))
        this.nameList[0].show = false
        setTimeout(() => {
          this.nameList.push(item)
          this.nameList.splice(0, 1)
        }, 500)
      }, 4000)
    },
    onHome() {
      uni.reLaunch({
        url: '/pages/index/index'
      })
    }
  }
}
</script>

<style scoped lang="scss">
.bg-top {
  background: url('~@cdn?951d968d2a9a') no-repeat;
  background-size: 100% auto;
}

.bg-box1 {
  background: url('~@cdn?f3a57417ff76') no-repeat;
  background-size: 100% auto;
}

.bg-box {
  background: url('~@cdn?3d815a6a23f3') no-repeat;
  background-size: 100% auto;
}

.bg-box3 {
  background: url('~@cdn?7b0126a9b263') no-repeat;
  background-size: 100% auto;
}

.item {
  opacity: 1;
  transform: translateY(0);
  transition: all 0.5s;
}

.item-y {
  opacity: 0;
  transform: translateY(-100%);
}
</style>
