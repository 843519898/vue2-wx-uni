<template>
  <view>
    <u-popup
      :overlay-style="{ zIndex: overlayZIndex }"
      :z-index="zIndex"
      :show="show"
      :round="16"
      mode="bottom"
      :safe-area-inset-bottom="true"
      @close="onClose"
    >
      <template v-if="!loading && dataList.length === 0">
        <div class="flex flex-direction-column align-items-center no-dy-div mb90">
          <img src="@cdn?c59bc627bd24" class="mt50" style="width: 240rpx; height: 240rpx" />
          <div class="c4E5969 fs28 mt26">
            没有授权小红书号，无法添加至{{ currentType === 'shelf' ? '小清单' : '选品' }}
          </div>
          <div class="c4E5969 fs28">请先点击按钮授权</div>
          <div class="add-dy-btn flex justify-content-center align-items-center my-40 w-620" @click="addUser">
            <span class="cfff font-weight-400 fs32">授权小红书号</span>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="has-dy-div">
          <div class="c333 fs32 font-weight-500 mt36 text-align-center">
            选择小红书号，将商品加入{{ currentType === 'shelf' ? '小清单' : '选品' }}
          </div>
          <scroll-view scroll-y style="width: 100%; height: 638rpx">
            <div v-for="item in dataList" :key="item.author_id">
              <div
                class="item-box flex align-items-center justify-content-space-between pl32 pr32 relative"
                @click="onClickRadio(item)"
              >
                <view class="flex align-items-center">
                  <view class="avatar-image mr26">
                    <u--image
                      :src="item.info.avatar_medium | cdnImgResize(80)"
                      radius="50%"
                      width="72rpx"
                      height="72rpx"
                    ></u--image>
                  </view>
                  <div>
                    <div class="fs28 c1D2129 ellipsis-1 w-360">{{ item.info.nickname }}</div>
                    <!-- <div class="fs24 c999">粉丝数：{{ item.info.total_fans_cnt }}</div> -->
                  </div>
                </view>
                <div v-if="item.type !== 2" class="min-w-120 text-right flex-center fs24">
                  <div class="c999">已过期，</div>
                  <div class="cff5628 flex-center" @click="addUser">
                    <span>重新授权</span>
                    <img src="@cdn?c72056e218a1" class="w-6 h-12 ml-8" />
                  </div>
                </div>
                <div v-else class="custom-radio">
                  <img v-if="selectedAuthorId === item.author_id" src="@cdn?fd1d4be0b5a6" class="radio-icon" />
                  <div v-else class="radio-unchecked"></div>
                </div>
              </div>
              <div class="line mx-32"></div>
            </div>
            <div class="flex align-items-center p-40" @click="addUser">
              <img src="@cdn?6ca8ac661faa" class="w-80 h-80 mr-16" />
              <div class="c1D2129 fs28">新增小红书号</div>
            </div>
            <div class="line mx-32"></div>
          </scroll-view>
          <div style="height: 120rpx"></div>
          <view class="bottom-button pt18 flex align-items-center justify-content-center pl24 pr24">
            <button
              :loading="loadingButton"
              class="bottom-button-1 mb18 cfff flex items-center justify-center"
              :class="[!selectedAuthorId ? 'disabled' : '']"
              @click="onSave"
            >
              <span class="relative">确认添加</span>
            </button>
          </view>
        </div>
      </template>
      <view class="image-close" @click="onClose"></view>
      <auth-dou-popup ref="authDouPopup" :parent-page="ADDSHOWCASEDOU" @success="onSuccess" />
    </u-popup>
    <AddShowcaseResultPopV2 ref="addShowcaseResultPopV2Ref" @success="onClose" />
    <login-popup
      ref="loginPopupRef"
      :close-show-tabbar="false"
      :open-hide-tabbar="false"
      @success="onSuccess"
      @openKefu="openKefu"
    />
    <code-popup ref="codePopupRef"></code-popup>
    <u-popup
      :show="showaddStockPopup"
      round="24rpx"
      mode="center"
      :overlay-opacity="0"
      bg-color="rgba(0, 0, 0, 0.70)"
      :custom-style="{ width: '300rpx', height: '286rpx' }"
    >
      <view class="flex flex-col justify-center items-center">
        <img src="@cdn?c0afa095eb6e" class="w-96 h-96 mt-30" />
        <span class="cfff text-36 mb-4 mt-30">添加成功</span>
        <span class="text-24 cfff"
          >{{ goodsList.length }}款商品加入{{ currentType === 'shelf' ? '小清单' : '选品' }}</span
        >
      </view>
    </u-popup>
  </view>
