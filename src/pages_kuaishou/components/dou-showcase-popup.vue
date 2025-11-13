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
          <div class="c4E5969 fs28 mt26">没有授权快手号，无法添加至货架</div>
          <div class="c4E5969 fs28">请先点击按钮授权</div>
          <div class="add-dy-btn flex justify-content-center align-items-center my-40 w-620" @click="addUser">
            <span class="cfff font-weight-400 fs32">授权快手号</span>
          </div>
          <template v-if="product_list.length === 1 && isRelease">
            <div class="line mx-32"></div>
            <div class="bg-#F7F8FA rounded-16 py-32 px-24 flex mt-40 w-620 justify-between">
              <div class="flex flex-col">
                <div class="c999 fs24">你也可以复制商品链接至快手App加入货架</div>
              </div>
              <div
                v-if="product_list.length === 1 && product_list[0].identity === 2"
                class="border-1 border-solid border-#C9CDD4 rounded-48 flex justify-content-center align-items-center"
                style="width: 86rpx; height: 42rpx"
                @click="onCopy"
              >
                <span class="c4E5969 fs24 font-weight-400">复制</span>
              </div>
            </div>
          </template>
        </div>
      </template>
      <template v-else>
        <div class="has-dy-div">
          <div class="c333 fs32 font-weight-500 mt36 text-align-center">选择快手号，将商品加入货架</div>
          <scroll-view scroll-y style="width: 100%; height: 638rpx">
            <div v-for="item in dataList" :key="item.author_id">
              <div
                class="item-box flex align-items-center justify-content-space-between pl32 pr32 relative"
                :class="[item.type !== 2 ? 'no-active' : '']"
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
                <div
                  v-else
                  class="custom-checkbox"
                  :class="{ disabled: disabledItem(item) }"
                  @click.stop="onCheckboxChange(item)"
                >
                  <img v-if="item.show" src="@cdn?fd1d4be0b5a6" class="checkbox-icon" />
                  <div v-else class="checkbox-empty"></div>
                </div>
              </div>
              <div class="line mx-32"></div>
            </div>
            <div class="flex align-items-center p-40" @click="addUser">
              <img src="@cdn?6ca8ac661faa" class="w-80 h-80 mr-16" />
              <div class="c1D2129 fs28">新增快手号</div>
            </div>
            <div class="line mx-32"></div>
          </scroll-view>
          <div style="height: 120rpx"></div>
          <view class="bottom-button pt18 flex align-items-center justify-content-center pl24 pr24">
            <button
              :loading="loadingButton"
              class="bottom-button-1 mb18 cfff flex items-center justify-center"
              :class="[checkboxValue.length === 0 ? 'disabled' : '']"
              @click="onSave"
            >
              <span class="relative" style="top: -2rpx"
                >确认添加 ({{ checkboxValue.length }}/{{ MAXIMUM_DK_QUANTITY }})</span
              >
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
        <span class="text-24 cfff">{{ goodsList.length }}款商品加入货架</span>
      </view>
    </u-popup>
  </view>
</template>

