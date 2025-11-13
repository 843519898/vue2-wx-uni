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
        <u-icon name="arrow-right" color="#fff" size="32rpx"></u-icon>
      </view>
      <view class="fs26 mt16">{{ formatAddress(addressInfo) }}</view>
    </view>
    <view class="box">
      <view class="flex align-items-center pl24 pt24 pb16 pr24">
        <image
          :src="dataInfo.cover | cdnImgResize(160)"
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
            <text class="fs24 cf03924 num-font"
              >¥
              <text class="fs40">{{
                hasPath(['currentPrice'], obj) ? (isShowSensitivePrice ? obj.currentPrice : '??.?') : '--'
              }}</text>
            </text>
            <text class="cf03924 fs24"
              >高佣
              <text class="fs40 num-font ml8"
                >{{ hasPath(['activity_cos_ratio'], dataInfo) ? dataInfo.activity_cos_ratio : '--' }}
              </text>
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
    <template v-if="talentList.length === 0">
      <view class="box pt28 pl24 pr24 pb32">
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
        <view class="flex c666 fs22 mt24">
          <view class="mr52">免费领样条件</view>
          <view
            >30天橱窗销量≥{{
              hasPath(['kol_sale'], dataInfo)
                ? dataInfo.kol_sale
                : hasPath(['free_sample_kol_sale'], dataInfo)
                ? dataInfo.free_sample_kol_sale
                : '--'
            }}</view
          >
        </view>
      </view>
    </template>
    <!-- 已有抖音号 -->
    <template v-else>
      <view class="box pt28 pl24 pr24 pb32">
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
            <view class="c333 fs24 mr8 nowrap">更换</view>
            <u-icon name="arrow-right" color="#d1d1d1" size="20rpx" class="relative" style="top: -2rpx"></u-icon>
          </view>
        </view>
        <!-- 满足条件 -->
        <view v-if="status === 1">
          <view class="flex align-items-center pt24">
            <image :src="require('@cdn?fcf4bc9e8f8d')" style="width: 30rpx; height: 30rpx" />
            <view class="c666 fs22 ml16"
              >30天橱窗销量≥{{
                hasPath(['kol_sale'], dataInfo)
                  ? dataInfo.kol_sale
                  : hasPath(['free_sample_kol_sale'], dataInfo)
                  ? dataInfo.free_sample_kol_sale
                  : '--'
              }}</view
            >
          </view>
        </view>
        <!-- 不满足条件:橱窗不满足 -->
        <view v-else-if="status === 0" class="relative">
          <view class="flex align-items-center pt24">
            <image :src="require('@cdn?5c4830fb1db4')" style="width: 30rpx; height: 30rpx" />
            <view class="c666 fs22 ml16">{{ reason }}</view>
          </view>
          <view class="c999 fs22 mt8 ml46">
            <text>您不满足免费领样条件\n</text>
            <text>您可以选择成本购样或换抖音号</text>
          </view>
          <view class="buyBtn flex justify-content-center align-items-center absolute" @click="buySample">
            <text class="cfff fs24">成本购样</text>
          </view>
        </view>
        <!-- 不满足条件:其他情况 -->
        <view v-else-if="status === 2" class="relative">
          <view class="flex align-items-center pt24">
            <image :src="require('@cdn?fcf4bc9e8f8d')" style="width: 30rpx; height: 30rpx" />
            <view class="c666 fs22 ml16">{{ reason }}</view>
          </view>
          <view
            class="buyBtn flex justify-content-center align-items-center absolute"
            style="top: 10px"
            @click="buySample"
          >
            <text class="cfff fs24">成本购样</text>
          </view>
        </view>
      </view>
    </template>
    <view class="box pl24 pt24 pb24 pr24">
      <view>
        <image
          :src="require('@cdn?de880ee96314')"
          style="position: relative; top: 5rpx; width: 30rpx; height: 30rpx"
        ></image>
        <text class="fs28 font-weight-500 c333 lh100p ml16">申请须知</text>
      </view>
      <view class="fs24 c666 mt24">
        <view>1. 收到样品后，需要在 30 天内完成作业，完成作业和申请样品必须是同一抖音号</view>
        <view class="mt24"
          >2. 挂车开播或发布短视频，系统将会自动检测作业，超时不完成作业将会影响你在平台的信誉分</view
        >
      </view>
    </view>
    <view class="bottom-button flex align-items-center pl24 pr24 pt18 pb18 safe-area-inset-bottom">
      <button :loading="loadingButton" class="bottom-button-2 mb18" @click="onSave">提交申请</button>
    </view>
    <dou-select-popup ref="douSelectPopup" title="选择抖音号" @selectDou="selectDou"></dou-select-popup>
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
import { filter, gt, hasPath, join, length, map, pluck, reverse, sort } from 'ramda'
import { getTalentList, getUserAddress, submitApply } from '@/services/module/takeSample'
import DouSelectPopup from '@/pagesA/components/take-sample/dou-select-popup.vue'
import AddressSelectPopup from '@/pagesA/components/take-sample/address-select-popup.vue'
import AuthDouPopup from '@/components/common/auth-dou-popup'
import { cmmRoutes } from '@/routes'
import { doukeSharelink } from '@/services/module/douke'
import { recordVisited } from '@/common/behavior'
import { reportWxEvent, trackEvent } from '@/common/event'
import { lastPageRoute } from '@/utils/tools'
import { mapGetters } from 'vuex'

