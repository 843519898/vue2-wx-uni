<template>
  <div class="page-bg">
    <u-navbar :safe-area-inset-top="true" :bg-color="navbarColor" :auto-back="false">
      <div slot="left"></div>
      <div slot="center" class="u-nav-slot">
        <div @click="toHome">
          <div v-show="scrollTop == 0" class="h-90 flex align-items-center justify-content-center">
            <img src="@cdn?793843ad0873" class="h-31 w-17 load-img" alt="" />
            <div class="ml-35 text-34 font-600 text-[#fff]">返回蝉选</div>
          </div>
          <div v-show="scrollTop > 0" class="h-90 flex align-items-center justify-content-center">
            <img src="@cdn?a4f0e4c3608a" class="h-31 w-17 load-img" alt="" />
            <div class="ml-35 text-34 font-600 text-[#000]">返回蝉选</div>
          </div>
        </div>
      </div>
    </u-navbar>
    <div>
      <img src="@cdn?99c59f854818" class="w-full h-1082" alt="" />
    </div>
    <div
      class="anchor-point z-10"
      style="
        position: sticky;
        margin-top: -100rpx;
        backdrop-filter: blur(45rpx);
        background: rgb(255 255 255 / 30%);
      "
      :style="{ top: navStatusTitleHeight + 'px' }"
    >
      <div
        v-for="(item, index) in titleList"
        :key="index"
        class="banner-item"
        :class="{ check: index === currentContentIndex }"
        @click="titleClick(index, item)"
      >
        {{ item.name }}
      </div>
    </div>
    <!-- 累计发放 -->
    <div class="pl-30 pr-30 mt-48">
      <div
        class="flex justify-content-center align-items-center flex-direction-column rounded-40"
        style="background: linear-gradient(180deg, #fff 0%, #fff8b5 100%); box-shadow: 0 4rpx 34rpx -4px #e3d977"
      >
        <!-- <div class="mt-32 bg-[#00D079] rounded-45 w-396 h-82 flex justify-content-center align-items-center">
          <img src="@cdn?407528efff53" class="w-280 h-48 load-img" alt="" />
        </div> -->
        <!-- <div
          class="mt-32 text-26 font-700 text-[#fff] pl-58 pr-58 pt-10 pb-10 rounded-45 bg-[#00D079]"
          style="box-shadow: 0 4rpx 34rpx -4rpx #e3d977"
        >
          已累计发放奖励
        </div> -->
        <img src="@cdn?672c41aad624" class="w-390 h-121 mt-10" alt="" />
        <div class="mt-12 pb-32">
          <div class="flex align-items-center">
            <img src="@cdn?fa30a19d1bed" class="w-32 h-43 load-img" alt="" />
            <div class="ml-16 text-[#ff5628] text-70 font-700 num-font">{{ getNumberShow(accumulateGmvNum) }}</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 活动介绍 -->
    <div class="mt-65 pl-30 pr-30">
      <div class="flex align-items-center">
        <img id="a-1" src="@cdn?4ba369f40535" class="w-284 h-57 load-img" alt="" />
        <div class="w-1 h-54 bg-[#fff] ml-16 mr-16"></div>
        <div class="text-25 font-700" style="line-height: 1.3; color: rgb(255 255 255 / 80%)">
          <div class="flex num-font-light">
            <div class="w-100">{{ activityTime.startDate }}</div>
            <div>{{ activityTime.startHM }}</div>
          </div>
          <div class="flex num-font-light">
            <div class="w-100">{{ activityTime.endDate }}</div>
            <div>{{ activityTime.endHM }}</div>
          </div>
        </div>
      </div>
      <div class="mt-45 content-1 pt-60 pl-55 pb-40" style="color: rgb(255 255 255 / 80%)">
        <div class="flex align-items-center">
          <img src="@cdn?a49a486a5703" class="w-46 h-46 load-img" alt="" />
          <div class="ml-16 text-40 font-700 cfff">邀请新达人</div>
        </div>
        <div class="pl-62 text-28 mt-12">只需邀请您的朋友们授权蝉选。</div>
        <div class="mt-36 flex align-items-center">
          <img src="@cdn?63113cfcd8d7" class="w-46 h-46 load-img" alt="" />
          <div class="ml-16 text-40 font-700 cfff">达人出单</div>
        </div>
        <div class="pl-62 text-28 mt-12">您的朋友通过蝉选专属链接出单。</div>
        <div class="mt-36 flex align-items-center">
          <img src="@cdn?3c94449943a8" class="w-46 h-46 load-img" alt="" />
          <div class="ml-16 text-40 font-700 cfff">赚取奖励</div>
        </div>
        <div class="pl-62 text-28 mt-12">
          好友出单后，您和您的好友都将根据GMV获得叠加现金奖励<br /><span class="font-600"
            >（好友赚多少钱，您也获得多少钱！！）</span
          >
        </div>
      </div>
      <div class="content-2 pt-24 pb-24 pl-56 pr-56 text-[#ff562c]">
        <!-- <img src="@cdn?97ac86cb2977" class="w-576 h-115" alt="" /> -->
        <div class="font-700 text-44">
          仅三步<span class="text-24 font-400">，</span><span class="text-24 font-400 ml-4">轻松赚奖励</span>
        </div>
        <div class="text-24 mt-6">快点击下方邀请好友，一起参与蝉选拉新补贴计划吧！</div>
      </div>
    </div>
    <!-- 活动奖励 -->
    <div class="pl-30" style="margin-top: -60rpx">
      <img src="@cdn?e78d72d63d06" class="w-full h-792 load-img" alt="" />
    </div>
    <!-- 我的奖励 -->
    <div class="mt-65 pl-30 pr-30">
      <div id="a-2" class="flex align-items-center">
        <img src="@cdn?9740e5d93d1d" class="w-284 h-57 load-img" alt="" />
        <div class="w-1 h-54 bg-[#fff] ml-16 mr-16"></div>
        <div class="text-25 font-700" style="color: rgb(255 255 255 / 80%)">
          <div class="">奖励到蝉选钱包</div>
          <div class="">需手动提现</div>
        </div>
      </div>
      <div class="flex mt-36">
        <div class="rounded-94 p-6 flex text-24 fong-400 is-invite-box">
          <div :class="{ check: isInvited }" class="pt-8 pb-8 pl-24 pr-24" @click="isInvited = true">
            我是邀请人
          </div>
          <div :class="{ check: !isInvited }" class="pt-8 pb-8 pl-24 pr-24" @click="isInvited = false">
            我是被邀请人
          </div>
        </div>
      </div>
      <div v-if="isInvited" class="mt-45 common-box pt-46 pl-36 pr-36 pb-50">
        <div
          class="h-72 rounded-4 bg-[#fffde2] grid grid-cols-3 text-[#ff5628] text-24 text-center leading-72 font-500"
        >
          <div>累计邀请</div>
          <div>预估奖励</div>
          <div>已结算奖励</div>
        </div>
        <div
          class="mt-8 h-72 rounded-4 grid grid-cols-3 text-[#fff] text-24 text-center leading-72 font-500"
          style="background: rgb(255 255 255 / 10%)"
        >
          <div>{{ myRewardStatData.invited_user_count }}</div>
          <div>¥{{ myRewardStatData.reward }}</div>
          <div>¥{{ myRewardStatData.reality_reward }}</div>
        </div>
      </div>
      <div v-else class="mt-45 common-box pt-46 pl-36 pr-36 pb-50">
        <div
          class="h-72 rounded-4 bg-[#fffde2] grid grid-cols-3 text-[#ff5628] text-24 text-center leading-72 font-500"
        >
          <div>邀请者</div>
          <div>预估奖励</div>
          <div>已结算奖励</div>
        </div>
        <div
          class="mt-8 h-72 rounded-4 grid grid-cols-3 text-[#fff] text-24 text-center leading-72 font-500"
          style="background: rgb(255 255 255 / 10%)"
        >
          <div>{{ myRewardStatData.invite_user_name ? myRewardStatData.invite_user_name : '-' }}</div>
          <div>¥{{ myRewardStatData.invite_reward }}</div>
          <div>¥{{ myRewardStatData.invite_reality_reward }}</div>
        </div>
      </div>
    </div>
    <!-- 我邀请的新用户 -->
    <div class="mt-65 pl-30 pr-30">
      <div class="flex align-items-center">
        <img src="@cdn?79f210bcec13" class="w-497 h-57 load-img" alt="" />
        <div class="w-1 h-54 bg-[#fff] ml-16 mr-16"></div>
        <div class="text-25 font-700" style="color: rgb(255 255 255 / 80%)">
          <div class="">截止</div>
          <div class="">{{ myInviteUserData.updateTime }}</div>
        </div>
      </div>
      <div class="mt-40 common-box p-36">
        <div class="text-24 text-[#fff] font-600">目前已经邀请{{ myInviteUserData.page_info.total_count }}人</div>
        <div class="mt-30 h-72 rounded-4 bg-[#fffde2] grid grid-cols-4 text-[#ff5628] text-24 leading-72 font-500">
          <div class="pl-20">用户名称</div>
          <div>授权天数</div>
          <div>累计成交额</div>
          <div>预估奖励</div>
        </div>
        <div
          v-for="(item, index) in myInviteUserData.list"
          :key="index"
          class="mt-8 h-72 rounded-4 grid grid-cols-4 text-[#fff] text-24 leading-72 gap-8 font-500"
          style="background: rgb(255 255 255 / 10%)"
        >
          <div class="pl-20 ellipsis-1">{{ item.invited_user_name }}</div>
          <div>{{ item.oauth_day }}</div>
          <div class="ellipsis-1">¥{{ getNumberShow(item.pay_gmv) }}</div>
          <div>¥{{ getNumberShow(item.reward) }}</div>
        </div>
        <!-- 没有数据 -->
        <div v-if="myInviteUserData.page_info.total_count === 0">
          <div class="mt-16 text-align-center text-[#fff] text-24">暂无数据</div>
        </div>
        <div></div>
        <div v-if="showInviteBtnBox" class="mt-26 grid grid-cols-2 gap-20">
          <div
            class="h-72 leading-72 text-align-center rounded-8 text-[#fff] text-28 font-600 bg-[#00d079]"
            :class="{ 'not-click': myInviteUserData.formData.page == 1 }"
            @click="myInviteUserLast"
          >
            上一页
          </div>
          <div
            class="h-72 leading-72 text-align-center rounded-8 text-[#fff] text-28 font-600 bg-[#00d079]"
            :class="{ 'not-click': hasInviteNextPage }"
            @click="myInviteUserNext"
          >
            下一页
          </div>
        </div>
        <div class="mt-30 text-22" style="color: rgb(255 255 255 / 50%)">
          <div class="text-center">仅统计每个达人授权60天内</div>
          <div class="text-center">使用蝉选专属链接带货出单的结算GMV数据</div>
        </div>
      </div>
    </div>
    <!-- 奖励排行榜 -->
    <div class="mt-65 pl-30 pr-30">
      <div id="a-3" class="flex align-items-center">
        <img src="@cdn?a0d7153cd894" class="w-355 h-57" alt="" />
        <div class="w-1 h-54 bg-[#fff] ml-16 mr-16"></div>
        <div class="text-25 font-700" style="color: rgb(255 255 255 / 80%)">
          <div class="">数据更新</div>
          <div class="">{{ rewardRankUpdateTime }}</div>
        </div>
      </div>
      <div class="mt-40 content-3 pb-32 flex flex-direction-column justify-content-center align-items-center">
        <!-- <div
          class="text-26 font-700 text-[#fff] pl-58 pr-58 pt-10 pb-10 rounded-45 bg-[#00D079]"
          style="box-shadow: 0 4rpx 34rpx -4rpx #e3d977"
        >
          已累计发放奖励
        </div> -->
        <img src="@cdn?672c41aad624" class="w-390 h-121 mt-10" alt="" />
        <div class="mt-12">
          <div class="flex align-items-center">
            <img src="@cdn?fa30a19d1bed" class="w-32 h-43 load-img" alt="" />
            <div class="ml-16 text-[#ff5628] text-70 font-700 num-font">{{ getNumberShow(accumulateGmvNum) }}</div>
          </div>
        </div>
      </div>
      <div class="content-4 pt-36 pl-36 pr-36 pb-48">
        <div
          class="mt-30 h-72 rounded-4 bg-[#fffde2] grid text-[#ff5628] text-24 leading-72 gap-10 font-500"
          style="grid-template-columns: 100rpx 1fr 1fr 1fr"
        >
          <div class="text-center">排名</div>
          <div>用户</div>
          <div>邀请人数</div>
          <div>预估收益</div>
        </div>
        <div
          v-for="(item, index) in rewardRankList"
          :key="index"
          class="mt-8 h-72 rounded-4 grid text-[#fff] text-24 leading-72 gap-10 font-500"
          style="background: rgb(255 255 255 / 10%); grid-template-columns: 100rpx 1fr 1fr 1fr"
        >
          <div v-if="index > 2" class="ellipsis-1 text-center">{{ index + 1 }}</div>
          <div v-else class="flex justify-content-center align-items-center">
            <img v-if="index == 0" src="@cdn?56732ae74d64" class="w-48 h-48" alt="" />
            <img v-if="index == 1" src="@cdn?0d719fc87c99" class="w-48 h-48" alt="" />
            <img v-if="index == 2" src="@cdn?57e2d1ca8ecc" class="w-48 h-48" alt="" />
          </div>
          <div>{{ item.invite_user_name }}</div>
          <div class="ellipsis-1">{{ item.invited_user_count }}</div>
          <div>¥{{ getNumberShow(item.total_reward) }}</div>
        </div>
        <!-- 没有数据 -->
        <div v-if="rewardRankList.length === 0">
          <div class="mt-16 text-align-center text-[#fff] text-24">暂无数据</div>
        </div>
      </div>
    </div>
    <!-- 奖励规则 -->
    <div class="mt-65 pl-30 pr-30">
      <div id="a-4"><img src="@cdn?17b3a93e71b6" class="w-284 h-57 load-img" alt="" /></div>
      <div class="mt-36 text-[#fff] text-28" style="line-height: 48rpx">
        活动时间 2024年{{ activityTime.range }}，新达人需在活动期间内完成授权，视为参与活动有效。
        示例：您邀请新用户A，新用户A在活动期间内授权通过蝉选平台的链接出单，新用户A的结算订单成交额(授权
        60天内)=10000元，①您可获得奖励=10000*1%=100元奖励，②新用户A可获得奖励=10000*1%=100元奖励
      </div>
    </div>
    <!-- 活动规则 -->
    <div class="mt-65 pl-30 pr-30">
      <div><img src="@cdn?f2eb331625f4" class="w-284 h-57 load-img" alt="" /></div>
      <div class="mt-36 text-[#fff] text-28" style="line-height: 48rpx">
        <div class="flex">
          <div class="serial-number">1.</div>
          <div>
            邀请者需通过活动链接邀请「未注册过且未授权过蝉选的新达人」，必须是新达人在平台新授权的抖音号所产生的订单，不符合要求无法获得奖励。【授权解除，重新授权不算】
          </div>
        </div>
        <div class="flex">
          <div class="serial-number">2.</div>
          <div>
            新达人需在活动期间内授权(用户注册蝉选当天为第一天)，使用蝉选专属高佣链接带货，授权后60天内的结算订单计入有效奖励。
          </div>
        </div>
        <div class="flex">
          <div class="serial-number">3.</div>
          <div>
            奖励方式:邀请人与被邀请人均可获得被邀请新达人在活动期间授权60天内产生的蝉选有效订单成交额*1%。若被邀请人在计算奖励期间取消授权双方均无法获得奖励，
          </div>
        </div>
        <div class="flex">
          <div class="serial-number">4.</div>
          <div>
            同一用户仅计算一次拉新奖励，同一用户是指使用同一账号、手机号(包括同一手机号/辅助手机号)、设备、提现账户、身份证、收货地址等与用户身份相关信息，任意一项或数项存在相同、相似、非真实有效、通过特定标记形成关联，或官方有合理理由认为存在关联的，均视为同一个用户。
          </div>
        </div>
        <div class="flex">
          <div class="serial-number">5.</div>
          <div>
            本平台禁止一切违规作弊行为，如有发现，将不予或扣回全部异常奖励金额，必要时追究违规者法律责任！本活动最终解释权归蝉选所有。
          </div>
        </div>
      </div>
    </div>
    <!-- 关于订单 -->
    <div class="mt-65 pl-30 pr-30">
      <div><img src="@cdn?b1f6a20303fa" class="w-284 h-57 load-img" alt="" /></div>
      <div class="mt-36 text-[#fff] text-28" style="line-height: 48rpx">
        <div class="flex">
          <div class="serial-number">1.</div>
          <div>已付款：下单后付款的订单，这部分产生的成交奖励会按照订单创建的时间计入预估。</div>
        </div>
        <div class="flex">
          <div class="serial-number">2.</div>
          <div>已失效：已付款的订单如果取消，奖励将会从预估中扣除。</div>
        </div>
        <div class="flex">
          <div class="serial-number">3.</div>
          <div>已收货：已付款的订单确认收货后，暂未结算时，不计入有效订单金额。</div>
        </div>
        <div class="flex">
          <div class="serial-number">4.</div>
          <div>已结算：在官方平台已完成结算状态的订单，计入有效订单金额。</div>
        </div>
        <div class="flex">
          <div class="serial-number">5.</div>
          <div>
            由于预估金额和确认结算金额计算时间不同，会造成预估奖励和结算奖励有一定的差距，以最终结算订单为准进行奖励核算。
          </div>
        </div>
        <div class="flex">
          <div class="serial-number">6.</div>
          <div>预估到账奖励：剔除退货退款订单GMV*1%的奖励</div>
        </div>
        <div class="flex">
          <div class="serial-number">7.</div>
          <div>已结算奖励:结算后的订单GMV*1%</div>
        </div>
      </div>
    </div>
    <!-- 关于奖励与提现 -->
    <div class="mt-65 pl-30 pr-30 pb-30">
      <div><img src="@cdn?7c86fc0d0971" class="w-497 h-57 load-img" alt="" /></div>
      <div class="mt-36 text-[#fff] text-28" style="line-height: 48rpx">
        <div class="flex">
          <div class="serial-number">1.</div>
          <div>
            需选择带有【蝉选高佣】字样的商品，带货出单后才可计入奖励。如果带货时是【蝉选高佣】的商品，但出单后该商品结束合作，变为公开佣金，也视为没有奖励。
          </div>
        </div>
        <div class="flex">
          <div class="serial-number">2.</div>
          <div>
            可提现收入：每日25日可提取上个月产生的可提现的实际收益。提现收取6%手续费。例：9月产生的收益要到10月25日才可以提现，奖励预估在一周内到账。
          </div>
        </div>
        <div class="flex">
          <div class="serial-number">3.</div>
          <div>奖励在【蝉选小程序一我的一钱包】中提现。</div>
        </div>
      </div>
    </div>
    <div class="h-180"></div>
    <bottom-fixed bg-color="#FF7557">
      <div class="pt-20 pb-20 flex justify-content-center">
        <img src="@cdn?721eda1ba3f7" class="w-690 h-100" alt="" @click="openShare" />
        <!-- <div
          class="rounded-8 bg-[#00d079] h-100 flex justify-content-center align-items-center"
          @click="openShare"
        >
          <img src="@cdn?482276fd7c2e" class="w-160 h-40 load-img" alt="" />
        </div> -->
      </div>
    </bottom-fixed>
    <!-- <img src="@cdn?081a6bb700e4" class="w-100 h-109 kefu-btn z-11" alt="" @click="showKefu" /> -->
    <img src="@cdn?99c84e49f39a" class="w-100 h-109 kefu-btn z-11" alt="" @click="showGonglue" />
    <SharePop ref="SharePopRef" @shareLinkScene="shareLinkScene" />
    <InvitationStrategyPop ref="InvitationStrategyPopRef" />
    <NewSubsidyPop ref="NewSubsidyPopRef" />
    <NewSubsidyPop2 ref="NewSubsidyPopRef2" />
    <PromptPop ref="PromptPopRef" />
    <InvitationGuidePop ref="InvitationGuidePopRef" />
  </div>
