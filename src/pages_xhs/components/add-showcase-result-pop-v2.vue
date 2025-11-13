<template>
  <div>
    <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="16rpx" @close="onClose">
      <div class="pl-32 pr-32 pt-32 relative">
        <div class="relative pb-60">
          <!-- 头部 -->
          <img src="@cdn?0ab140cda14f" class="w-32 h-32 absolute top-0 right-0" alt="" @click="onClose" />
          <!-- 多商品失败 -->
          <div v-if="addStockList.length > 0">
            <div class="text-center font-600 text-34 text-[#333]">商品添加失败</div>
            <div class="mt-32 flex relative w-full overflow-y-auto">
              <scroll-view enable-flex scroll-x>
                <div class="flex">
                  <div
                    v-for="item in addStockList"
                    :key="item.product_id"
                    class="product-item"
                    :class="{ check: item.product_id == currentProductId }"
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
              </scroll-view>
            </div>
            <div class="mt-40 mb-40 w-full h-2 bg-[#f1f1f1]"></div>
          </div>
          <!-- 部分成功部分失败 -->
          <div v-if="currentSuccessList.length > 0" class="flex align-items-center">
            <div class="text-28 text-[#333]">商品已加入{{ type === 'shelf' ? '小清单' : '选品' }}至</div>
            <div class="ml-20 flex">
              <template v-for="(item, index) in currentSuccessList">
                <div :key="index" class="success-icon" :style="[iconNumClass(index)]">
                  <img :src="item.account_cover" class="w-48 h-48 rounded-full block" alt="" />
                </div>
              </template>
            </div>
          </div>
          <!-- 单商品全部失败 -->
          <!-- <div v-if="currentSuccessList.length == 0 && addStockList.length == 1">
            <div class="flex justify-content-center">
              <img src="@cdn?6076f56cf21b" class="w-200 h-200 block" alt="" />
            </div>
            <div class="mt-32 c-#333 text-44 font-600 text-center">添加小清单失败</div>
            <div class="text-24 c-#999 mt-4 text-center">建议调整后重试</div>
          </div> -->
          <!-- <div v-if="addStockList.length <= 1" class="mt-40 w-full h-2 bg-[#f1f1f1]"></div> -->
          <!-- 达人错误区域 -->
          <div v-if="currentFailAuthorList.length > 0" class="mt-40 text-[#999] fs-24">
            以下小红书号{{ type === 'shelf' ? '添加小清单' : '加入选品' }}失败，建议调整后重试
          </div>

          <div style="max-height: 50vh" class="overflow-y-auto">
            <div v-for="(item, index) in currentFailAuthorList" :key="index" class="mt-32 relative">
              <div class="flex align-items-center">
                <img :src="item.account_cover" class="w-52 h-52 rounded-full block" alt="" />
                <div class="ml-16 text-[#333] text-28 font-500">{{ item.account_name }}</div>
              </div>
              <div class="mt-20">
                <div class="p-24 rounded-16 bg-[#F7F8FA] text-[#4E5969] text-24">
                  <div v-html="item.err_msg"></div>
                </div>
              </div>
            </div>
            <div
              v-if="currentFailAuthorList.length == 0 && addStockList.length > 1"
              class="pt-80 pb-80 text-align-center text-[#999] text-28"
            >
              该商品{{ type === 'shelf' ? '添加小清单' : '加入选品' }}正常
            </div>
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
    </u-popup>
    <add-showcase-customer-code ref="customerDialogRef" />
  </div>
</template>

<script>
import addShowcaseCustomerCode from '@/components/common/add-showcase-customer-code.vue'

export default {
  name: 'AddShowcaseResultPopV2',
  components: { addShowcaseCustomerCode },
  data() {
    return {
      show: false,
      currentFailAuthorList: [],
      currentSuccessList: [],
      productList: [],
      currentProductId: '',
      addStockList: []
    }
  },
  computed: {
    bottomErrorCode() {
      if (this.currentFailAuthorList.length > 0) return this.currentFailAuthorList[0].error_code
      else return ''
    },
    serviceBtnShow() {
      return this.currentFailAuthorList.length > 0
    }
  },
  methods: {
    iconNumClass(num) {
      return {
        zIndex: `${100 - num};`
      }
    },
    onClose() {
      this.currentFailAuthorList.length = 0
      this.currentProductId = ''
      this.currentSuccessList.length = 0
      this.show = false
    },
    open(data, accountField = 'Account', type = 'shelf') {
      this.addStockList = data
      this.type = type
      this.productList = []
      let failItem = {}
      if (this.addStockList.length > 0) failItem = this.addStockList[0]
      this.accountField = accountField

      this.productChoose(failItem)
      this.show = true
    },
    productChoose(item) {
      if (!item.account) {
        item.account = []
      }
      this.currentProductId = item.product_id || ''
      this.currentFailAuthorList = item[this.accountField].filter((acc) => acc.status === 1)
      this.currentSuccessList = item[this.accountField].filter((item) => item.status === 0)
    },
    openCustomerService() {
      this.$refs.customerDialogRef.onOpen('https://cdn-static.chanmama.com/sub-module/static-file/6/2/de7b363dd1')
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
