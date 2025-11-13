<template>
  <div style="min-height: 100vh; padding-bottom: 144rpx; background: #f5f5f5" class="pt24">
    <view class="address cfff pt32 pb32 pl32 pr32" @click="onAddress">
      <view class="flex justify-content-space-between">
        <text v-if="!addressInfo.name" class="fs36 font-weight-500">添加地址</text>
        <view v-else>
          <text class="fs36 font-weight-500"
            >{{ addressInfo.name }}
            <text class="ml24">{{ addressInfo.phone }}</text>
          </text>
        </view>
        <u-icon name="arrow-right" color="#fff" size="32"></u-icon>
      </view>
      <view class="fs26 mt16">{{ formatAddress(addressInfo) }}</view>
    </view>
    <view class="box">
      <view class="flex align-items-center pl24 pt24 pb16 pr24">
        <image
          :src="dataInfo.cover"
          style="height: 160rpx; max-width: 160rpx; min-width: 160rpx; border-radius: 16rpx"
        ></image>
        <view class="ml24">
          <text class="fs28 c333 font-weight-500 ellipsis-1">{{ dataInfo.title }}</text>
          <view class="flex justify-content-space-between mt4 fs22">
            <text class="flex-6 ellipsis-2 c999">{{
              hasPath(['skuSpecs'], obj) ? formatSku(obj.skuSpecs) : ''
            }}</text>
            <text class="flex-1 text-align-right c999">x{{ hasPath(['num'], obj) ? obj.num : '--' }}</text>
          </view>
          <view class="flex justify-content-space-between mt25">
            <div class="flex align-items-baseline">
              <text class="fs24 cf03924 num-font"
                >¥
                <text class="fs40">{{ pay_amount }}</text>
              </text>
              <div class="ml4">
                <text class="c999 fs24 text-decoration-line-through">原价¥{{ order_amount }}</text>
              </div>
            </div>
            <text class="cf03924 fs24"
              >高佣
              <text class="fs40 num-font ml8">{{ ratio }} </text>
              %
            </text>
          </view>
        </view>
      </view>
      <view class="flex justify-content-space-between mt28 mb27 ml24 mr24 fs24 align-items-center">
        <view class="c333">备注</view>
        <input v-model="remark" class="c333 text-align-right" placeholder="请输入备注" />
      </view>
    </view>

    <!--    <view class="bottom-button flex align-items-center pl24 pr24 pt18 pb18 safe-area-inset-bottom">-->
    <!--      <button @click="onSave" :loading="loadingButton" class="bottom-button-2 mb18">提交申请</button>-->
    <!--    </view>-->
    <!-- 未授权 -->
    <template v-if="talentList.length === 0">
      <view class="box pt28 pl24 pr24">
        <view class="authorizeBox flex pb24">
          <image :src="require('@cdn?20a81124005a')" style="width: 80rpx; height: 80rpx" />
          <view class="ml16 mr37">
            <view class="mt1 mb8 font-weight-500 c333 fs28">未授权</view>
            <view class="c666 fs22">授权抖音账号，帮您快速领取样品和添加橱窗</view>
          </view>
          <view class="authorizeBtn mt15 flex justify-content-center align-items-center fs24 cfff" @click="addUser"
            >授权</view
          >
        </view>
      </view>
    </template>
    <!-- 已有抖音号 -->
    <template v-else>
      <view class="box pt28 pl24 pr24">
        <view class="authorizeBox flex pb24">
          <image
            :src="hasPath(['user_open_info', 'avatar'], douyinInfo) ? douyinInfo.user_open_info.avatar : '--'"
            class="br50p"
            style="width: 80rpx; height: 80rpx"
          />
          <view class="pl16" style="width: 499rpx">
            <view class="mt1 mb8 font-weight-500 c333 fs28">{{
              hasPath(['user_open_info', 'nickname'], douyinInfo) ? douyinInfo.user_open_info.nickname : '--'
            }}</view>
            <view class="c666 fs22"
              >抖音号: {{ hasPath(['author_short_id'], douyinInfo) ? douyinInfo.author_short_id : '--' }}</view
            >
          </view>
          <view class="flex justify-content-center align-items-center relative" @click="onSelectDou">
            <view class="c333 fs24 mr8">更换</view>
            <u-icon name="arrow-right" color="#d1d1d1" size="20" class="relative" style="top: -2rpx"></u-icon>
          </view>
        </view>
      </view>
    </template>
    <view
      class="fixed b0 w100p bg-f safe-area-padding flex justify-content-space-between align-items-center"
      style="height: 120rpx"
    >
      <view class="flex ml24">
        <view class="c999 fs28 mr16">购样成本</view>
        <text class="fs24 cf03924 num-font"
          >¥
          <text class="fs40">{{ pay_amount }}</text>
        </text>
      </view>
      <view
        class="btn-bgff7 flex justify-content-center align-items-center cfff br43 mr24"
        style="width: 199rpx; height: 84rpx"
        @click="onPay"
        >支付</view
      >
    </view>
    <dou-select-popup
      ref="douSelectPopup"
      title="选择抖音号"
      :need-check="false"
      @selectDou="selectDou"
    ></dou-select-popup>
    <address-select-popup
      ref="addressSelectPopup"
      :address-list="addressList"
      title="选择收货地址"
      @selectAddress="selectAddress"
    ></address-select-popup>
    <auth-dou-popup ref="authDouPopup" @success="onSuccess"></auth-dou-popup>
    <back-app></back-app>
  </div>