</template>

<script>
import BottomFixed from '@/components/common/bottom-fixed.vue'
import {
  accumulateGmv,
  myRewardStat,
  myInviteUserStat,
  rewardRank,
  checkLaxinNotice
} from '@/services/module/activity.js'
import { getNumberShow, getRect } from '@/utils/tools.js'
import { sls, storageGetTodayIsUse, storageSetTodayIsUse } from '@/utils/storage.js'
import Vue from 'vue'
import SharePop from './components/share-pop.vue'
import { mapGetters } from 'vuex'
import { gotoLogin } from '@/common/login.js'
import dayjs from 'dayjs'
import InvitationStrategyPop from './components/invitation-strategy-pop.vue'
import NewSubsidyPop from './components/new-subsidy-pop.vue'
import NewSubsidyPop2 from './components/new-subsidy-pop2.vue'
import PromptPop from './components/rpompt-pop.vue'
import { trackEvent } from '@/common/event'
import InvitationGuidePop from './components/invitation-guide-pop.vue'
export default {
  components: {
    BottomFixed,
    SharePop,
    InvitationStrategyPop,
    NewSubsidyPop,
    NewSubsidyPop2,
    PromptPop,
    InvitationGuidePop
  },
  data() {
    return {
      currentContentIndex: 0,
      titleList: [
        { name: '活动介绍', id: 'a-1', top: 0 },
        { name: '我的奖励', id: 'a-2', top: null },
        { name: '排行榜', id: 'a-3', top: null },
        { name: '奖励规则', id: 'a-4', top: null }
      ],
      navbarColor: 'transparent',
      scrollTop: 0,
      navStatusTitleHeight: Vue.prototype.statusBar + Vue.prototype.customBar,
      accumulateGmvNum: null,
      myRewardStatData: {
        invited_user_count: null,
        reward: null,
        reality_reward: null,
        invite_user_id: 0,
        invite_user_name: null,
        invite_reward: 0,
        invite_reality_reward: 0
      },
      myInviteUserData: {
        list: [],
        page_info: {
          total_count: 0,
          total_page: 0
        },
        formData: {
          page: 1,
          size: 10
        },
        loading: false,
        updateTime: null
      },
      rewardRankList: [],
      rewardRankUpdateTime: null,
      scene: null,
      activityTime: {
        startDate: null,
        startHM: null,
        endDate: null,
        endHM: null
      },
      hasInviteCode: false,
      isInvited: true,
      takeGoodsIsShow: false
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    hasInviteNextPage() {
      if (this.myInviteUserData.formData.page == this.myInviteUserData.page_info.total_page) return true
      if (this.myInviteUserData.page_info.total_page === 0) return true
      return false
    },
    showInviteBtnBox() {
      if ([0, 1].includes(this.myInviteUserData.page_info.total_page)) return false
      return true
    }
  },
  created() {},
  onLoad({ scene = null }) {
    // this.$refs.NewSubsidyPopRef.open()
    // this.$refs.NewSubsidyPopRef2.open()
    trackEvent('PullinFission', 'View')
    // this.$refs.NewSubsidyPopRef.open()
    this.isGetCheckLaxinNotice()
    if (scene) {
      sls('luodi_invite_user_id', scene)
      this.hasInviteCode = true
      this.checkIsNew()
    }
  },
  onShow() {
    this.pageInitGet()
    if (this.isLoginBack()) {
      this.$refs.NewSubsidyPopRef.close()
      this.checkIsNew()
    }
  },
  methods: {
    checkIsNew() {
      console.log(`${this.isLoginBack()},${this.hasInviteCode},${this.info?.is_new}`)
      // 先判断新被邀请用户登录了
      if (this.isLoginBack() && this.hasInviteCode && this.info?.is_new && !this.takeGoodsIsShow) {
        this.takeGoodsIsShow = true
        this.$refs.NewSubsidyPopRef2.open()
        return false
      }
      // 再判断不是新用户但是点击了邀请链接进来
      if (!this.takeGoodsIsShow && this.info?.id && this.hasInviteCode && !this.info?.is_new) {
        trackEvent('OldUserTips', 'View')
        this.takeGoodsIsShow = true
        this.$refs.PromptPopRef.open({
          content: `抱歉，您是老用户无法绑定<br /> 您可以点击邀请好友参与补贴活动`
        })
        return false
      }
      // 邀请链接进来没登录
      if (!this?.info?.id) {
        this.$refs.NewSubsidyPopRef.open()
      }
    },
    isLoginBack() {
      let pages = getCurrentPages()
      let prePage = pages[pages.length - 1]
      if (prePage?.data?.backSuccessInfo) return true
      return false
    },
    isGetCheckLaxinNotice() {
      const todayIsGet = storageGetTodayIsUse('checkLaxin')
      !todayIsGet && this.getCheckLaxinNotice()
    },
    async getCheckLaxinNotice() {
      const {
        data: { data, errCode }
      } = await checkLaxinNotice()
      if (!errCode) {
        storageSetTodayIsUse('checkLaxin')
        if (data.need_notice) {
          this.$refs.PromptPopRef.open({
            content: `您已成功邀请${data.invite_user_count}人，请提醒他们去选品带货<br /> 出单你才能拿奖励哦`
          })
        }
      }
    },
    pageInitGet() {
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 0
      })
      Promise.all([
        this.getAccumulateGmv(),
        this.getMyRewardStat(),
        this.getMyInviteUserStat(),
        this.getRewardRank()
      ]).then(() => {
        this.$nextTick(() => {
          this.getTitleNeedScroll()
        })
      })
      // this.getAccumulateGmv()
      // this.getMyRewardStat()
      // this.getMyInviteUserStat()
      // this.getRewardRank()
      // this.$nextTick(() => {
      //   this.getTitleNeedScroll()
      // })
    },
    getNumberShow,
    myInviteUserLast() {
      if (this.myInviteUserData.loading == true) return false
      if (this.myInviteUserData.formData.page == 1) return false
      this.myInviteUserData.formData.page--
      this.getMyInviteUserStat()
    },
    myInviteUserNext() {
      if (this.myInviteUserData.loading == true) return false
      if (this.myInviteUserData.formData.page == this.myInviteUserData.page_info.total_page) return false
      this.myInviteUserData.formData.page++
      this.getMyInviteUserStat()
    },
    async getAccumulateGmv() {
      const {
        data: {
          data: { accumulate_gmv, activity_start_time, activity_end_time },
          errCode,
          errMsg
        }
      } = await accumulateGmv()
      if (!errCode) {
        this.accumulateGmvNum = accumulate_gmv
        this.activityTime.startDate = dayjs(activity_start_time * 1000).format('MM/DD')
        this.activityTime.startHM = dayjs(activity_start_time * 1000).format('HH:mm:ss')
        this.activityTime.endDate = dayjs(activity_end_time * 1000).format('MM/DD')
        this.activityTime.endHM = dayjs(activity_end_time * 1000).format('HH:mm:ss')
        this.activityTime.range = `${dayjs(activity_start_time * 1000).format('MM/DD')}-${dayjs(
          activity_end_time * 1000
        ).format('MM/DD')}`
      }
    },
    async getMyRewardStat() {
      const {
        data: { data, errCode, errMsg }
      } = await myRewardStat()
      if (!errCode) {
        this.myRewardStatData = data
        if (this.myRewardStatData.invite_user_name) {
          this.isInvited = false
        }
      }
    },
    async getMyInviteUserStat() {
      this.myInviteUserData.loading = true
      try {
        const {
          data: {
            data: { list, page_info, update_time },
            errCode,
            errMsg
          }
        } = await myInviteUserStat({ ...this.myInviteUserData.formData })
        if (!errCode) {
          this.myInviteUserData.list = list ?? []
          this.myInviteUserData.page_info = page_info
          this.myInviteUserData.updateTime = dayjs(update_time * 1000).format('MM/DD HH:mm')
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.myInviteUserData.loading = false
      }
    },
    async getRewardRank() {
      const {
        data: { data, errCode, errMsg }
      } = await rewardRank()
      if (!errCode) {
        this.rewardRankList = data.list
        this.rewardRankUpdateTime = dayjs(data.update_time * 1000).format('MM/DD HH:mm')
      }
    },
    toHome() {
      uni.reLaunch({
        url: '/pages/index/index'
      })
    },
    imgLoadingEnding() {
      // 获取页面中所有的图片元素
      const images = document.querySelectorAll('.load-img')
      // 统计加载完成的图片数量
      let loadedCount = 0

      // 遍历每个图片元素
      for (let i = 0; i < images.length; i++) {
        const image = images[i]

        // 监听图片加载完成事件
        image.addEventListener('load', () => {
          loadedCount++
          // console.log({ loadedCount })
          // 判断是否所有图片都加载完成
          if (loadedCount === images.length) {
            // 所有图片加载完成的逻辑
            this.getTitleNeedScroll()
          }
        })

        // 监听图片加载错误事件
        image.addEventListener('error', () => {
          loadedCount++

          // 判断是否所有图片都加载完成
          if (loadedCount === images.length) {
            // 所有图片加载完成的逻辑
            this.getTitleNeedScroll()
          }
        })
      }
    },
    titleClick(index, { top }) {
      // this.currentContentIndex = index
      console.log(top)
      uni.pageScrollTo({
        scrollTop: top,
        duration: 300
      })
    },
    getTitleNeedScroll() {
      this.titleList.forEach((item, index) => {
        let query = uni.createSelectorQuery().in(this)
        query.select(`#${item.id}`).boundingClientRect()
        query.exec((res) => {
          let top = res[0].top - this.navStatusTitleHeight + res[0].height - 120 // 120是banner 本身高度的值
          this.titleList[index].top = Math.round(top)
        })
      })
      this.checkTitle()
    },
    checkTitle(scrollTop) {
      for (let index = this.titleList.length - 1; index >= 0; index--) {
        const itemHeight = this.titleList[index].top
        if (scrollTop + 2 >= itemHeight && itemHeight) {
          this.currentContentIndex = index
          break
        }
        if (index === 0) {
          this.currentContentIndex = 0
        }
      }
    },
    openShare() {
      trackEvent('PullinFission', 'Click', 'Invite')
      if (!this.token) {
        gotoLogin()
        uni.navigateTo({
          url: '/pagesA/common/login/index'
        })
        return
      }
      uni.navigateTo({
        url: '/pages_activity/pull-new/invited-friend'
      })
      // this.$refs.SharePopRef.open()
    },
    shareLinkScene(scene) {
      this.scene = scene
    },
    showKefu() {
      this.$refs.InvitationStrategyPopRef.open()
    },
    showGonglue() {
      trackEvent('PullinFission', 'Click', '邀请攻略')
      this.$refs.InvitationGuidePopRef.open()
    }
  },
  async onPullDownRefresh() {
    uni.stopPullDownRefresh()
  },
  onPageScroll({ scrollTop }) {
    this.scrollTop = scrollTop
    if (scrollTop > 0) {
      this.navbarColor = '#ffffff'
    } else {
      this.navbarColor = 'transparent'
    }
    this.checkTitle(scrollTop)
  },
  onShareAppMessage() {
    trackEvent('Invite', 'Click', 'DirectSharing')
    const sharePath = `pages_activity/pull-new/index?scene=${this.scene}`
    console.log({ sharePath })
    return {
      title: '抢大额现金红包！！',
      imageUrl: require('@cdn?f85c0189b655'),
      path: sharePath
    }
  }
}
</script>

