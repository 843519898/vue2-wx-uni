<template>
  <div
    :class="['mt24', 'pr24', 'bg-f']"
    :style="{
      boxShadow:
        isShowRadius &&
        !(
          orderDownSelectAmountRefSelectFlag ||
          orderDownSelectAuthorRefSelectFlag ||
          orderDownSelectStatusRefSelectFlag
        )
          ? '0px 3px 11px rgba(147, 147, 147, 0.15)'
          : ''
    }"
  >
    <div class="flex-between">
      <div style="width: 350rpx" class="flex-shrink nowrap">
        <u-tabs
          :list="orderList"
          :current="orderCurrent"
          :scrollable="false"
          :active-style="{ fontSize: '32rpx', color: '#333333', fontWeight: 600 }"
          :inactive-style="{ color: '#333333', fontSize: '28rpx' }"
          line-color="#ff7752"
          :line-width="16"
          :line-height="4"
          @click="clickOrderType"
        ></u-tabs>
      </div>
      <div class="flex">
        <div class="flex-center pr12" @click="onClickAuth">
          <img src="@cdn?220ee02137ad" style="width: 32rpx; height: 32rpx" />
          <span class="c333 fs24 ml10">账号</span>
        </div>
        <!--        <div class="ml32 flex-center" @click="onClickOrder">-->
        <!--          <img src="@cdn?8424d12f0ff1" style="width: 32rpx; height: 32rpx" />-->
        <!--          <span class="c333 fs24 ml10">订单</span>-->
        <!--        </div>-->
      </div>
    </div>
    <div class="flex-between pt24 pb32 nowrap relative">
      <div class="pl-24">
        <div v-if="orderCurrent === 0" class="flex" style="height: 60rpx">
          <template v-if="!isSearchStatus">
            <div class="button-query flex-center" @click="onOpenAuthorPopup">
              <span class="mr4">{{ isAuthorColumn }}</span>
              <img
                src="@cdn?6fd51484899f"
                style="width: 28rpx; height: 28rpx; transition: all 200ms"
                :class="[orderDownSelectAuthorRefSelectFlag ? 'animation-icon' : '']"
              />
            </div>
            <div class="button-query flex-center ml16" @click="onOpenStatusPopup">
              <span class="mr4">{{ isStatusColumn }}</span>
              <img
                src="@cdn?6fd51484899f"
                style="width: 28rpx; height: 28rpx; transition: all 200ms"
                :class="[orderDownSelectStatusRefSelectFlag ? 'animation-icon' : '']"
              />
            </div>
          </template>
        </div>
        <div v-else class="flex" style="height: 60rpx">
          <template v-if="!isSearchStatus">
            <!--          <div-->
            <!--            v-if="current === 0"-->
            <!--            :class="['button-query', 'mr16']"-->
            <!--            :style="{ color: isOnlyJx ? '#FFFFFF' : '', background: isOnlyJx ? '#FF5628' : '' }"-->
            <!--            @click="onOnlyJx"-->
            <!--          >-->
            <!--            只看蝉选-->
            <!--          </div>-->
            <div style="background: #f5f5f5" class="br40 h-60 order-subsection-ui flex-center pl6 pr6 mr46">
              <u-subsection
                :list="dateList"
                :current="current"
                mode="subsection"
                bg-color="#F5F5F5"
                active-color="#FFFFFF"
                @change="clickType"
              ></u-subsection>
            </div>
            <div class="button-query flex-center" @click="onOpenPopup">
              <span class="mr4">{{ isSortColumn }}</span>
              <img
                src="@cdn?6fd51484899f"
                style="width: 28rpx; height: 28rpx; transition: all 200ms"
                :class="[orderDownSelectAmountRefSelectFlag ? 'animation-icon' : '']"
              />
            </div>
          </template>
        </div>
        <div class="flex align-items-center flex-shrink" style="position: absolute; top: 24rpx; right: 0">
          <div
            :class="[
              isSearchStatus ? 'query-search' : 'query-icon',
              'flex',
              'animation-search',
              'align-items-center',
              'flex-shrink'
            ]"
            @click="onClickIcon"
          >
            <div class="pl16">
              <img src="@cdn?08f33dad318d" style="width: 28rpx; height: 28rpx" />
            </div>
            <div class="ml16 flex-1 relative">
              <u--input
                v-if="isSearchStatus"
                ref="uInputRef"
                v-model="keyWord"
                :placeholder="placeholderText"
                border="none"
                placeholder-style="fontSize: '24rpx'"
                font-size="24rpx"
                :focus="isInputFocus"
                :maxlength="200"
                @confirm="confirm"
                @change="confirm"
                @blur="onBlur"
              ></u--input>
              <div
                v-if="isSearchStatus && keyWord"
                class="absolute bg-EB clear-icon flex-center"
                @click.stop="clearInputSearch"
              >
                <u-icon name="close" color="#999999" size="12"></u-icon>
              </div>
            </div>
          </div>
          <div v-if="isSearchStatus" class="fs24 c333 ml28" @click="isSearchStatus = false">取消</div>
        </div>
      </div>
      <order-down-select
        ref="orderDownSelectAmountRef"
        :select-list="amountList"
        class="absolute top-106 w-100vw"
        @onSelect="confirmChangeTime"
        @change="amountRefChange"
      />
      <order-down-select
        ref="orderDownSelectAuthorRef"
        :select-list="douList"
        class="absolute top-106 w-100vw"
        @onSelect="confirmChangeAuthor"
        @change="authorRefChange"
      />
      <order-down-select
        ref="orderDownSelectStatusRef"
        :select-list="statusList"
        class="absolute top-106 w-100vw"
        @onSelect="confirmChangeStatus"
        @change="statusRefChange"
      />
    </div>
    <auth-dou-popup ref="authDouPopup" @success="onSuccess"></auth-dou-popup>
  </div>
