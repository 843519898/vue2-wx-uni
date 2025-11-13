<template>
  <div class="page-bg pb30">
    <div class="absolute top-228 left-1/2 -translate-x-50% z-1">
      <img class="w-630 h-192" src="@cdn?512bc9654e4c" alt="" />
    </div>
    <div class="absolute top-200 left-1/2 -translate-x-49% w-306 h-106 bg-text flex justify-center z-0.5">
      <div class="absolute mt-20 c-#FC4212 text-24 font-600">
        第{{ promotionConfig.period - 1 }}期：{{ periodTitle }}
      </div>
    </div>
    <div>
      <u-navbar
        title="电商学员晋级赛"
        :auto-back="true"
        placeholder
        :bg-color="bgTitleColor"
        @leftClick="leftClick"
      >
        <div slot="left" class="u-nav-slot">
          <img :src="topStyleBackIcon" class="w-64 h-64" />
        </div>
        <div slot="center" class="u-nav-slot">
          <img :src="topStyleImage" class="w-92 h-36" />
        </div>
      </u-navbar>
    </div>
    <div class="h-578 relative">
      <img src="@cdn?1b7684b353c0" class="w-72 h-48 absolute right-0 top-200" @click="onClickCode" />
    </div>
    <scroll-view :scroll-x="true">
      <div class="flex pl30 align-items-center">
        <div
          v-for="(item, index) in tabs"
          :key="index"
          class="h-126 br12 flex-shrink-0 mr-[-20px] flex flex-direction-column justify-content-center"
          :style="[currentTabs === index ? item.selectImg : item.noSelectImg]"
          @click="onClickTabs(index)"
        >
          <div :class="['fs28 ml29', index === 0 ? 'ml29' : 'ml56', currentTabs === index ? 'cfff' : 'c333']">
            {{ item.label }}
          </div>
          <div
            :class="['c333 fs24 mt4 ml29', index === 0 ? 'ml29' : 'ml56', currentTabs === index ? 'cfff' : 'c333']"
          >
            {{ item.desc }}
          </div>
        </div>
      </div>
    </scroll-view>
    <ranking-card
      ref="rankingCardRef"
      :current-tabs="currentTabs"
      :day-list="dayList"
      :user-participant="userParticipant"
      :period="period"
      :is-history="true"
      @onApplication="onApplication"
      @onClickMoreDou="onClickMoreDou"
      @onClickTeamInviteDouPop="onClickTeamInviteDouPop"
      @onJoinTeam="onJoinTeam"
      @changeNavKey="changeNavKey"
      @setSwiperHeight="setSwiperHeight"
    ></ranking-card>
    <application-card
      :current-tabs="currentTabs"
      :is-promotion-begin="isPromotionBegin"
      :user-participant="userParticipant"
      @onApplication="onApplication"
      @onClickMoreDou="onClickMoreDou"
      @onClickTeamInviteDouPop="onClickTeamInviteDouPop"
      @onJoinTeam="onJoinTeam"
    ></application-card>
    <plus-history v-if="plusList.length > 0" :plus-list="plusList" />
    <share-notice v-if="!isPromotionBegin"></share-notice>
    <div class="br24 bg-f ml30 mr30 mt30">
      <img src="@cdn?9dd20f2673e3" class="w-686 h-572" />
    </div>
    <div class="br24 bg-f ml30 mr30 mt30">
      <img src="@cdn?c54939074611" class="w-686 h-340" />
    </div>
    <!--    <div class="br24 bg-f ml30 mr30 mt30 relative pl30 pt30 pr30 pb30">-->
    <!--      <div class="c333 fs28 font-weight-500">活动规则</div>-->
    <!--      <div class="c666 fs24 mt32">-->
    <!--        报名期：<span class="c333">11月9日-11月30日</span><br />-->
    <!--        开赛期：<span class="c333">11月15日-11月30日</span>-->
    <!--      </div>-->
    <!--      <div class="c666 fs24 font-weight-500 mt48">如有特殊情况，以另行发布的政策为准</div>-->
    <!--      <div class="c999 fs24 mt24" style="line-height: 40rpx">-->
    <!--        <span class="font-weight-600 c666">-->
    <!--          一重奖励：活动期间内每个赛区总GMV排名TOP10，将获得对应的iPhone 15-->
    <!--          128G/53度飞天茅台/现金/投流券等奖励。<br />-->
    <!--          二重奖励：活动期间内每个赛区单日GMV排名TOP10，将获得蝉妈妈专业版会员7天。<br />-->
    <!--          三重奖励：活动期间内报名即享1v1全年陪跑、指定货品首单返5元现金、99元课程0元送等六大权益。-->
    <!--        </span>-->
    <!--        <br />活动规则：<br />-->
    <!--        1.只有带【蝉选高佣】字样的商品链接订单才会计入活动。 <br />-->
    <!--        2.蝉选平台抖客、切片达人不能参与此次比赛。若违规参与，所获得的奖励将不予以发放。 <br />-->
    <!--        3.如果您在活动开始后（11月15日后）中途报名，成绩统计的是您在活动期间内（11月15日-11月30日）在蝉选使用高佣链接带货产出的GMV，不会影响您的成绩统计。<br />-->
    <!--        如：您11月18日报名活动，成绩统计从11月15日开始计算。 <br />-->
    <!--        4.请按照您目前的达人等级报名相应赛区，兑奖需要核实身份，若伪造参赛信息，如发现报名达人等级与赛区不符、报名抖音号与本人信息不符，或出现虛假销售、刷单等情况，一经发现，蝉选有权取消达人奖励资格。<br />-->
    <!--        5.若在比赛期间内，达人出现等级晋升的情况，奖励核算以报名时提交的达人等级为准。所有活动排行榜展示的GMV排名均为预估数据，由于预估数据和最终统计数据可能存在一定的差距，以官方最终公布的排行榜为准。本活动涉及数据请以官方提供的为准，本活动最终解释权归蝉选所有。<br />-->
    <!--        更多规则详见<span class="cff7752" @click="onGoDesc">《蝉选晋级赛规则》</span>-->
    <!--      </div>-->
    <!--    </div>-->
    <bottom-application
      v-show="showBottomButton && isPromotionBegin"
      ref="bottomApplicationRef"
      :day-list="dayList"
      :period="period"
      :is-history="true"
      :current-tabs="currentTabs"
      :user-participant="userParticipant"
      @onApplication="onApplication"
      @onClickMoreDou="onClickMoreDou"
      @onClickTeamInviteDouPop="onClickTeamInviteDouPop"
      @onJoinTeam="onJoinTeam"
    ></bottom-application>
    <application-popup ref="applicationPopupRef" @onSignupOk="onSignupOk"></application-popup>
    <participant-dou-popup
      ref="participantDouPopupRef"
      @onJoinTeam="onJoinTeam"
      @onSignupMore="onApplication"
    ></participant-dou-popup>
    <team-invite-popup ref="teamInvitePopupRef" @onJoinTeam="onJoinTeam"></team-invite-popup>
    <join-team-popup ref="joinTeamPopupRef" @onSignupOk="onSignupOk"></join-team-popup>
    <kefu-popup ref="kefuPopupRef"></kefu-popup>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import { gls } from '@/utils/storage'