<style lang="scss" scoped>
.page-bg {
  min-height: 300vh;
  background: repeating-linear-gradient(180deg, #ff285c 0%, #ff9243 1000rpx, #ff9243 80%, #ff285c 100%);
  background-size: 100% 100%;

  .anchor-point {
    display: grid;
    width: 100%;
    height: 120rpx;
    font-size: 32rpx;
    line-height: 122rpx;
    color: #fff;
    text-align: center;
    background: rgb(255 255 255 / 35%);
    grid-template-columns: repeat(4, 1fr);

    .banner-item {
      position: relative;
      font-weight: 600;
      background: #ff4216;
      transition: all 0.3s;

      &.check {
        color: #ff5628;
        background: linear-gradient(180deg, #fff 0%, #fff8b5 100%);
      }

      &:not(:last-child) {
        &::after {
          position: absolute;
          top: 15rpx;
          right: 0;
          bottom: 15rpx;
          width: 1rpx;
          height: calc(100% - 30rpx);
          background: #fff;
          content: '';
        }
      }
    }
  }

  .content-1 {
    background: linear-gradient(180deg, #ff7751 0%, #ff3609 100%);
    border-top: 4rpx solid rgb(255 255 255 / 80%);
    border-right: 4rpx solid rgb(255 255 255 / 80%);
    border-left: 4rpx solid rgb(255 255 255 / 80%);
    border-radius: 40rpx 40rpx 0rpx 0rpx;
  }

  .content-2 {
    background: linear-gradient(180deg, #fff 0%, #fff8b5 100%);
    border-radius: 0 0 40rpx 40rpx;
  }

  .common-box {
    background: linear-gradient(180deg, #ff7751 0%, #ff3609 100%);
    border: 4rpx solid rgb(255 255 255 / 80%);
    border-radius: 40rpx;
    // border-image: linear-gradient(to right, #8f41e9, #578aef) 1;
  }

  .content-3 {
    background: linear-gradient(180deg, #fff 0%, #fff8b5 100%);
    border-radius: 40rpx 40rpx 0rpx 0rpx;
  }

  .content-4 {
    background: linear-gradient(180deg, #ff7751 0%, #ff3609 100%);
    border-right: 4rpx solid rgb(255 255 255 / 80%);
    border-bottom: 4rpx solid rgb(255 255 255 / 80%);
    border-left: 4rpx solid rgb(255 255 255 / 80%);
    border-radius: 0 0 40rpx 40rpx;
  }

  .not-click {
    pointer-events: none;
    opacity: 0.85;
  }

  .serial-number {
    width: 24rpx;
    margin-right: 6rpx;
    text-align: right;
    flex-shrink: 0;
  }
}

.kefu-btn {
  position: fixed;
  right: 10rpx;
  bottom: 240rpx;
}

.is-invite-box {
  line-height: 1;
  color: #ff5628;
  background: rgb(255 255 255 / 80%);

  .check {
    color: #fff;
    background: linear-gradient(180deg, #ff754e 0%, #ff3d11 100%);
    border-radius: 15px;
  }
}
</style>
