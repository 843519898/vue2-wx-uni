<template>
  <div class="bg-page h-[100vh]">
    <div class="flex-center pt-248">
      <div
        class="w-654 h-460 br48 relative pt44 pl50 pb44"
        style="
          background: linear-gradient(180deg, rgb(255 255 255 / 49%) 0%, rgb(255 255 255 / 0%) 100%);
          border: 6rpx solid #fff;
          box-shadow: 0 4px 34px 0 #feefd1;
        "
      >
        <template v-if="douObjInfo.can_improve_product_count > 0">
          <img src="@cdn?8954e221e3f9" class="w-200 h-200 absolute right-44 top-[-65px]" />
          <div class="text-[#A34514] fs56 font-weight-500">发现高佣！</div>
          <div class="text-[#A34514] font-weight-500 fs36">
            <span class="num-font font-weight-700 fs50">{{ douObjInfo.douLength }}</span
            >个账号，<span class="num-font font-weight-700 fs50">{{ douObjInfo.can_improve_product_count }}</span
            >款商品可换高佣
          </div>
          <div class="c333 fs36 mt-36">更换后预估多赚</div>
          <div class="text-[#A34514] font-weight-700 fs48] mt-30">
            ¥ <span class="fs68 num-font ml-12">{{ douObjInfo.total_increase_commission }}</span>
          </div>
        </template>
        <template v-if="douObjInfo.can_improve_product_count === 0">
          <img src="@cdn?a99242598c18" class="w-324 h-324 absolute right-[-40px] top-[-150px]" />
          <div class="text-[#A34514] fs56 font-weight-500">恭喜您！</div>
          <div class="mt-50 fs-36 text-[#A34514] font-weight-300">橱窗商品均为</div>
          <div class="fs-36 font-weight-600 text-[#A34514] mt-80">蝉选最高佣</div>
        </template>
      </div>
    </div>
    <template v-if="douObjInfo.can_improve_product_count > 0">
      <div class="flex-center mt80">
        <u-button
          id="shareBtn"
          open-type="share"
          type="primary"
          shape="circle"
          color="#FFFFFF"
          :custom-style="{
            width: '654rpx',
            height: '86rpx',
            fontWeight: '600',
            background: 'transparent',
            color: '#FF5628',
            border: '2rpx solid #FF5628'
          }"
          >邀请好友测一测</u-button
        >
      </div>
      <div class="flex-center mt32">
        <u-button
          type="primary"
          shape="circle"
          color="#FF5628"
          :custom-style="{
            width: '654rpx',
            height: '86rpx',
            fontWeight: '600'
          }"
          @click="onClickJump"
          >立即换高佣</u-button
        >
      </div>
    </template>
    <template v-else>
      <div class="flex-center mt80">
        <u-button
          type="primary"
          shape="circle"
          color="#FFFFFF"
          :custom-style="{
            width: '654rpx',
            height: '86rpx',
            fontWeight: '600',
            background: 'transparent',
            color: '#FF5628',
            border: '2rpx solid #FF5628'
          }"
          @click="onClickMore"
          >更多高佣商品</u-button
        >
      </div>
      <div class="flex-center mt32">
        <u-button
          id="shareBtn"
          open-type="share"
          type="primary"
          shape="circle"
          color="#FF5628"
          :custom-style="{
            width: '654rpx',
            height: '86rpx',
            fontWeight: '600'
          }"
          >邀请好友测一测</u-button
        >
      </div>
    </template>
    <div class="fixed bottom-56 text-align-center left-0 right-0 c999 fs24">选品上蝉选，选爆品快人一步</div>
  </div>
</template>
<script>
import { getTotalIncCommission } from '../../services/module/store'
import { gls } from '@/utils/storage'
import { reportWxEvent, trackEvent } from '../../common/event'

export default {
  data() {
    return {
      douObjInfo: {
        can_improve_product_count: 0,
        total_increase_commission: 0,
        douLength: 0
      }
    }
  },
  onShareAppMessage() {
    reportWxEvent('commissiondetectiontool_click_invitefriendstotakeatest')
    trackEvent('Commissiondetectiontool', 'Click', 'Invitefriendstotakeatest')
    return {
      title: '快测一测你橱窗的商品是不是最高佣！',
      imageUrl: require('@cdn?e0f934af9332'),
      path: `pagesA/displayWindow/generate?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    }
  },
  onLoad(option) {
    console.log(option)
    this.douObjInfo = {
      can_improve_product_count: option?.can_improve_product_count - 0 ?? 0,
      total_increase_commission: option?.total_increase_commission - 0 ?? 0,
      douLength: option?.douLength - 0 ?? 0
    }
  },
  methods: {
    getDouList() {
      return new Promise(async (resolve) => {
        try {
          this.loading = true
          const {
            data: { data, errCode, errMsg }
          } = await getTotalIncCommission()
          if (errCode !== 0) {
            uni.showToast(errMsg)
            return
          }
          this.douObjInfo = data
          resolve(data ?? {})
        } catch (e) {
          console.log('err', e)
        } finally {
          this.loading = false
        }
      })
    },
    onClickJump() {
      reportWxEvent('commissiondetectiontool_click_immediatelyswitchtohighcommission')
      trackEvent('Commissiondetectiontool', 'Click', 'Immediatelyswitchtohighcommission')
      uni.navigateTo({
        url: '/pagesA/displayWindow/newIndex?isAllSelectGoods=true'
      })
    },
    onClickMore() {
      reportWxEvent('commissiondetectiontool_click_morehighcommissionproducts')
      trackEvent('Commissiondetectiontool', 'Click', 'Morehighcommissionproducts')
      uni.navigateTo({
        url: `/pagesC/selectGoods/index`
      })
    }
  }
}
</script>

<style scoped lang="scss">
.bg-page {
  background: url('~@cdn?abaac828d789') no-repeat;
  background-size: 100% auto;
}
</style>
