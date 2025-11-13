<template>
  <div class="bg-[#F3F3F3] min-h-[100vh]">
    <div class="h-280 bg-EB rounded-b-[24px] relative">
      <img src="@cdn?28b1a200f8b1" class="w100p h-280 rounded-b-[24px]" />
      <div
        class="absolute right-0 top-[92px] w-128 h-60 rounded-l-[40px] flex-center fs-22 font-weight-500 cfff"
        style="background: rgb(0 0 0 / 26%)"
        @click="onRule"
      >
        活动规则
      </div>
    </div>
    <div class="pl-20 pr-20 pt-20">
      <high-commission-item
        v-for="(item, index) in commissionList"
        :key="index"
        :item="item"
        @onAddShowCase="onAddShowCase"
        @onSuccess="onSuccess"
      ></high-commission-item>
    </div>
    <div v-if="!showHistory" class="flex-center pb-24" @click="getHistoryCommissionList">
      <span class="c666 fs-24">高佣团历史商品</span>
      <img src="@cdn?2718446afda4" class="w-20 h-20 ml-6" />
    </div>
    <div class="pl-20 pr-20 pt-20">
      <high-commission-item
        v-for="(item, index) in historyCommissionList"
        :key="index"
        :item="item"
        @onAddShowCase="onAddShowCase"
        @onSuccess="onSuccess"
      ></high-commission-item>
    </div>
    <u-loadmore
      v-if="showHistory"
      :margin-top="24"
      :status="loadStatus"
      icon-color="#FF7752"
      @loadmore="getHistoryCommissionList"
    ></u-loadmore>
    <div class="h-150"></div>
    <div class="fixed bottom-0 left-0 right-0 bg-f safe-area-padding">
      <div class="pt-20 pb-20">
        <u-button
          type="primary"
          shape="circle"
          color="#FF5628"
          :custom-style="{
            width: '700rpx',
            height: '72rpx',
            fontSize: '28rpx',
            fontWeight: 600
          }"
          @click="onSuccess(commissionList)"
          >一键参团，加橱窗
        </u-button>
      </div>
    </div>
    <rule-popup ref="rulePopupRef"></rule-popup>
    <dou-showcase-popup
      ref="douShowcasePopupRef"
      :is-from-high="isFromHigh"
      :add_source="SOURCE_HIGH_COMMISSION_GROUP_TO_DETAIL"
      :from_index="FROM_INDEX_COMMISSION_GROUP"
      @success="onAddShowcaseSuccess"
    ></dou-showcase-popup>
    <join-group-popup ref="joinGroupPopupRef"></join-group-popup>
  </div>
</template>
<script>
import RulePopup from './components/rule-popup.vue'
import HighCommissionItem from './components/hight-commission-item.vue'
import { addGoodsGroupJoin, getGoodsGroupHistoryList, getGoodsGroupList } from '../../services/module/commssion'
import DouShowcasePopup from '../../components/common/dou-showcase-popup.vue'
import JoinGroupPopup from './components/join-group-popup.vue'
import { trackEvent } from '../../common/event'
import { SOURCE_HIGH_COMMISSION_GROUP_TO_DETAIL } from '../../utils/const/add-source'
import { FROM_INDEX_COMMISSION_GROUP } from '@/utils/const/from-index'
import { concat } from 'ramda'
export default {
  components: { JoinGroupPopup, DouShowcasePopup, HighCommissionItem, RulePopup },
  data() {
    return {
      commissionList: [],
      historyCommissionList: [],
      pageInfo: {
        page: 1,
        total_count: 0,
        total_page: 1,
        size: 10
      },
      loadStatus: 'loading',
      showHistory: false,
      isFromHigh: true,
      SOURCE_HIGH_COMMISSION_GROUP_TO_DETAIL,
      FROM_INDEX_COMMISSION_GROUP
    }
  },
  onLoad(option) {
    if (option?.isFromPage === 'code') {
      trackEvent('HighCommission', 'View')
    }
    this.getCommissionList()
  },
  onReachBottom() {
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    if (!this.showHistory) return
    this.getHistoryCommissionList()
  },
  onShareAppMessage() {
    return {
      title: '蝉选高佣团',
      imageUrl: require('@cdn?6c9d5b53d366'),
      path: `pagesA/welfare/highCommissionGroup`
    }
  },
  methods: {
    async getCommissionList() {
      try {
        const {
          data: { data, errCode }
        } = await getGoodsGroupList({
          page: 1,
          size: 1000
        })
        this.commissionList = data?.list
      } catch (e) {
        console.log(e)
      }
    },
    async getHistoryCommissionList() {
      this.showHistory = true
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, errCode }
        } = await getGoodsGroupHistoryList(this.pageInfo)
        this.historyCommissionList = data?.list |> concat(this.historyCommissionList)
        this.pageInfo = data?.page_info
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    onRule() {
      this.$refs.rulePopupRef.onOpen()
    },
    onAddShowCase(item) {
      this.isFromHigh = false
      this.$refs.douShowcasePopupRef.onOpen([item])
    },
    onSuccess(arr = []) {
      this.isFromHigh = true
      this.$refs.douShowcasePopupRef.onOpen(arr)
    },
    async onAddShowcaseSuccess(l, ids, isForm, goodsList) {
      console.log(l, 'lllllllllllll')
      console.log(goodsList, 'goodsListgoodsListgoodsList')
      if (!this.isFromHigh) return
      try {
        if (goodsList.length > 1) {
          const {
            data: { data, errCode, msg }
          } = await addGoodsGroupJoin({
            onekey: true
          })
          if (errCode !== 0) {
            uni.showToast({
              title: msg,
              icon: 'none'
            })
            return
          }
          uni.showToast({
            title: data,
            icon: 'none'
          })
          if (isForm) {
            this.$refs.joinGroupPopupRef.onOpen(l, goodsList[0].focus_step)
          }
          this.onResetList()
        } else {
          const {
            data: { data, errCode, msg }
          } = await addGoodsGroupJoin({
            product_id: goodsList[0].product_id,
            activity_id: goodsList[0].activity_id,
            promotion_start_time: goodsList[0].promotion_start_time
          })
          if (errCode !== 0) {
            uni.showToast({
              title: msg,
              icon: 'none'
            })
            return
          }
          if (isForm) {
            this.$refs.joinGroupPopupRef.onOpen(l, goodsList[0].focus_step)
          }
          this.onResetList()
        }
      } catch (e) {
        console.log(e)
      }
    },
    onResetList() {
      this.getCommissionList()
    }
  }
}
</script>

<style scoped lang="scss"></style>