</template>

<script>
import { filter, hasPath, join, length, map, reverse, sort } from 'ramda'
import AddressSelectPopup from '@/pagesA/components/take-sample/address-select-popup.vue'
import { getTalentList, getUserAddress, payPolling, submitPaidApply } from '@/services/module/takeSample'
import DouSelectPopup from '@/pagesA/components/take-sample/dou-select-popup.vue'
import { amend } from '@/utils/tools'
import { cmmRoutes } from '@/routes'
import timeout from '@/utils/timeout'
import AuthDouPopup from '@/components/common/auth-dou-popup'

export default {
  name: 'BuySample',
  components: { AuthDouPopup, AddressSelectPopup, DouSelectPopup },
  data() {
    return {
      dataInfo: {},
      obj: {},
      remark: '',
      douyinInfo: {},
      addressInfo: {},
      addressList: [],
      loadingButton: false,
      isBackPage: -1,
      shopInfo: {},
      talentList: [],
      paying: false
    }
  },
  computed: {
    ratio() {
      return +this.dataInfo.activity_cos_ratio || +this.dataInfo.cos_ratio
    },
    order_amount: function () {
      return hasPath(['currentPrice'], this.obj) && hasPath(['num'], this.obj)
        ? amend(this.obj.currentPrice, this.obj.num, '*')
        : 0
    },
    pay_amount: function () {
      const order_amount = this.order_amount
      const ratio = this.ratio / 100
      return Math.round(amend(order_amount, 1 - ratio, '*') * 100) / 100
    }
  },
  // watch: {
  //   talentList() {
  //     this.autoSelectDou()
  //   }
  // },
  onLoad() {
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('acceptDataFromOpenerPage', (data) => {
      this.obj = data ?? {}
      this.dataInfo = data.dataInfo ?? {}
      this.shopInfo = data?.shopInfo ?? {}
      console.log('obj', this.obj)
      this.getAddress()
      this.getTalentList()
    })
  },
  onShow() {
    this.$refs.addressSelectPopup.value = ''
    this.getAddress()
    this.getTalentList()
  },
  methods: {
    // 由新增地址返回的回调传值，判断是否是上个页面回来的
    otherFun(obj) {
      if (obj) {
        this.isBackPage = obj.default
      }
    },
    async onSuccess() {
      try {
        await this.getTalentList()
        if (this.talentList?.length === 0) {
          uni.showModal({
            title: '提示',
            content: '系统正在升级',
            showCancel: false
          })
        } else {
          this.autoSelectDou()
        }
      } catch (e) {
        console.log(e)
      }
    },
    addUser() {
      this.$refs.authDouPopup.onOpen()
    },
    async onPay() {
      if (!this.validate()) return
      if (this.paying) return
      uni.login({
        provider: 'weixin',
        success: async (loginRes) => {
          const obj = {
            address: this.formatAddress(this.addressInfo),
            num: hasPath(['num'], this.obj) ? this.obj.num : 0,
            open_id: this.douyinInfo.user_open_info.open_id,
            product_id: this.dataInfo.product_id,
            receive_address: this.addressInfo.address_detail,
            receive_name: this.addressInfo.name,
            receive_phone: this.addressInfo.phone,
            receive_region: this.addressInfo.address_info,
            shop_id: this.shopInfo.shop.shop_id,
            spec: JSON.stringify(this.obj.skuSpecs),
            remark: this.remark,
            code: loginRes.code,
            receive_region_code: this.addressInfo.address_code
          }
          console.log('obj', obj)
          await this.submitData(obj)
        }
      })
    },

    async submitData(obj) {
      this.loadingButton = true
      this.paying = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await submitPaidApply(obj)
        console.log('submitPaidApply data', data)
        if (errCode != 0) {
          uni.showToast({
            icon: 'none',
            title: errMsg
          })
          return
        }
        const payData = {
          nonceStr: data.nonce_str,
          package: data.package,
          paySign: data.pay_sign,
          signType: data.sign_type,
          timeStamp: data.timestamp
        }
        const order_id = data.order_id
        uni.requestPayment({
          provider: 'wxpay',
          ...payData,
          success: (res) => {
            console.log(res)
            uni.showToast({
              title: '支付成功，请稍候...',
              icon: 'none',
              duration: 5000,
              success: () => {
                this.workTime(order_id, () => cmmRoutes.red2_mine_getSamples(0, 1))
              }
            })
          },
          fail: (err) => {
            console.log(err)
            uni.showToast({
              title: '支付失败',
              icon: 'none'
            })
          }
        })
      } catch (e) {
        console.log(e)
      } finally {
        this.paying = false
        this.loadingButton = false
      }
    },
    async workTime(order_id, callback) {
      if (this._isDestroyed) return
      await timeout(1000)
      const {
        data: { data, errCode, errMsg }
      } = await payPolling({ order_id })
      if (errCode != 0) {
        uni.showToast({
          icon: 'none',
          title: errMsg
        })
      }
      if (data) {
        callback && callback()
      } else {
        await this.workTime(order_id, callback)
      }
    },
    onAddress() {
      this.$refs.addressSelectPopup.onOpen(this.addressInfo)
    },
    selectAddress(obj) {
      this.addressInfo = obj
    },
    selectDou(obj) {
      this.douyinInfo = obj || {}
    },
    formatSku(skuSpecs) {
      return skuSpecs |> map((item) => item.spec_items[0]?.name ?? '') |> join(' ')
    },
    async getAddress() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getUserAddress()
        if (errCode != 0) {
          return
        }
        this.addressList = data ?? []
        if (this.isBackPage === -1) {
          if (this.addressList.length > 0) {
            this.addressInfo =
              (this.addressList |> filter((item) => item.default_flag === 1))[0] ?? this.addressList[0]
          } else {
            this.addressInfo = {}
          }
          this.$refs.addressSelectPopup.value = this.addressList[0]?.id ?? ''
        }
        //判断是否是新增返回的情况
        if (this.isBackPage == 0) {
          const hasDefault = !!(this.addressList |> filter((item) => item.default_flag === 1) |> length)
          this.$refs.addressSelectPopup.value = do {
            if (hasDefault) {
              this.addressList[1]?.id
            } else {
              this.addressList[0]?.id
            }
          }
        } else if (this.isBackPage == 1) {
          this.$refs.addressSelectPopup.value = this.addressList[0]?.id
        }
        // 执行结束要初始化下
        this.isBackPage = -1
      } catch (e) {
        console.log(e)
      }
    },
    // 效验规则
    validate() {
      if (!this.addressInfo.phone) {
        uni.showToast({
          title: '请选择地址信息后继续',
          icon: 'none'
        })
        return false
      }
      if (!this.douyinInfo?.user_open_info?.open_id) {
        uni.showToast({
          title: '请选择抖音号后继续',
          icon: 'none'
        })
        return false
      }
      if (this.addressInfo.address_code.split('/').length !== 4) {
        uni.showToast({
          title: '请完善地址信息后继续',
          icon: 'none'
        })
        return false
      }
      return true
    },
    formatAddress({ address_info, address_detail }) {
      if (!address_info) return ''
      return address_info.replace(new RegExp('/', 'g'), '') + address_detail
    },
    async getTalentList() {
      this.loading = true
      try {
        const product_id = this.dataInfo.product_id
        const {
          data: { data, errCode, errMsg }
        } = await getTalentList({ product_id })
        if (errCode != 0) {
          return
        }
        this.talentList =
          data
          |> map((item) => {
            item.show = false
            return item
          })
          |> filter((n) => n.author_id !== '')
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    // 自动选择一个抖音号
    autoSelectDou() {
      const sortDouyin = this.talentList |> sort((item) => item.sale) |> reverse
      const DouAccount = sortDouyin[0]
      this.selectDou(DouAccount)
      if (!DouAccount) return
      this.$refs.douSelectPopup.onClickRadio(DouAccount)
      console.log('douyinINfo', this.douyinInfo)
    },
    onSelectDou() {
      this.$refs.douSelectPopup.onOpen(this.dataInfo, this.talentList)
    },
    hasPath
  }
}
</script>

