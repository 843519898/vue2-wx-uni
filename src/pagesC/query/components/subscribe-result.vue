<template>
  <div>
    <template v-if="showHighCommissionList || otherKeys.length > 0">
      <div class="flex flex-col">
        <div class="text-#86909C text-24 ml-20 mt-24">暂无匹配商品，您可以：</div>
        <div class="flex w-full px-24 mt-24 gap-24 box-border my-grid">
          <!-- 左侧：试试其他关键词 -->
          <div
            class="bg-#F7F8FA rounded-24 p-24 flex-1 h-376 w-342 box-border"
            style="background: linear-gradient(0deg, rgb(255 243 216 / 20%) 0%, rgb(254 222 231 / 20%) 100%), #fff"
          >
            <div class="text-#111 text-24 font-500 mb-28 flex items-center">
              <img src="@cdn?56f765c43e34" class="w-28 h-28 mr-8" />
              <span>试试其他关键词：</span>
            </div>
            <div class="flex flex-wrap gap-16 flex-1">
              <div
                v-for="(keywordItem, keywordIndex) in otherKeys"
                :key="keywordIndex"
                class="bg-white text-#4E5969 text-24 px-16 h-56 rounded-40 flex items-center justify-between w-full box-border"
                @click="onSearchKeyword(keywordItem)"
              >
                <span class="truncate">&ldquo;{{ keywordItem.word }}&ldquo;</span>
                <div class="flex items-center">
                  <img src="@cdn?8e1b331ada00" class="w-20 h-20 mr-8" />
                  <span class="text-20">{{
                    keywordItem.product_num > 100 ? 100 + '+' : keywordItem.product_num
                  }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 右侧：联系专属选品官招商 -->
          <div class="flex-1 h-376 w-342">
            <img src="@cdn?292614d6bd1a" class="h-376 w-342 rounded-24 w-full" @click="onFuncButton(2)" />
          </div>
        </div>
      </div>
    </template>
    <template v-else>
      <div v-if="!extra_info.porudct_id_search_val" class="flex flex-col items-center pt-48">
        <img src="@cdn?c4adee2526c1" class="w-200 h-200" />
        <div class="text-#1D2129 text-32 font-500 mt-28">未找到结果</div>
        <div class="text-#86909C text-24 mt-16 flex items-center">
          搜索输入格式可能有误，试试用商品标题搜索吧！
          <img src="@cdn?3999dffcda54" class="w-32 h-32 ml-4" @click="onGoExcel" />
        </div>
        <div class="mt-32">
          <u-button
            type="primary"
            shape="circle"
            color="transparent"
            :custom-style="{
              width: '288rpx',
              height: '80rpx',
              color: '#4E5969',
              border: '2rpx solid #C9CDD4',
              fontSize: '32rpx'
            }"
            @click="onFuncButton(1)"
            >联系招商
          </u-button>
        </div>
      </div>
      <div v-else-if="extra_info.res_type === 2" class="flex flex-col items-center pt-48">
        <img src="@cdn?c4adee2526c1" class="w-200 h-200" />
        <div class="text-#1D2129 text-32 font-500 mt-28">暂无高佣商品，可订阅高佣推送通知</div>
        <div class="text-#86909C text-24 mt-16">有高佣了，第一时间微信通知您～</div>
        <div class="mt-32 flex">
          <u-button
            type="primary"
            shape="circle"
            color="transparent"
            :custom-style="{
              width: '288rpx',
              height: '80rpx',
              color: '#4E5969',
              border: '2rpx solid #C9CDD4',
              fontSize: '32rpx'
            }"
            @click="onFuncButton(3)"
            >联系招商
          </u-button>
          <u-button
            type="primary"
            shape="circle"
            color="#FF5628"
            :custom-style="{
              width: '288rpx',
              height: '80rpx',
              color: '#FFFFFF',
              fontSize: '32rpx',
              marginLeft: '32rpx'
            }"
            @click="onFuncDing(3)"
          >
            {{ extra_info.monitor_status === 1 ? '已订阅' : '立即订阅' }}
          </u-button>
        </div>
      </div>
    </template>

    <AttentionPopup ref="AttentionPopupRef" @ok="toAttentionPage"></AttentionPopup>
  </div>