</template>

<script>
import AuthDouPopup from '@/components/common/auth-dou-popup'
import { debounce } from '@/utils/tools'
import { trackEvent } from '@/common/event'
import OrderDownSelect from '@/pagesB/components/order/order-down-select.vue'

export default {
  name: 'OrderQuery',
  components: { OrderDownSelect, AuthDouPopup },
  props: {
    scrollTop: {
      type: Number,
      default: () => 0
    },
    sortColumn: {
      type: String,
      default: () => ''
    },
    currentType: {
      type: Number,
      default: () => 0
    },
    currentDate: {
      type: Number,
      default: () => 0
    },
    currentOrder: {
      type: Number,
      default: () => 0
    },
    amountList: {},
    douList: {},
    statusList: {},
    douId: {},
    statusId: {}
  },
  data() {
    return {
      current: 0,
      isSearchStatus: false,
      keyWord: '',
      isOnlyJx: false,
      isInputFocus: true,
      orderList: [
        {
          name: '订单明细'
        },
        {
          name: '出单排行'
        }
      ],
      orderCurrent: 0,
      isAuthorColumn: '账号',
      isStatusColumn: '状态',
      orderDownSelectAmountRefSelectFlag: false,
      orderDownSelectAuthorRefSelectFlag: false,
      orderDownSelectStatusRefSelectFlag: false
    }
  },
  computed: {
    placeholderText() {
      if (this.currentOrder === 0) {
        return '请搜索商品或店铺'
      }
      const j = {
        0: '请输入商品名称搜索',
        1: '请输入账号昵称搜索',
        2: '请输入店铺名称搜索'
      }
      return j[this.currentType]
    },
    isShowRadius() {
      return this.scrollTop > 230
    },
    isSortColumn() {
      const j = {
        amount: '销售额',
        orderCount: '订单数',
        commission: '预估佣金'
      }
      return j[this.sortColumn]
    },
    dateList() {
      return [
        {
          name: '账号'
        },
        {
          name: '商品'
        },
        {
          name: '店铺'
        }
      ]
    }
  },
  mounted() {
    this.$nextTick(() => {
      console.log(this.$refs.orderDownSelectAmountRef.selectFlag, '挖槽')
    })
  },
  methods: {
    setAuthorColumn(str) {
      if (str === '全部账号') {
        this.isAuthorColumn = '账号'
        return
      }
      this.isAuthorColumn = str
    },
    setStatusColumn(str) {
      if (str === '全部状态') {
        this.isStatusColumn = '状态'
        return
      }
      this.isStatusColumn = str
    },
    clickType(index) {
      this.current = index
      this.closeAllPopup()
      this.$emit('onClickType', this.current)
    },
    clickOrderType({ index }) {
      this.closeAllPopup()
      this.orderCurrent = index
      this.isSearchStatus = false
      this.$emit('clickOrderType', this.orderCurrent)
    },
    onClickIcon() {
      this.$emit('onScrollSticky')
      this.isSearchStatus = true
      setTimeout(() => {
        this.isInputFocus = true
      }, 500)
    },
    onClickOrder() {
      trackEvent('IncomeOrderList', 'Click', 'LookOrderList')
      uni.navigateTo({
        url: `/pagesA/order/detail?currentDate=${this.currentDate}`
      })
    },
    confirmChangeTime(item) {
      this.$emit('confirmChangeTime', item.id)
    },
    confirmChangeAuthor(item) {
      this.$emit('confirmChangeAuthor', item.id)
    },
    confirmChangeStatus(item) {
      this.$emit('confirmChangeStatus', item.id)
    },
    amountRefChange(v) {
      this.orderDownSelectAmountRefSelectFlag = v
    },
    authorRefChange(v) {
      this.orderDownSelectAuthorRefSelectFlag = v
    },
    statusRefChange(v) {
      this.orderDownSelectStatusRefSelectFlag = v
    },
    initPopupId() {
      this.$refs.orderDownSelectAmountRef.selectOneByValue(this.sortColumn)
      this.$refs.orderDownSelectAuthorRef.selectOneByValue(this.douId)
      this.$refs.orderDownSelectStatusRef.selectOneByValue(this.statusId)
    },
    closeAllPopup() {
      this.$refs.orderDownSelectAuthorRef.close()
      this.$refs.orderDownSelectStatusRef.close()
      this.$refs.orderDownSelectAmountRef.close()
    },
    onOpenPopup() {
      this.$emit('onSelectAmountPopup')
      this.$refs.orderDownSelectAuthorRef.close()
      this.$refs.orderDownSelectStatusRef.close()
      if (this.$refs.orderDownSelectAmountRef.selectFlag) {
        this.$refs.orderDownSelectAmountRef.close()
      } else {
        this.$refs.orderDownSelectAmountRef.open()
      }
    },
    onOpenAuthorPopup() {
      this.$emit('onOpenAuthorPopup', 1)
      this.$refs.orderDownSelectStatusRef.close()
      this.$refs.orderDownSelectAmountRef.close()
      if (this.$refs.orderDownSelectAuthorRef.selectFlag) {
        this.$refs.orderDownSelectAuthorRef.close()
      } else {
        this.$refs.orderDownSelectAuthorRef.open()
      }
    },
    onOpenStatusPopup() {
      this.$emit('onOpenAuthorPopup', 2)
      this.$refs.orderDownSelectAuthorRef.close()
      this.$refs.orderDownSelectAmountRef.close()
      if (this.$refs.orderDownSelectStatusRef.selectFlag) {
        this.$refs.orderDownSelectStatusRef.close()
      } else {
        this.$refs.orderDownSelectStatusRef.open()
      }
    },
    onOnlyJx() {
      this.isOnlyJx = !this.isOnlyJx
      this.$emit('search', {
        only_cx: this.isOnlyJx
      })
    },
    confirm: debounce(function (val) {
      trackEvent('IncomeSearch', 'Click', 'Search')
      this.$emit('search', {
        search_key: val,
        word: val
      })
    }, 500),
    onClickAuth() {
      uni.navigateTo({
        url: `/pagesA/douyin/index`
      })
      // this.$refs.authDouPopup.onOpen()
    },
    onSuccess() {
      this.$emit('onSuccess')
    },
    clearInputSearch() {
      this.keyWord = ''
      this.confirm()
      setTimeout(() => {
        this.isInputFocus = true
      }, 700)
    },
    onBlur() {
      this.isInputFocus = false
    },
    onResetData() {
      this.keyWord = ''
      this.isOnlyJx = false
    }
  }
}
</script>

<style lang="scss" scoped>
.bg-order-query {
  background: linear-gradient(180deg, #fff 0%, #fff 130rpx, #f5f5f5 100%);
}

.button-query {
  padding: 16rpx 24rpx;
  font-size: 24rpx;
  color: #333;
  background: #f5f5f5;
  border-radius: 30rpx;
}

.query-icon {
  display: flex;
  width: 60rpx;
  height: 60rpx;
  //padding: 0 16rpx;
  background: #f9f9f9;
  border-radius: 40rpx;
}

.query-search {
  width: 600rpx;
  height: 60rpx;
  padding: 0 16rpx;
  background: #f9f9f9;
  border-radius: 40rpx;
}

.animation-search {
  transition: width 500ms;
}

.animation-icon {
  transform: rotate(180deg);
}

.clear-icon {
  top: 4rpx;
  right: 0;
  z-index: 10;
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
}
</style>