import ApplicationPopup from './components/application-popup.vue'
import ApplicationCard from './components/application-card.vue'
import ShareNotice from './components/share-notice.vue'
import RankingCard from './components/ranking-card.vue'
import { getPromotionConfig, getUserParticipant } from '../../services/module/activity'
import { pluck, sort } from 'ramda'
import { formatTime } from '../../utils/tools'
import ParticipantDouPopup from './components/participant-dou-popup.vue'
import TeamInvitePopup from './components/team-invite-popup.vue'
import JoinTeamPopup from './components/join-team-popup.vue'
import BottomApplication from './components/bottom-application.vue'
import KefuPopup from './components/kefu-popup.vue'
import { promotionCompetitionFromData } from '@/pages_activity/promotion-competition/promotion'
import dayjs from 'dayjs'
import PlusHistory from '@/pages_activity/promotion-competition/components/plus-history.vue'

export default {
  name: 'Index',
  components: {
    KefuPopup,
    BottomApplication,
    JoinTeamPopup,
    TeamInvitePopup,
    ParticipantDouPopup,
    RankingCard,
    ShareNotice,
    ApplicationCard,
    ApplicationPopup,
    PlusHistory
  },
  data() {
    return {
      bgTitleColor: 'rgba(255, 255, 255, 0)',
      topStyleBackIcon: require('@cdn?a3de87951613'),
      topStyleImage: require('@cdn?3a089b10290f'),
      tabs: [
        {
          label: '新人成长赛',
          value: 0,
          desc: 'LV 0～2',
          noSelectImg: {
            background: `url(${require('@cdn?95823d51a1d6')}) no-repeat`,
            backgroundSize: '100% auto',
            width: '240rpx'
          },
          selectImg: {
            background: `url(${require('@cdn?30e8e23e268a')}) no-repeat`,
            backgroundSize: '100% auto',
            width: '240rpx'
          }
        },
        {
          label: '达人冲刺赛',
          value: 1,
          desc: 'LV 3～4',
          noSelectImg: {
            background: `url(${require('@cdn?24b75a1b699b')}) no-repeat`,
            backgroundSize: '100% auto',
            width: '249rpx'
          },
          selectImg: {
            background: `url(${require('@cdn?932701060115')}) no-repeat`,
            backgroundSize: '100% auto',
            width: '249rpx'
          }
        },
        {
          label: '大神擂台赛',
          value: 2,
          desc: 'LV 5以上',
          noSelectImg: {
            background: `url(${require('@cdn?261edf7936af')}) no-repeat`,
            backgroundSize: '100% auto',
            width: '213rpx'
          },
          selectImg: {
            background: `url(${require('@cdn?203d0cb61f43')}) no-repeat`,
            backgroundSize: '100% auto',
            width: '213rpx'
          }
        }
        // {
        //   label: '团队赛',
        //   value: 3,
        //   desc: '机构邀请赛',
        //   noSelectImg: {
        //     background: `url(${require('@cdn?261edf7936af')}) no-repeat`,
        //     backgroundSize: '100% auto',
        //     width: '213rpx'
        //   },
        //   selectImg: {
        //     background: `url(${require('@cdn?203d0cb61f43')}) no-repeat`,
        //     backgroundSize: '100% auto',
        //     width: '213rpx'
        //   }
        // }
      ],
      currentTabs: 0,
      isPromotionBegin: false,
      dayList: [],
      userParticipant: [],
      buttonHeight: '',
      promotionConfig: {},
      showBottomButton: true,
      plusParticipant: [],
      plusList: []
    }
  },
  computed: {
    ...mapState('user', ['info', 'token']),
    period() {
      return this.promotionConfig.period - 1
      // if (!this.promotionConfig?.period) return this.promotionConfig.period
      // return this.promotionConfig.period == 1 ? 1 : this.promotionConfig - 1
    },
    periodTitle() {
      const start = dayjs(dayjs(this.promotionConfig.last_start_time).valueOf()).format('MM.DD')
      const end = dayjs(dayjs(this.promotionConfig.last_end_time).valueOf()).format('MM.DD')
      return start + '-' + end
    }
  },
  onShareAppMessage() {
    return {
      title: '【蝉选达人专属】电商学员晋级赛，专家团助力冲顶！',
      imageUrl: require('@cdn?709936b9b064'),
      path: `pages_activity/promotion-competition/history?user_id=${gls('info')?.id ?? ''}&isFlag=${
        gls('isFlag') ? 1 : 0
      }&scene=${this.userParticipant[0]?.race_no ?? ''}`
    }
  },
  async onLoad(options) {
    console.log(options, 'options')
    const fromSource = options.from
    if (fromSource) {
      promotionCompetitionFromData.value = fromSource
    }
    // trackEvent('StudentPromotion', 'View', '', promotionCompetitionFromData.value)
    // if (options?.scene) {
    //   this.$refs.teamInvitePopupRef.onOpen(options?.scene)
    // }
    await this.getAllUserInfo()
    await this.getConfig()
    await this.getPlus()
  },
  onShow(options) {},
  methods: {
    async getPlus() {
      const {
        data: { data, errMsg, errCode }
      } = await getUserParticipant({ period: this.period })
      this.plusParticipant = data ?? []
      const participantArr = this.plusParticipant |> pluck('participant')
      const allUserArr = []
      participantArr.forEach((item) => {
        allUserArr.push(...item)
      })
      const filterArr = allUserArr.filter((item) => {
        return item.get_award != 0
      })
      filterArr.sort((a, b) => {
        return b.get_award - a.get_award
      })
      this.plusList = filterArr

      console.log(allUserArr, '55')
    },
    async getUserInfo() {
      const {
        data: { data, errMsg, errCode }
      } = await getUserParticipant({
        region: this.currentTabs + 1
      })
      this.userParticipant = data ?? []
    },
    async getAllUserInfo() {
      const {
        data: { data, errMsg, errCode }
      } = await getUserParticipant()
      const diff = function (a, b) {
        return a - b
      }
      const idx = data |> pluck('region') |> sort(diff)
      this.currentTabs = (idx[0] ?? 1) - 1
      await this.getUserInfo()
      this.$nextTick(() => {
        this.$refs.bottomApplicationRef?.getRankList()
      })
    },
    async getConfig() {
      const {
        data: { data, errMsg, errCode }
      } = await getPromotionConfig()
      this.promotionConfig = data
      const l = Date.parse(new Date(this.promotionConfig?.last_start_time))
      const s = Date.parse(new Date(this.promotionConfig?.last_end_time))
      const t = new Date().getTime()
      if (t >= l) {
        this.isPromotionBegin = true
      }
      const startDate = new Date(this.promotionConfig?.last_start_time) // 起始日期
      const endDate = new Date(this.promotionConfig?.last_end_time) // 结束日期
      for (let date = startDate; date <= endDate; date.setDate(date.getDate() + 1)) {
        this.dayList.push({
          name: `${formatTime(new Date(date), 'MM/DD')}${
            formatTime(new Date(date), 'YYYY/MM/DD') === formatTime(new Date(), 'YYYY/MM/DD') ? '(今天)' : ''
          }`,
          value: formatTime(new Date(date), 'YYYYMMDD'),
          timeNumber: new Date(date)
        }) // 将日期添加到数组中
      }
      this.$nextTick(() => {
        this.$refs.rankingCardRef?.getCurrentDay()
      })
    },
    leftClick() {
      const pages = getCurrentPages()
      console.log('啥情况', pages)
      if (pages.length === 1) {
        uni.reLaunch({
          url: '/pages/index/index'
        })
      }
      // else {
      //   uni.navigateBack({
      //     delta: 1
      //   })
      // }
    },
    onPageScroll(top) {
      // console.log(top)
      if (top.scrollTop < 10) {
        this.topStyleBackIcon = require('@cdn?a3de87951613')
        this.topStyleImage = require('@cdn?3a089b10290f')
      } else {
        this.topStyleBackIcon = require('@cdn?39511568ff48')
        this.topStyleImage = require('@cdn?d08afa5e3614')
      }
      let bgColor = 0
      bgColor += top.scrollTop / 100
      this.bgTitleColor = `rgba(255, 255, 255, ${bgColor})`
    },
    onClickTabs(index) {
      this.currentTabs = index
      this.getUserInfo()
      this.$nextTick(() => {
        this.$refs.rankingCardRef?.getApiList()
        this.$refs.bottomApplicationRef?.getRankList()
      })
      // trackEvent('StudentPromotion', 'Click', 'SelectionZone', this.tabs[this.currentTabs]?.label)
    },
    onGoDesc() {
      uni.navigateTo({
        url: '/pages_activity/promotion-competition/rules'
      })
    },
    onApplication() {
      // trackEvent('StudentPromotion', 'Click', 'SignUpNow', promotionCompetitionFromData.value)
      this.$refs.applicationPopupRef.onOpen(1 + this.currentTabs)
    },
    onSignupOk() {
      this.getUserInfo()
      this.$refs.rankingCardRef.getApiList()
      const i = this.$refs.rankingCardRef?.navKey
      if (i === 0) {
        this.$refs.bottomApplicationRef.getRankList()
      } else {
        this.$refs.bottomApplicationRef.getDayRankList()
      }
    },
    onClickMoreDou() {
      // trackEvent('StudentPromotion', 'Click', 'SignUpMoreTiktok')
      this.$refs.participantDouPopupRef.onOpen(1 + this.currentTabs)
    },
    onClickTeamInviteDouPop() {
      // trackEvent('StudentPromotion', 'Click', 'InviteMoreMembers')
      this.$refs.participantDouPopupRef.onInvite(this.userParticipant[0] ?? {})
    },
    onJoinTeam(race_no) {
      this.$refs.joinTeamPopupRef.onOpen(race_no)
    },
    changeNavKey(index, dayCurrent) {
      this.$nextTick(() => {
        if (index === 0) {
          this.$refs.bottomApplicationRef?.getRankList()
        } else {
          this.$refs.bottomApplicationRef?.getDayRankList(dayCurrent)
        }
      })
    },
    setSwiperHeight(res) {
      if (res.boundingClientRect?.top < 0) return
      if (res.intersectionRatio > 0) {
        this.showBottomButton = false
      } else {
        this.showBottomButton = true
      }
    },
    onClickCode() {
      this.$refs.kefuPopupRef.onOpen()
    }
  }
}
</script>

<style lang="scss" scoped>
.page-bg {
  min-height: 100vh;
  background-color: #ff683f;
  background-image: url('~@cdn?5fa3ad475b5b');
  background-repeat: no-repeat;
  background-size: 100% auto;
}

.bg-text {
  background-image: url('~@cdn?5cbe4c56a3ab');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
</style>