<script>
import { authList } from '@/services/module/kuaishou'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import { filter, includes, join, map, pluck } from 'ramda'
import AddShowcaseResultPopV2 from './add-showcase-result-pop-v2'
import { myCache } from '@/utils/storage'
import { ADDSHOWCASEDOU } from '@/utils/const/parent-page'
import { showToast } from '@/utils/tools'
import { it } from 'partial-application.macro'
import { getTotalIncCommission } from '../../services/module/store'
import loginPopup from '@/components/login/login-popup.vue'
import CodePopup from '@/components/home/code-popup.vue'
import { mapGetters } from 'vuex'
import { addShelves } from '@/services/module/kuaishou'
import { SOURCE_KUAISHOU_COPY_LINK } from '@/pages_kuaishou/const/add-source'
import { copyLink } from '@/services/module/kuaishou'
import { trackEvent, reportWxEvent } from '@/common/event'
import { throttle } from '@/utils/tools'
import { isRelease } from '@/utils/env'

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
    issuing_position: {
      type: [Number, String],
      default: ''
    },
    cmm_userid: {
      type: [Number, String],
      default: myCache('user_id') ? myCache('user_id') - 0 : ''
    },
    pallet_id: {
      type: [Number, String],
      default: 0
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
      isRelease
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
    onCopy: throttle(async function () {
      const { product_id, pre_activity_id, activity_id, detail_url } = this.dataInfo
      const params = {
        transfer: {
          add_source: SOURCE_KUAISHOU_COPY_LINK,
          from_index: this.from_index,
          channel_id: ''
        },
        product: [
          {
            product_id,
            pre_activity_id,
            activity_id,
            product_url: detail_url || ''
          }
        ]
      }
      const {
        data: { data, errCode, errMsg }
      } = await copyLink(params)
      if (errCode === 0) {
        const productUrl = data?.list[0]?.product_url

        if (!productUrl) {
          uni.showToast({
            title: '复制失败，商品合作状态变化已不支持复制链接，请尝试加入货架',
            icon: 'none'
          })
          return
        }
        try {
          uni.openEmbeddedMiniProgram({
            appId: 'wxbf43b4637ccc5574',
            path: 'pages/copy/index?link=' + encodeURIComponent(productUrl),
            envVersion: require('@/../get-version-env')()
          })
        } catch (e) {
          console.log(e)
        }
      } else {
        uni.showToast({
          title: errMsg,
          icon: 'none',
          duration: 3000
        })
      }
    }, 1000),
    onOpen(product_list, index) {
      if (this.show) return
      this.goodsList = product_list
      this.product_list =
        product_list
        |> map((item) => {
          return {
            product_id: item.product_id,
            pre_activity_id: item.pre_activity_id,
            activity_id: item.activity_id,
            product_url: item.detail_url || '',
            identity: item.identity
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
      let ids = this.dataList |> filter((n) => n.show) |> pluck('author_id')
      if (ids.length > MAXIMUM_DK_QUANTITY - 1 && !(ids |> includes(item.author_id))) {
        uni.showToast({
          title: `最多可选${MAXIMUM_DK_QUANTITY}个快手号`,
          icon: 'none'
        })
        return
      }
      item.show = !item.show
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
      const ids = this.dataList |> filter((n) => n.show) |> pluck('author_id')
      if (ids.length === 0) {
        uni.showToast({
          title: '请选择快手号',
          icon: 'none'
        })
        return
      }
      reportWxEvent('goodsdetail_click_confirmaddshowcase')
      trackEvent(
        'GoodsDetail',
        'Click',
        'ConfirmAddShowcase',
        JSON.stringify({ product_id: this.dataInfo?.product_id })
      )
      this.loadingButton = true
      try {
        const params = {
          product: this.product_list,
          account_ids: ids,
          transfer: {
            add_source: this.computedAddSource,
            from_index: this.from_index,
            channel_id: ''
          }
        }

        const {
          data: { data, errCode, errMsg }
        } = await addShelves(params)

        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          this.loadingButton = false
          return
        }

        // 检查每个商品的所有账号是否都添加成功
        const allSuccess = data.data.every((item) => item.Account.every((account) => account.status === 0))

        if (allSuccess) {
          this.showaddStockPopup = true
          setTimeout(() => {
            this.showaddStockPopup = false
          }, 3000)
          this.$emit('success', {}, ids, true, this.goodsList)
        } else {
          // 处理部分失败的情况
          this.$refs.addShowcaseResultPopV2Ref.open(data.data)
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
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    onCheckboxChange(item) {
      this.onClickRadio(item)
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

.custom-checkbox {
  display: flex;
  width: 44rpx;
  height: 44rpx;
  align-items: center;
  justify-content: center;
}

.custom-checkbox.disabled {
  pointer-events: none;
  opacity: 0.5;
}

.checkbox-icon {
  width: 44rpx;
  height: 44rpx;
}

.checkbox-empty {
  width: 44rpx;
  height: 44rpx;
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
</style>
