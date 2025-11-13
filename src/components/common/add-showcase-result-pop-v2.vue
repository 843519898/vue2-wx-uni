<template>
  <div>
    <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="16rpx" @close="onClose">
      <div class="pl-32 pr-32 pt-32 relative">
        <div class="relative pb-60">
          <!-- 头部 -->
          <img src="@cdn?0ab140cda14f" class="w-32 h-32 absolute top-0 right-0" alt="" @click="onClose" />
          <!-- 多商品失败 -->
          <div v-if="failProductList.length > 1">
            <div class="text-center font-600 text-34 text-[#333]">添加橱窗失败</div>
            <div class="mt-32 flex relative w-full overflow-y-auto">
              <div
                v-for="item in failProductList"
                :key="item.product_id"
                class="product-item"
                :class="{ check: item.product_id_enc == currentProductId }"
                @click="productChoose(item)"
              >
                <div class="pt-20 br-24 pb-24 pl-24 pr-24">
                  <div class="flex justify-content-center">
                    <img :src="item.product_cover" class="rounded-16 w-112 h-112 block" alt="" />
                  </div>
                  <div class="mt-10 ellipsis-2 text-align-center activity-table text-24">
                    {{ item.product_name }}
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-40 mb-40 w-full h-2 bg-[#f1f1f1]"></div>
          </div>
          <!-- 部分成功部分黑白 -->
          <div v-if="currentSuccessList.length > 0" class="flex align-items-center">
            <div class="text-28 text-[#333]">商品已添加橱窗至</div>
            <div class="ml-20 flex">
              <template v-for="(item, index) in currentSuccessList">
                <div :key="index" class="success-icon" :style="[iconNumClass(index)]">
                  <img :src="item.info.avatar_medium" class="w-48 h-48 rounded-full block" alt="" />
                </div>
              </template>
            </div>
          </div>
          <!-- 单商品全部失败 -->
          <div v-if="currentSuccessList.length == 0 && failProductList.length == 1">
            <div class="flex justify-content-center">
              <img src="@cdn?6076f56cf21b" class="w-200 h-200 block" alt="" />
            </div>
            <div class="mt-32 c-#333 text-44 font-600 text-center">添加橱窗失败</div>
            <div class="text-24 c-#999 mt-4 text-center">建议调整后重试</div>
          </div>
          <div v-if="failProductList.length <= 1" class="mt-40 w-full h-2 bg-[#f1f1f1]"></div>
          <!-- 达人错误区域 -->
          <div
            v-if="
              failProductList.length == 1 && currentSuccessList.length != 0 && currentFailAuthorList.length > 0
            "
            class="mt-40 text-[#999] fs-24"
          >
            以下抖音号添加橱窗失败，建议调整后重试
          </div>

          <div style="max-height: 50vh" class="overflow-y-auto">
            <div v-for="(item, index) in currentFailAuthorList" :key="index" class="mt-32 relative">
              <!--     !单个失败且是过期授权并且成功的列表为0        -->
              <div
                v-if="
                  item.error_code === 5111115 &&
                  !(currentFailAuthorList.length == 1 && currentSuccessList.length == 0)
                "
                class="py-32 pl-32 pr-20 flex items-center justify-between rounded-16 bg-#F2F3F5"
              >
                <div class="flex items-center">
                  <img class="w-76 h-76 rounded-1/2" :src="item.avatar" alt="" />
                  <div class="flex ml-20 flex-col">
                    <div class="c-#333 text-32 font-500">{{ item.author_name }}</div>
                    <div class="c-#999 text-24 mt-6">粉丝数：{{ item.total_fans_cnt }}</div>
                  </div>
                </div>
                <div class="text-24 flex items-center" @click="addUser">
                  授权过期，<span class="c-#FF5628">点击授权</span>
                  <div class="ml-4"><img class="w-20 h-20" src="@cdn?80df54f2e0ae" alt="" /></div>
                </div>
              </div>
              <template v-else>
                <div class="flex align-items-center">
                  <img :src="item.avatar" class="w-52 h-52 rounded-full block" alt="" />
                  <div class="ml-16 text-[#333] text-28 font-500">{{ item.author_name }}</div>
                </div>
                <div class="mt-20">
                  <div class="p-24 rounded-16 bg-[#F2F3F5] text-[#333] text-24">
                    <div v-html="item.error_msg"></div>
                    <div
                      v-if="inlineBtnShow(item.error_code)"
                      class="flex w-full justify-end items-center mt-30"
                      @click="goSkip(item.error_code)"
                    >
                      <div
                        class="bg-#fff6f0 rounded-8 flex px-16 py-12"
                        style="line-height: 24rpx; border: 1rpx solid #ff5628"
                      >
                        <div class="c-#FF5628 text-24">{{ getBtnText(item.error_code) }}</div>
                        <div class="ml-4"><img class="w-20 h-20" src="@cdn?80df54f2e0ae" alt="" /></div>
                      </div>
                    </div>
                    <!--                  <div v-if="item.error_code == 2190008" class="in-block" style="color: #ff5628" @click="addUser">-->
                    <!--                    去授权 <img src="@cdn?2339aea6bb47" class="w-12 h-20 in-block ml-8" alt="" />-->
                    <!--                  </div>-->
                  </div>
                </div>
              </template>
            </div>
            <div
              v-if="currentFailAuthorList.length == 0 && failProductList.length > 1"
              class="pt-80 pb-80 text-align-center text-[#999]"
            >
              该商品添加橱窗正常
            </div>
          </div>
          <!-- <div class="h-1 bg-#E3E4E5 mt-25 w-150% -ml-32"></div> -->
          <div
            v-if="bottomBtnShow"
            class="bg-#FF5628 flex-center text-32 c-#fff font-500 rounded-80 h-80 w-full mt-25"
            @click="goSkip(bottomErrorCode)"
          >
            {{ getBtnText(bottomErrorCode) }}
          </div>
          <div
            v-if="serviceBtnShow"
            style="border: 2rpx solid #ff5628"
            class="flex-center text-32 cFF5628 rounded-80 h-80 w-full mt-25"
            @click="openCustomerService"
          >
            联系客服求助
          </div>
        </div>
      </div>
      <auth-dou-popup ref="authDouPopup" :parent-page="ADDSHOWCASEDOU" @success="onSuccess" />
    </u-popup>
    <add-showcase-customer-code ref="customerDialogRef" />
    <showcase-result-popup ref="showcaseResultPopup" />
    <u-overlay :show="successShow" @click="successShow = false">
      <div class="flex justify-content-center align-items-center h-full w-full">
        <div
          class="rounded-48 bg-[#333] overflow-hidden w-320 h-320 flex justify-content-center align-items-center flex-col"
        >
          <!--          <div class="w-144 h-186 bg-#E6E6E6"></div>-->
          <!--          <img class="w-144 h-124" src="@cdn?fe6b965f5687" alt="" />-->
          <img src="@cdn?d21a6d71a960" class="w-144 h-186 block" alt="" />
          <div class="text-24 mt-10 c-#fff">已自动同步至选品车</div>
        </div>
      </div>
    </u-overlay>
  </div>
</template>

<script>
import dayjs from 'dayjs'
import { gls, rls } from '@/utils/storage'
import AuthDouPopup from './auth-dou-popup'
import { ADDSHOWCASEDOU } from '@/utils/const/parent-page'
import showcaseResultPopup from './showcase-result-popup'
import { errCodeMap, noServiceArr } from './const'
import addShowcaseCustomerCode from '@/components/common/add-showcase-customer-code.vue'

export default {
  name: 'AddShowcaseResultPopV2',
  components: { addShowcaseCustomerCode, AuthDouPopup, showcaseResultPopup },
  data() {
    return {
      show: false,
      oneProductSuccessAuthorList: [],
      currentFailAuthorList: [],
      currentSuccessList: [],
      failProductList: [],
      currentProductId: '',
      myAuthorList: [],
      addUserIdList: [],
      successShow: false,
      errCodeMap: errCodeMap,
      noServiceCodeList: noServiceArr,
      ADDSHOWCASEDOU,
      score_msg: ''
    }
  },
  computed: {
    bottomErrorCode() {
      if (this.currentFailAuthorList.length > 0) return this.currentFailAuthorList[0].error_code
      else return ''
    },
    bottomBtnShow() {
      const hasSuccess = this.currentSuccessList.length > 0
      const isOnlyOneFail = this.currentFailAuthorList.length == 1
      const code = this.currentFailAuthorList.length > 0 ? this.currentFailAuthorList[0].error_code : ''
      return !hasSuccess && isOnlyOneFail && this.noServiceCodeList.includes(code)
    },
    serviceBtnShow() {
      const serviceItem = this.currentFailAuthorList.find((item) => {
        return !this.noServiceCodeList.includes(item.error_code)
      })
      let serviceFlag = false
      if (serviceItem) serviceFlag = true
      return serviceFlag || this.currentFailAuthorList.length > 1
    }
  },
  methods: {
    iconNumClass(num) {
      return {
        zIndex: `${100 - num};`
      }
    },
    onClose() {
      this.oneProductSuccessAuthorList.length = 0
      this.currentFailAuthorList.length = 0
      this.currentProductId = ''
      this.currentSuccessList.length = 0
      this.addUserIdList.length = 0
      this.show = false
      uni.showTabBar()
    },
    open(data, myAuthorList = [], addAuthors = []) {
      this.score_msg = data.score_msg
      if (data.add_fail_v2 === null) {
        // 积分体系 有积分toast先积分toast
        if (data.score_tip.type === 0) {
          this.successShow = true
          setTimeout(() => {
            this.successShow = false
            this.$emit('success')
          }, 3000)
        } else {
          this.$emit('success')
        }
        return false
      }
      uni.hideTabBar()
      this.myAuthorList = myAuthorList
      this.addUserIdList = addAuthors
      this.failProductList = data?.add_fail_v2 ?? []
      let failItem = {}
      if (this.failProductList.length > 0) failItem = this.failProductList[0]
      this.productChoose(failItem)
      this.show = true
    },
    addShowcaseOK(l, ids) {
      const date = dayjs().format('YYYY-MM-DD')
      if (this.currentFailAuthorList.length > 0) {
        return
      }
      if (l?.can_improve_product_count > 0 && gls('smartShowcase') != date) {
        this.$refs?.showcaseResultPopup?.onOpen(l, ids)
        rls('smartShowcase')
      }
    },
    updataLength() {
      const s = gls('smartGoods')
      if (s) {
        this.$refs.showcaseResultPopup.length = s
      } else if (s == 0) {
        this.$refs.showcaseResultPopup.length = 0
      }
    },
    productChoose(item) {
      this.currentProductId = item?.product_id_enc ?? ''
      this.currentFailAuthorList = item?.fail_author_list ?? []
      this.currentFailAuthorList.forEach((item) => {
        /* eslint-disable */
        item.error_msg = item.error_msg
          .replace(/(必修学习任务)/g, '<span style="font-weight: 500;">\$1</span>')
          .replace(/(1000个)/g, '<span style="font-weight: 500;">\$1</span>')
      })
      // this.currentFailAuthorList[0].error_code = 51111110
      const failIdList = this.currentFailAuthorList.map((item) => item.access_id)
      this.currentSuccessList = this.myAuthorList.filter(
        (item) => !failIdList.includes(item.access_id) && this.addUserIdList.includes(item.access_id)
      )
    },
    onSuccess() {
      uni.showToast({
        title: '授权成功！现在您可以重新添加商品到橱窗了',
        icon: 'none'
      })
    },
    addUser() {
      this.$refs.authDouPopup.onOpen()
    },
    inlineBtnShow(code) {
      const isOnlyOneFail = this.currentFailAuthorList.length == 1 && this.currentSuccessList.length == 0
      return !(isOnlyOneFail && this.noServiceCodeList.includes(code)) && this.errCodeMap.has(code)
    },
    openCustomerService() {
      const qrcode = require('@cdn?8e728d7a9645')
      this.$refs.customerDialogRef.onOpen(qrcode)
    },
    goSkip(code) {
      const errItem = this.errCodeMap.get(code)
      if (errItem?.skip) {
        let params = ''
        params = errItem?.productIdFlag ? `?product_id=${this.currentProductId}` : ''
        uni.navigateTo({
          url: errItem.skip + params
        })
      } else if (errItem?.open) {
        if (errItem.open == 'addUser') {
          this.addUser()
        }
      }
    },
    getBtnText(code) {
      const errItem = this.errCodeMap.get(code)
      return errItem?.btn_text ?? ''
    }
  }
}
</script>

<style lang="scss" scoped>
.success-icon {
  overflow: hidden;
  border: 4rpx solid #fff;
  border-radius: 50%;

  &:not(:first-child) {
    margin-left: -16rpx;
  }
}

.product-item {
  width: 196rpx;
  background: #f2f3f5;
  border: 2rpx solid #fff;
  border-radius: 24rpx;
  flex-shrink: 0;

  &:not(:first-child) {
    margin-left: 20rpx;
  }

  &.check {
    background: #fff;
    border: 2rpx solid #ff5628;
  }
}
</style>