</template>

<script>
import { authList, addProductToSelection } from '@/services/module/xhs'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import { filter, map, pluck } from 'ramda'
import AddShowcaseResultPopV2 from './add-showcase-result-pop-v2'
import { ADDSHOWCASEDOU } from '@/utils/const/parent-page'
import { showToast } from '@/utils/tools'
import { it } from 'partial-application.macro'
import { getTotalIncCommission } from '../../services/module/store'
import loginPopup from '@/components/login/login-popup.vue'
import CodePopup from '@/components/home/code-popup.vue'
import { mapGetters } from 'vuex'
import { addShelves } from '@/services/module/xhs'
import { trackEvent, reportWxEvent } from '@/common/event'
import { throttle } from '@/utils/tools'

const MAXIMUM_DK_QUANTITY = 5
export default {
  name: 'DouShowcasePopup',
  components: {
    CodePopup,
    loginPopup,
    AuthDouPopup,
    AddShowcaseResultPopV2
  },
  props: {
    fromPage: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    },
    duration: {
      type: Number,
      default: 250
    },
    add_source: {
      type: [Number, String],
      required: true
    },
    from_index: {
      type: String,
      default: ''
    },
    isRequestVisted: {
      type: Boolean,
      default: () => false
    },
    isFromHigh: {
      type: Boolean,
      default: () => false
    },
    zIndex: {
      type: Number,
      default: 10075
    },
    overlayZIndex: {
      type: Number,
      default: 10070
    }
  },
  data() {
    return {
      MAXIMUM_DK_QUANTITY,
      ADDSHOWCASEDOU,
      show: false,
      dataList: [],
      loading: false,
      product_id: '',
      product_list: [],
      loadingButton: false,
      dataInfo: {},
      index: 0,
      checked: true,
      fromIndex: 0,
      goodsList: [],
      showaddStockPopup: false,
      currentType: 'shelf',
      selectedAuthorId: ''
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    computedAddSource() {
      return String(this.add_source)
    },
    checkboxValue() {
      return this.dataList |> filter(it.show) |> pluck('author_id')
    }
  },
  watch: {
    token(val) {
      this.getData()
    }
  },
  methods: {
    onOpen(product_list, type = 'shelf') {
      if (this.show) return
      this.currentType = type
      this.goodsList = product_list
      this.product_list =
        product_list
        |> map((item) => {
          return {
            product_id: item.product_id,
            pre_activity_id: item.plan_id,
            activity_id: item.activity_id,
            product_url: item.detail_url,
            sku_id: item?.sku_first?.sku_id_str || ''
          }
        })
      this.dataInfo = product_list[0] ?? {}
      this.getData()
      this.show = true
    },
    onClose() {
      this.show = false
      // 解决添加橱窗弹窗关闭时数据清空短暂出现空数据闪烁问题
      setTimeout(() => {
        this.product_list = []
        this.dataList = []
        this.dataInfo = {}
      }, 300)
    },
    onlyCloseModel() {
      this.show = false
    },
    onClickRadio(item) {
      if (this.loading) return
      // 如果账号授权过期不可选择
      if (item.type !== 2) return
      this.selectedAuthorId = item.author_id
    },
    openKefu() {
      this.$refs.codePopupRef.onOpen({})
    },
    addUser() {
      if (!this.token) {
        this.$refs.loginPopupRef.onOpen()
        return
      }
      this.$refs.authDouPopup.onOpen()
    },
    onSuccess() {
      this.getData()
    },
    onSave: throttle(async function () {
      if (!this.selectedAuthorId) {
        uni.showToast({
          title: '请选择小红书号',
          icon: 'none'
        })
        return
      }

      this.loadingButton = true

      reportWxEvent(
        this.currentType === 'selection' ? 'goodsdetail_click_confirmaddselection' : 'confirmaddshowcase'
      )
      trackEvent(
        'GoodsDetail',
        'Click',
        this.currentType === 'selection' ? 'ConfirmAddSelection' : 'ConfirmAddShowcase',
        JSON.stringify({ product_id: this.dataInfo?.product_id })
      )
      try {
        const params = {
          product: this.product_list,
          account_ids: [this.selectedAuthorId],
          transfer: {
            add_source: this.computedAddSource,
            from_index: this.from_index,
            channel_id: ''
          }
        }

        const submitFunc = this.currentType === 'shelf' ? addShelves : addProductToSelection

        const {
          data: { data, errCode, errMsg }
        } = await submitFunc(params)

        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          this.loadingButton = false
          return
        }

        // 检查每个商品的所有账号是否都添加成功
        const listField = this.currentType === 'shelf' ? 'data' : 'list'
        const accountField = this.currentType === 'shelf' ? 'Account' : 'account'
        const allSuccess = data[listField].every((item) => {
          return item[accountField].every((account) => account.status === 0)
        })

        if (allSuccess) {
          this.showaddStockPopup = true
          setTimeout(() => {
            this.showaddStockPopup = false
          }, 3000)
          this.$emit('success', {}, [this.selectedAuthorId], true, this.goodsList)
        } else {
          // 处理部分失败的情况
          this.$refs.addShowcaseResultPopV2Ref.open(data[listField], accountField, this.currentType)
        }
        this.onClose()
      } catch (e) {
        console.log(e)
      } finally {
        this.loadingButton = false
      }
    }, 1000),
    //拉取是否展示智能橱窗
    async getStoreGoods(id) {
      try {
        const {
          data: { data, errMsg, errCode }
        } = await getTotalIncCommission({})
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        return data
      } catch (e) {
        console.log(e)
      }
    },
    async getData() {
      this.loading = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await authList({}, false)
        if (errCode != 0) {
          showToast(errMsg)
          return
        }
        const { list } = data
        this.dataList = list.map((item, index) => {
          item.show = item.info.type === 2 && index === 0
          return {
            ...item,
            ...item.info
          }
        })

        // 默认选中第一个可用的小红书号
        const firstValidAccount = this.dataList.find((item) => item.type === 2)
        if (firstValidAccount) {
          this.selectedAuthorId = firstValidAccount.author_id
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    disabledItem(item) {
      return (
        item.author_id === 0 ||
        item.author_id === '' ||
        (!item.show && this.checkboxValue.length >= MAXIMUM_DK_QUANTITY)
      )
    }
  }
}
</script>

<style lang="scss" scoped>
.no-dy-div {
  .add-dy-btn {
    height: 80rpx;
    background: #ff5628;
    border-radius: 40rpx;
  }

  .copy-btn {
    width: 182rpx;
    height: 72rpx;
    border: 2rpx solid #d9d9d9;
    border-radius: 50rpx;
  }
}

.has-dy-div {
  .add-dy-btn {
    width: 180rpx;
    height: 56rpx;
    border: 2rpx solid rgb(255 86 40 / 50%);
    border-radius: 50rpx;
  }

  .item-box {
    height: 140rpx;
    background: rgb(255 255 255 / 90%);
    border-radius: 8rpx;

    .avatar-image {
      height: 76rpx;
      max-width: 76rpx;
      min-width: 76rpx;
      overflow: hidden;
      border-radius: 50%;
    }
  }

  .no-active {
    opacity: 0.5;
  }
}

.line {
  width: 670rpx;
  height: 2rpx;
  background: #f1f1f1;
}

.image-close {
  position: absolute;
  top: 44rpx;
  right: 30rpx;
  width: 24rpx;
  height: 24rpx;
  background: url('~@cdn?1cc2b59bf22f') no-repeat;
  background-size: cover;
}

.bottom-button {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .bottom-button-1 {
    width: 670rpx;
    height: 80rpx;
    font-size: 28rpx;
    font-weight: 500;
    background: #ff5628;
    border-radius: 50rpx;
  }

  .disabled {
    background: #ffbaa7;
  }

  ::v-deep button::after {
    border: none !important;
  }
}

::v-deep .u-btn {
  padding: 0;
  border-radius: 50rpx 0 0 50rpx !important;
}

.custom-radio {
  display: flex;
  align-items: center;
  justify-content: center;

  .radio-icon {
    width: 44rpx;
    height: 44rpx;
  }

  .radio-unchecked {
    width: 40rpx;
    height: 40rpx;
  }
}
</style>
