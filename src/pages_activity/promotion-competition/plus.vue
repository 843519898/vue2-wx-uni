<template>
  <div class="page-bg pb30">
    <u-navbar title="电商学员晋级赛" :auto-back="true" placeholder :bg-color="bgTitleColor" @leftClick="leftClick">
      <div slot="left" class="u-nav-slot">
        <img :src="topStyleBackIcon" class="w-64 h-64" />
      </div>
      <div slot="center" class="u-nav-slot">
        <img :src="topStyleImage" class="w-92 h-36" />
      </div>
    </u-navbar>
    <div class="w-full h-740 absolute top-0 top-bg z-0">
      <img class="h-740 w-full relative z-2" src="@cdn?ee5e6eeb2fcd" alt="" />
      <div class="bg-title flex-center absolute rounded-48">
        <div class="text-24 c-primary">第{{ promotionConfig.period }}期：{{ periodTitle }}</div>
      </div>
    </div>
    <!--    <img class="w-full h-740 absolute top-0" src="@cdn?36b0347a4d04" alt="" />-->
    <div class="w-full h-560"></div>
    <!--    <img class="w-full h-560" src="@cdn?ab34893fff5c" alt="" />-->
    <plus-rewards class="relative" @openRules="openRules" />
    <plus-my />
    <plus-pallet-list @addUser="addUser" />
    <text-popup ref="textDescPopupRef"></text-popup>
    <dou-showcase-popup
      ref="douShowcasePopup"
      :from_index="FROM_INDEX_PLUS_DETAIL()"
      :add_source="SOURCE_PLUS_PALLET_ADD"
      title="选择抖音号"
    />
  </div>
</template>
<script>
import PlusRewards from '@/pages_activity/promotion-competition/components/plus-rewards.vue'
import PlusMy from '@/pages_activity/promotion-competition/components/plus-my.vue'
import PlusPalletList from '@/pages_activity/promotion-competition/components/plus-pallet-list.vue'
import TextPopup from '@/pages_activity/promotion-competition/components/text-popup.vue'
import DouShowcasePopup from '@/components/common/dou-showcase-popup.vue'
import { cmmRoutes } from '@/routes'
import { mapGetters } from 'vuex'
import { getPromotionConfig } from '@/services/module/activity'
import { SOURCE_PLUS_PALLET_ADD } from '@/utils/const/add-source'
import { FROM_INDEX_PLUS_DETAIL } from '@/utils/const/from-index'
import dayjs from 'dayjs'

export default {
  components: { DouShowcasePopup, TextPopup, PlusRewards, PlusMy, PlusPalletList },
  provide() {
    return {
      promotionConfig: () => this.promotionConfig
    }
  },
  data() {
    return {
      SOURCE_PLUS_PALLET_ADD,
      bgTitleColor: 'rgba(0, 0, 0, 0)',
      // topStyleBackIcon: require('@cdn?a3de87951613'),
      // topStyleImage: require('@cdn?3a089b10290f'),
      topStyleBackIcon: require('@cdn?39511568ff48'),
      topStyleImage: require('@cdn?d08afa5e3614'),
      promotionConfig: {}
    }
  },
  onLoad(option) {
    this.getConfig()
  },
  onPageScroll(top) {
    // console.log(top)
    // if (top.scrollTop < 10) {
    //   this.topStyleBackIcon = require('@cdn?a3de87951613')
    //   this.topStyleImage = require('@cdn?3a089b10290f')
    // } else {
    //   this.topStyleBackIcon = require('@cdn?39511568ff48')
    //   this.topStyleImage = require('@cdn?d08afa5e3614')
    // }
    let bgColor = 0
    bgColor += top.scrollTop / 100
    this.bgTitleColor = `rgba(255, 255, 255, ${bgColor})`
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    periodTitle() {
      const start = dayjs(dayjs(this.promotionConfig.start_time).valueOf()).format('MM.DD')
      const end = dayjs(dayjs(this.promotionConfig.end_time).valueOf()).format('MM.DD')
      return start + '-' + end
    }
  },
  onShareAppMessage() {
    return {
      title: '晋级赛专属，带货额外奖千元现金',
      imageUrl: require('@cdn?11b5102dd1d6'),
      // imageUrl: require('@cdn?c331d997bf48'),
      path: `pages_activity/promotion-competition/plus`
    }
  },
  methods: {
    FROM_INDEX_PLUS_DETAIL() {
      return FROM_INDEX_PLUS_DETAIL
    },
    leftClick() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.reLaunch({
          url: '/pages/index/index'
        })
      }
    },
    openRules() {
      this.$refs.textDescPopupRef.onOpen({
        title: '活动规则',
        content: `1．只有带【指定货盘】商品链接所产生的订单才会计算进活动；以活动期间内所带商品的支付GMV作为最终核算标准，按照目标达成实际发放奖励。

2．只限已报名蝉选电商学员晋级赛成员参与，非晋级赛成员带单获得的奖励将不予以发放。

3．活动中途报名，成绩统计整个活动期间内【专属货盘】商品链接带货GMV。

4．如出现报名达人未报名晋级赛、报名抖音号与本人信息不符、虚假销售、刷单等情况，不予发放奖励；`,
        confirmText: '知道了'
      })
    },
    addUser(item) {
      if (!this.info?.phone) {
        cmmRoutes.nav2_login()
        return
      }
      this.$refs.douShowcasePopup.onOpen([item])
    },
    async getConfig() {
      const {
        data: { data, errMsg, errCode }
      } = await getPromotionConfig()
      this.promotionConfig = data
    }
  }
}
</script>
<style scoped lang="scss">
.page-bg {
  min-height: 100vh;
  background-color: #ff5628;
  //background-image: url('~@cdn?ab34893fff5c');
  //background-repeat: no-repeat;
  //background-size: 100% auto;
}

.bg-title {
  top: 167rpx;
  right: 250rpx;
  z-index: 1;
  padding: 9rpx 20rpx;
  font-size: 24rpx;
  background-color: #fff;
  transform: rotate3d(1, 1, 1, -11deg);
}
</style>
