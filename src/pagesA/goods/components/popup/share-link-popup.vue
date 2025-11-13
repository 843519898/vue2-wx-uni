<template>
  <u-popup :show="show" :round="16" mode="bottom" :safe-area-inset-bottom="true" @close="onClose">
    <div class="image-close" @click="onClose"></div>
    <div v-if="isRelease" class="text-#333 text-34 font-600 mt-36 text-align-center">抖客分享</div>
    <!-- 分享赚佣金信息 -->
    <view class="mt-20">
      <!-- 顶部佣金详情 -->
      <view class="commission-details text-24 flex align-items-center pl24 pr24">
        <img src="@cdn?7e02cc3a7949" style="width: 32rpx; height: 32rpx" alt="" />
        <view v-if="isRelease" class="ml16"
          >分享赚佣金{{ shareProductInfo.cos_ratio }}%，预估收益¥{{ shareProductInfo.cos_fee / 100 }}</view
        >
        <view v-else>分享</view>
      </view>
    </view>
    <!-- 抖客号选择 -->
    <!--    <view v-if="token" class="pl-24 pr-24 bg-[#fff]">-->
    <!--      <view class="flex justify-between items-center border-bottom-1">-->
    <!--        <view class="text-[28px] w-164">授权抖客号</view>-->
    <!--        <view class="flex-1 flex justify-between items-center pt-24 pb-24" @click="selectDouke">-->
    <!--          <view v-if="currentDoukeName" class="text-[#333] text-[28px]">{{ currentDoukeName }}</view>-->
    <!--          <view v-else class="text-[#999] text-[28px]">请选择</view>-->
    <!--          <img src="@cdn?e22d810251b7" class="w-14 h-24" alt="" />-->
    <!--        </view>-->
    <!--      </view>-->
    <!--      <view class="flex justify-between items-center">-->
    <!--        <view class="text-[28px] w-164">推广位</view>-->
    <!--        <view class="flex-1 flex justify-between items-center pt-24 pb-24" @click="selectPromotion">-->
    <!--          <view v-if="currentPromotionName" class="text-[#333] text-[28px]">{{ currentPromotionName }}</view>-->
    <!--          <view v-else class="text-[#999] text-[28px]">请选择</view>-->
    <!--          <img src="@cdn?e22d810251b7" class="w-14 h-24" alt="" />-->
    <!--        </view>-->
    <!--      </view>-->
    <!--    </view>-->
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
    <div class="min-h-1000">
      <!--      <view v-if="loading" class="box flex align-items-center justify-content-center bg-f" style="height: 679rpx">-->
      <!--        <u-loading-icon mode="circle" color="#FF7752"></u-loading-icon>-->
      <!--      </view>-->
      <text-copy
        v-show="current === 0 && isRelease"
        ref="textCopyRef"
        :data-info="dataInfo"
        :link-info="linkInfo"
        @openCXModalRef="openCXModalRef"
      />
      <image-copy
        v-show="current === 1 && isRelease"
        ref="imageCopyRef"
        :data-info="dataInfo"
        :link-info="linkInfo"
        @openCXModalRef="openCXModalRef"
      />
    </div>
    <cx-modal ref="CXModalRef">
      <template slot="cancel">
        <button open-type="share" class="shareBtn">仍然分享</button>
      </template>
    </cx-modal>
    <PeckerCom
      ref="doukeNameRef"
      :data="empowerList"
      :select-id="getShareInfoFormData.identifying"
      key-name="douke_name"
      key-param="identifying"
      :reset-on-open="true"
      :title="isRelease ? '选择抖客号' : ''"
      @select="doukeNameSelect"
    />
    <PeckerCom
      ref="promotionRef"
      :data="promotionList"
      :select-id="getShareInfoFormData.pid"
      key-name="site_name"
      key-param="pid"
      :reset-on-open="true"
      title="选择推广位"
      @select="promotionSelect"
    />
  </u-popup>
</template>
<script>
import CxModal from '@/pagesA/components/cx-modal.vue'
import TextCopy from '@/pagesA/goods/components/copy/text-copy'
import ImageCopy from '@/pagesA/goods/components/copy/image-copy'
import { isRelease } from '@/utils/env'
import PeckerCom from '@/pagesA/components/common/picker-com.vue'
import { clone } from 'ramda'
import { mapGetters } from 'vuex'
import {
  doukePromotionDefault,
  doukePromotionSelect,
  doukeSharelink,
  productCommissionInfo
} from '@/services/module/douke'

export default {
  name: 'ShareLinkPopup',
  components: { ImageCopy, TextCopy, CxModal, PeckerCom },
  data() {
    return {
      show: false,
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
  methods: {
    onOpen(dataInfo) {
      this.dataInfo = clone(dataInfo)
      this.getShareInfoFormData.product_url = dataInfo.detail_url
      this.initForm()
      this.show = true
      this.$nextTick(() => {
        this.$refs.textCopyRef.onSetDataInfo(dataInfo)
        this.$refs.imageCopyRef.onSetDataInfo(dataInfo)
      })
    },
    onClose() {
      this.show = false
    },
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

<style scoped lang="scss">
.image-close {
  position: absolute;
  top: 44rpx;
  right: 30rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?3eb268b51a9d') no-repeat;
  background-size: cover;
}
</style>