<style lang="scss" scoped>
.address {
  position: relative;
  z-index: 10;
  height: 180rpx;
  margin: 0 24rpx 24rpx;
  background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
  border-radius: 16rpx;
  box-shadow: 0 10rpx 100rpx -10rpx rgb(255 119 82 / 50%);

  &::after {
    position: absolute;
    right: 0;
    bottom: 0;
    display: block;
    width: 230rpx;
    height: 180rpx;
    background: url('~@cdn?b1b46092b9a6') no-repeat;
    background-size: 100% auto;
    content: '';
  }
}

.box {
  position: relative;
  z-index: 12;
  margin: 24rpx 24rpx 0;
  overflow: hidden;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

.bottom-button {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .bottom-button-2 {
    display: flex;
    height: 85rpx;
    font-size: 28rpx;
    color: #fff;
    background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
    border: none;
    border-radius: 50rpx;
    flex: 1;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }
}

.authorizeBox {
  border-radius: 0 13rpx 0 0;

  .authorizeBtn {
    width: 81rpx;
    height: 48rpx;
    background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
    border-radius: 30px;
  }
}

.buyBtn {
  top: 50rpx;
  right: 0;
  width: 129rpx;
  height: 48rpx;
  background: linear-gradient(135deg, #ff9263 0%, #ff7752 100%);
  border-radius: 30px;
}
</style>