</template>
<script>
import { trackEvent, reportWxEvent } from '@/common/event'
import { searchProductMonitor, searchProductMonitorCancel } from '@/services/module/commssion'
import { getHasSubscribe } from '@/services/module/user.js'
import AttentionPopup from '../../singleBlasting/components/attention-popup.vue'
import { cmmRoutes } from '@/routes'
import { getAppInlineH5Url } from '@/utils/tools'

export default {
  name: 'SubscribeResult',
  components: { AttentionPopup },
  props: {
    extra_info: {
      type: Object,
      default: () => {}
    },
    keyword: {
      type: String,
      default: () => ''
    },
    onShowGoodList: {
      type: Array,
      default: () => []
    },
    otherKeys: {
      type: Array,
      default: () => []
    },
    showHighCommissionList: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {}
  },
  methods: {
    onSearchKeyword(item) {
      reportWxEvent('searchresult_click_guideword')
      trackEvent('SearchResult', 'Click', 'GuideWord', JSON.stringify({ result: '1', Keyword: item.word }))
      // 触发搜索事件，将关键词传递给父组件
      this.$emit('onSearchKeyword', item.word)
    },
    onFuncButton(result) {
      reportWxEvent('searchresult_click_contactbusiness')
      trackEvent(
        'SearchResult',
        'Click',
        'ContactBusiness',
        JSON.stringify({ result: result, Keyword: this.keyword })
      )
      this.$emit('onOpenCode')
    },
    onFuncDing(result) {
      if (this.extra_info.monitor_status === 1) {
        this.subscribeCancel()
        reportWxEvent('searchresult_click_subscribed')
        trackEvent(
          'SearchResult',
          'Click',
          'Subscribed',
          JSON.stringify({ result: result, Keyword: this.keyword })
        )
      } else {
        this.hasSubscribe()
        reportWxEvent('searchresult_click_subscribenow')
        trackEvent(
          'SearchResult',
          'Click',
          'SubscribeNow',
          JSON.stringify({ result: result, Keyword: this.keyword })
        )
      }
    },
    async subscribeCancel() {
      const {
        data: { data, errCode, errMsg }
      } = await searchProductMonitorCancel({
        product_id: this.extra_info?.porudct_id_search_val
      })
      if (errCode != 0) {
        return
      }
      this.$emit('changeExtra_info', 0)
      uni.showToast({
        title: '取消订阅通知成功',
        icon: 'none'
      })
    },
    async hasSubscribe() {
      try {
        let {
          data: { data, errCode, errMsg }
        } = await getHasSubscribe(undefined, false)
        if (errCode != 0) {
          return
        }
        if (data.step === 2) {
          await this.subscribeWxApl()
        } else {
          this.$refs.AttentionPopupRef.onOpen()
        }
      } catch (e) {
        console.log(e)
      }
    },
    async subscribeWxApl() {
      const {
        data: { data, errCode, errMsg }
      } = await searchProductMonitor({
        product_id: this.extra_info?.porudct_id_search_val,
        orgin_search_str: this.extra_info?.orgin_search_str
      })
      if (errCode != 0) {
        return
      }
      this.$emit('changeExtra_info', 1)
      uni.showToast({
        title: '订阅通知成功',
        icon: 'none'
      })
    },
    toAttentionPage() {
      uni.navigateTo({
        url: `/pagesA/singleBlasting/follow-wechat`
      })
    },
    onGoExcel() {
      reportWxEvent('searchresult_click_viewnow')
      trackEvent('SearchResult', 'Click', 'ViewNow', JSON.stringify({ result: 1, Keyword: this.keyword }))
      cmmRoutes.nav2_goods_commontMore({
        url: `${getAppInlineH5Url()}/activity/configuration?imgUrl=https://cdn-static.chanmama.com/sub-module/static-file/6/1/61a897f43f`
      })
    }
  }
}
</script>

<style scoped lang="scss">
.my-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 20rpx;
  padding: 0rpx 24rpx;
}
</style>
