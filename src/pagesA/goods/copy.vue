<!-- eslint-disable vue/attribute-hyphenation -->
<template>
  <view class="pages safe-area-inset-bottom">
    <!-- 分享赚佣金信息 -->
    <view style="position: sticky; z-index: 999" :style="{ top: '-1rpx' }">
      <!-- 顶部佣金详情 -->
      <view class="commission-details flex align-items-center pl24 pr24">
        <img src="@cdn?7e02cc3a7949" style="width: 32rpx; height: 32rpx" alt="" />
        <view v-if="isRelease" class="ml16"
          >复制口令赚佣金{{ shareProductInfo.cos_ratio }}%，预估收益¥{{ shareProductInfo.cos_fee / 100 }}</view
        >
        <view v-else>分享</view>
      </view>
    </view>
    <!-- 抖客号选择 -->
    <view v-if="token" class="pl-24 pr-24 bg-[#fff]">
      <view class="flex justify-between items-center border-bottom-1">
        <view class="text-[28px] w-164">授权抖客号</view>
        <view class="flex-1 flex justify-between items-center pt-24 pb-24" @click="selectDouke">
          <view v-if="currentDoukeName" class="text-[#333] text-[28px]">{{ currentDoukeName }}</view>
          <view v-else class="text-[#999] text-[28px]">请选择</view>
          <img src="@cdn?e22d810251b7" class="w-14 h-24" alt="" />
        </view>
      </view>
      <view class="flex justify-between items-center">
        <view class="text-[28px] w-164">推广位</view>
        <view class="flex-1 flex justify-between items-center pt-24 pb-24" @click="selectPromotion">
          <view v-if="currentPromotionName" class="text-[#333] text-[28px]">{{ currentPromotionName }}</view>
          <view v-else class="text-[#999] text-[28px]">请选择</view>
          <img src="@cdn?e22d810251b7" class="w-14 h-24" alt="" />
        </view>
      </view>
    </view>
    <!--标签页-->
    <view class="pb-24 mt-28 card bg-[#fff]">
      <u-tabs
        :list="list"
        :current="current"
        :inactive-style="{ color: '#333333' }"
        :active-style="{ color: '#FF7752', fontWeight: 600 }"
        :scrollable="false"
        line-color="#FF7752"
        class="bg-f"
        @change="change"
      ></u-tabs>
    </view>
    <view v-if="loading" class="box flex align-items-center justify-content-center bg-f" style="height: 679rpx">
      <u-loading-icon mode="circle" color="#FF7752"></u-loading-icon>
    </view>

    <text-copy
      v-if="!loading"
      v-show="current === 0"
      :dataInfo="dataInfo"
      :link-info="linkInfo"
      @openCXModalRef="openCXModalRef"
    />
    <image-copy
      v-if="!loading"
      v-show="current === 1"
      :dataInfo="dataInfo"
      :link-info="linkInfo"
      @openCXModalRef="openCXModalRef"
    />
    <back-app></back-app>
    <PeckerCom
      ref="doukeNameRef"
      :data="empowerList"
      :selectId="getShareInfoFormData.identifying"
      keyName="douke_name"
      keyParam="identifying"
      :resetOnOpen="true"
      title="选择抖客号"
      @select="doukeNameSelect"
    />
    <PeckerCom
      ref="promotionRef"
      :data="promotionList"
      :selectId="getShareInfoFormData.pid"
      keyName="site_name"
      keyParam="pid"
      :resetOnOpen="true"
      title="选择推广位"
      @select="promotionSelect"
    />
    <cx-modal ref="CXModalRef">
      <template slot="cancel">
        <button open-type="share" class="shareBtn">仍然分享</button>
      </template>
    </cx-modal>
  </view>
</template>
<!-- eslint-enable -->

<script>
import TextCopy from '@/pagesA/goods/components/copy/text-copy'
import ImageCopy from '@/pagesA/goods/components/copy/image-copy'
import CxModal from '@/pagesA/components/cx-modal.vue'

import {
  doukePromotionDefault,
  doukePromotionSelect,
  doukeSharelink,
  productCommissionInfo
} from '@/services/module/douke'
import { isRelease } from '@/utils/env'
import PeckerCom from '@/pagesA/components/common/picker-com.vue'
import { mapGetters } from 'vuex'