export default {
  name: 'Index',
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
      linkInfo: {},
      isRequestVisted: true
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info', 'isShowSensitivePrice']),
    status() {
      return this.douyinInfo?.status ?? false
    },
    reason() {
      const { dataInfo } = this
      return `30天橱窗销量≥${
        hasPath(['kol_sale'], dataInfo)
          ? dataInfo.kol_sale
          : hasPath(['free_sample_kol_sale'], dataInfo)
          ? dataInfo.free_sample_kol_sale
          : '--'
      }`
    }
  },
  onLoad() {
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('acceptDataFromOpenerPage', (data) => {
      this.obj = data ?? {}
      this.dataInfo = data.dataInfo ?? {}
      this.shopInfo = data?.shopInfo ?? {}
      this.isRequestVisted = data?.isRequestVisted
      this.getAddress()
      this.getTalentList().then(() => {
        this.autoSelectDou()
      })
    })
  },
  onShow() {
    this.$nextTick(() => {
      this.$refs.addressSelectPopup.value = ''
    })
    this.getAddress()
    this.getTalentList().then(() => {
      this.autoSelectDou()
    })
  },
  methods: {
    async getApiLink() {
      console.log('buySample getApiLink')
      this.loading = true
      try {
        const {
          data: { data, errMsg, errCode }
        } = await doukeSharelink({
          product_url: this.dataInfo.detail_url,
          type: 1
        })
        console.log('doukeSharelink', data)
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return false
        }
        this.linkInfo = data
        return true
      } catch (e) {
        console.log(e)
        return false
      } finally {
        this.loading = false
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
    // 由新增地址返回的回调传值，判断是否是上个页面回来的
    otherFun(obj) {
      if (obj) {
        this.isBackPage = obj.default
      }
    },
    onSave() {
      if (!this.validate()) return
      uni.showModal({
        title: '提示框',
        content: '是否领取样品',
        confirmColor: '#FF7752',
        success: ({ confirm }) => {
          if (confirm) {
            this.submitData()
          }
        },
        fail(err) {
          console.log(err)
        }
      })
    },
    async submitData() {
      this.loadingButton = true
      const obj = {
        open_id: this.douyinInfo.user_open_info?.open_id,
        product_id: this.dataInfo.product_id,
        spec: JSON.stringify(this.obj.skuSpecs),
        num: this.obj.num,
        receive_phone: this.addressInfo.phone,
        receive_name: this.addressInfo.name,
        address: this.formatAddress(this.addressInfo),
        remark: this.remark,
        receive_region: this.addressInfo.address_info,
        receive_address: this.addressInfo.address_detail,
        shop_name: this.shopInfo.shop.shop_name
      }
      let result = false
      try {
        const {
          data: { data, errCode, errMsg }
        } = await submitApply(obj)
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        result = true
        if (this.isRequestVisted) {
          recordVisited({
            related_type: 1,
            action: 4,
            author_id: this.douyinInfo.author_id.toString(),
            related_id: this.dataInfo.product_id.toString(),
            related_help_id: this.dataInfo.pallet_id.toString(),
            media_user_id: Number(this.dataInfo.media_user_id)
          })
        }
        uni.showToast({
          title: '申请成功，请稍候...',
          icon: 'none',
          success: () => {
            setTimeout(() => {
              cmmRoutes.red2_mine_getSamples(0)
            }, 2000)
          }
        })
      } catch (e) {
        console.log(e)
      } finally {
        this.loadingButton = false
        reportWxEvent('applysample_click_apply')
        trackEvent(
          'ApplySample',
          'Click',
          'Apply',
          JSON.stringify({
            product_id: this.dataInfo?.product_id,
            activity_id: this.dataInfo?.activity_id,
            dimension_id: (this.dataInfo?.biz_tag_arr ?? []).map((it) => it.dimension_id).join(','),
            product_label: this.dataInfo?.tag_list ?? [] |> pluck('name'),
            result: result,
            refer_url: lastPageRoute()
          })
        )
      }
    },
    onAddress() {
      this.$refs.addressSelectPopup.onOpen(this.addressInfo)
    },
    onSelectDou() {
      this.$refs.douSelectPopup.onOpen(this.dataInfo, this.talentList)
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
      if (!this.douyinInfo.user_open_info) {
        uni.showToast({
          title: '请选择抖音号后继续',
          icon: 'none'
        })
        return false
      }
      // if (!this.remark) {
      //   uni.showToast({
      //     title: '请输入备注后继续',
      //     icon: 'none'
      //   })
      //   return false
      // }
      if (!this.addressInfo.phone) {
        uni.showToast({
          title: '请选择地址信息后继续',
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
      //符合条件的抖音号
      const fitDouyin =
        this.talentList |> filter((item) => item.error_str.length === 0) |> sort((item) => item.sale) |> reverse
      //如果有符合条件的抖音号
      if (fitDouyin.length > 0) {
        //选择销量最高的抖音号
        this.selectDou(fitDouyin[0])
        this.$refs.douSelectPopup.onClickRadio(fitDouyin[0])
      } else {
        //没有符合条件的抖音号
        const sortDouyin = this.talentList |> sort((item) => item.sale) |> reverse
        this.selectDou(sortDouyin[0])
      }
      console.log('douyinINfo', this.douyinInfo)
    },
    //成本购样
    async buySample() {
      console.log('buySample')
      const f = await this.getApiLink()
      if (!f) return
      //成本购样
      const myDataInfo = { ...this.obj.dataInfo }
      myDataInfo.activity_price = this.obj.dataInfo.activity_price
      myDataInfo.activity_cos_fee = this.obj.dataInfo.activity_cos_fee * 100
      const obj = {
        dataInfo: myDataInfo,
        currentPrice: this.obj.currentPrice,
        num: do {
          if (gt(this.obj.num, this.obj.buyLimit)) {
            this.obj.num
          } else {
            this.obj.buyLimit.min
          }
        },
        skuSpecs: this.obj.skuSpecs,
        shopInfo: this.obj.shopInfo,
        linkInfo: this.linkInfo
      }
      cmmRoutes.nav2_shareEarn(obj)
    },
    hasPath
  }
}
</script>

<style lang="scss" scoped>
.address {
  position: relative;
  z-index: 10;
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
  z-index: 99;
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
  border-bottom: 1rpx solid #ebebeb;
  border-radius: 0 13rpx 0 0;
  box-shadow: 0 1rpx 0 0 #ebebeb;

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