export default {
  components: { ImageCopy, TextCopy, PeckerCom, CxModal },
  data() {
    return {
      inited: false,
      isRelease,
      dataInfo: {},
      linkInfo: {},
      shareProductInfo: {
        cos_fee: '',
        cos_ratio: ''
      },
      list: [
        {
          name: '微信'
        },
        {
          name: isRelease ? '抖音码图' : '码图'
        }
      ],
      current: 0,
      loading: true,
      showTest: false,
      errText: '',
      getShareInfoFormData: {
        product_url: null,
        type: 0,
        identifying: null,
        pid: ''
      },
      empowerList: [],
      promotionList: []
    }
  },
  computed: {
    ...mapGetters('user', ['token']),
    currentDoukeName() {
      if (this.getShareInfoFormData.identifying && this.empowerList.length > 0) {
        let findItem = this.empowerList.find((item) => item.identifying == this.getShareInfoFormData.identifying)
        return findItem.douke_name
      }
      return ''
    },
    currentPromotionName() {
      if (this.getShareInfoFormData.pid && this.promotionList.length > 0) {
        let findItem = this.promotionList.find((item) => item.pid == this.getShareInfoFormData.pid)
        return findItem.site_name
      }
      return ''
    }
  },
  async onLoad() {
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('acceptDataFromOpenerPage', (data) => {
      this.dataInfo = data
      this.getShareInfoFormData.product_url = data.detail_url
      this.initForm()
    })
  },
  onShow() {
    const pages = getCurrentPages()
    const page = pages[pages.length - 1]
    if (page.data?.backSuccessInfo) {
      this.getApiLink()
      // #ifdef MP-WEIXIN
      page.setData({
        backSuccessInfo: false
      })
      // #endif
    }
    if (this.token && !this.inited) {
      this.initForm()
    }
  },
  watch: {
    token: {
      handler(v) {
        if (v) {
          this.initForm()
        }
      }
    }
  },
  methods: {
    async openCXModalRef() {
      const result = await this.$refs.CXModalRef.onOpen({
        title: '未登录下分享没有佣金哦',
        confirmColor: '#ff7752',
        confirmText: '去登录',
        cancelText: '继续分享'
      })
      if (result[0]) {
        // 报错
        return
      } else {
        const { confirm } = result[1]
        if (confirm) {
          uni.navigateTo({
            url: '/pagesA/common/login/index'
          })
          return
        }
      }
    },
    async initForm() {
      this.getShareMoney()
      this.loading = true
      await this.getPromotionDefault()
      this.getApiLink()
      this.inited = true
    },
    change({ index }) {
      this.current = index
    },
    async getPromotionDefault() {
      // 获取授权信息
      try {
        const {
          data: { data, errCode, errMsg }
        } = await doukePromotionDefault(undefined, false)
        if (!errCode) {
          this.getShareInfoFormData = {
            ...this.getShareInfoFormData,
            identifying: data[0].identifying,
            pid: data[0].promotion[0].pid
          }
          this.empowerList = data
          this.promotionList = data[0].promotion
        } else {
          // uni.showToast({
          //   title: errMsg,
          //   icon: 'none'
          // })
        }
      } catch (error) {
        console.log(error)
      }
    },
    async getShareMoney() {
      const {
        data: { data, errCode }
      } = await productCommissionInfo({ product_id: this.dataInfo.product_id }, false)
      if (!errCode) {
        this.shareProductInfo = data
      }
    },
    async getApiLink() {
      this.loading = true
      try {
        const {
          data: { data, errMsg, errCode }
        } = await doukeSharelink(
          {
            ...this.getShareInfoFormData
          },
          false
        )
        if (errCode !== 0) {
          // uni.showToast({
          //   title: errMsg,
          //   icon: 'none'
          // })
          this.errText = errMsg
          this.showTest = true
          return
        }
        this.showTest = false
        this.linkInfo = data
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    selectDouke() {
      if (!this.token) {
        uni.navigateTo({
          url: '/pagesA/common/login/index'
        })
        return
      }
      this.$refs.doukeNameRef.onOpen()
    },
    selectPromotion() {
      if (!this.token) {
        uni.navigateTo({
          url: '/pagesA/common/login/index'
        })
        return
      }
      this.$refs.promotionRef.onOpen()
    },
    doukeNameSelect(id) {
      if (this.getShareInfoFormData.identifying === id) return false
      this.getShareInfoFormData.identifying = id
      this.getShareInfoFormData.pid = null
      this.getPromotionSelectList()
    },
    async getPromotionSelectList() {
      const {
        data: { data, errCode, errMsg }
      } = await doukePromotionSelect({ identifying: this.getShareInfoFormData.identifying, size: 100 })
      if (!errCode) {
        this.promotionList = data
        this.updatePromotionInit()
      } else {
        this.promotionList = []
        // uni.showToast({
        //   title: errMsg,
        //   icon: 'none'
        // })
      }
    },
    updatePromotionInit() {
      let finItem = this.promotionList.find((item) => item.default_flag == 1)
      this.promotionSelect(finItem.pid)
    },
    promotionSelect(id) {
      if (this.getShareInfoFormData.pid === id) return false
      this.getShareInfoFormData.pid = id
      this.getApiLink()
    }
  }
}
</script>

<style lang="scss" scoped>
.commission-details {
  height: 78rpx;
  font-size: 24rpx;
  font-weight: 400;
  line-height: 78rpx;
  color: #ff5110;
  background: #fff4f0;
}

.pages {
  min-height: 100vh;
  background: #f5f5f5;
}

.card {
  border-top-right-radius: 12px;
  border-top-left-radius: 12px;
}

.box {
  padding: 24rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

button.shareBtn {
  display: flex;
  padding: 0;
  margin: 0;
  font-size: 26rpx;
  line-height: inherit;
  background-color: #fff;
  border: none;
  border-radius: 0;
  justify-content: center;
  align-items: center;

  &::after {
    border: none;
  }
}
</style>
