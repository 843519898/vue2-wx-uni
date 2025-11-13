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
      <!-- Loading 状态 -->
      <template v-if="loading">
        <div class="flex flex-direction-column align-items-center justify-content-center loading-container">
          <div class="text-32 text-#323233 font-500 mt-48 mb-40">授权抖音号，将商品加入橱窗</div>
          <div class="flex flex-direction-column align-items-center justify-content-center" style="height: 400rpx">
            <u-loading-icon color="#FF5628" size="60rpx" />
            <div class="text-24 text-#86909C mt-32">正在加载抖音号...</div>
          </div>
        </div>
      </template>
      <!-- 暂无抖音号状态 -->
      <template v-else-if="!loading && dataList.length === 0">
        <div class="flex flex-direction-column align-items-center no-dy-div mb-80">
          <div class="text-32 text-#323233 font-500 mt-48">授权抖音号，将商品加入橱窗</div>
          <img src="@cdn?92511726fcbe" class="mt-96 w-96 h-96" />
          <div class="text-24 text-#86909C mt-16">暂无抖音号</div>
          <view class="bottom-box">
            <view class="fs28 c4E5969 w-full text-center font-500 mb-20"> 授权≠签约，定向商品不会替换链接 </view>
            <view class="flex flex-col ml-30">
              <view
                v-for="(item, _) in authPermissions"
                :key="_"
                :class="['flex', 'align-items-center justify-content-start', _ > 0 ? 'mt24' : '']"
              >
                <image :src="item.icon" style="height: 32rpx; max-width: 32rpx; min-width: 32rpx"></image>
                <view class="c86909C fs24 ml12">{{ item.text }}</view>
              </view>
            </view>
          </view>
          <div class="add-dy-btn flex justify-content-center align-items-center mt48" @click="addUser">
            <img src="@cdn?dca9fe31b1b3" class="w-36 h-36 mr-16" />
            <span class="cfff font-500 text-28">添加抖音号</span>
          </div>
        </div>
      </template>
      <!-- 有抖音号状态 -->
      <template v-else>
        <div class="has-dy-div">
          <div class="c323233 fs32 font-weight-500 mt48 text-align-center">选择抖音号，将商品加入橱窗</div>
          <div v-if="isShowPoints" class="px-32 pt-24">
            <ScoreIntro />
          </div>
          <div class="flex-1 my-24 flex justify-content-space-between align-items-center pl32 pr32">
            <div
              class="add-dy-btn flex justify-content-center align-items-center cff7752 fs24 font-weight-600"
              @click="addUser"
            >
              新增达人号
            </div>
            <span class="c999 fs24">支持多选，最多{{ MAXIMUM_DK_QUANTITY }}个</span>
          </div>
          <u-checkbox-group>
            <scroll-view scroll-y style="width: 100%; height: 638rpx">
              <div v-for="item in dataList" :key="item.access_id">
                <div
                  class="item-box flex align-items-center justify-content-space-between pl32 pr32 relative"
                  :class="[item.access_id === 0 || item.access_id === '' ? 'no-active' : '']"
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
                      <div class="flex items-center">
                        <div class="fs32 c333">{{ item.info.nickname }}</div>
                        <img
                          v-if="item.can_activity_score"
                          src="@cdn?451bf27cb991"
                          class="w-78 h-36 shrink-0 ml-8"
                          alt=""
                        />
                      </div>
                      <div class="fs24 c999">粉丝数：{{ item.info.total_fans_cnt }}</div>
                    </div>
                  </view>
                  <div v-if="item.info.type === 3" class="min-w-100 text-right flex-center fs24">
                    <div class="c999">已过期，</div>
                    <div class="cff5628 flex-center" @click="addUser">
                      <span>重新授权</span>
                      <img src="@cdn?c72056e218a1" class="w-6 h-12 ml-8" />
                    </div>
                  </div>
                  <u-checkbox
                    v-else
                    :checked="item.show"
                    :disabled="disabledItem(item)"
                    shape="circle"
                    active-color="#FF5628"
                    :icon-size="13"
                    :size="22"
                    @change="onCheckboxChange(item)"
                  />
                </div>
                <div v-if="index !== dataList.length - 1" class="line ml32"></div>
              </div>
            </scroll-view>
          </u-checkbox-group>
          <div style="height: 120rpx"></div>
          <view class="bottom-button pt18 flex align-items-center justify-content-center pl24 pr24">
            <button :loading="loadingButton" class="bottom-button-1 mb18 cfff" @click="onSave">
              <span class="relative" style="top: -2rpx">添加橱窗</span>
            </button>
          </view>
        </div>
      </template>
      <view class="image-close" @click="onClose"></view>
      <auth-dou-popup ref="authDouPopup" :parent-page="ADDSHOWCASEDOU" @success="onSuccess" />
    </u-popup>
    <!-- <dou-showcase-result-popup ref="addShowcaseResultPopV2Ref"></dou-showcase-result-popup> -->
    <AddShowcaseResultPopV2 ref="addShowcaseResultPopV2Ref" @success="onClose" />
    <task-finish-popup ref="taskFinishPopup" />
    <login-popup
      ref="loginPopupRef"
      :close-show-tabbar="false"
      :open-hide-tabbar="false"
      @success="onSuccess"
      @openKefu="openKefu"
    />
    <code-popup ref="codePopupRef"></code-popup>
    <auto-high-popup ref="autoHighPopupRef" :from-index="from_index"></auto-high-popup>
  </view>
</template>

<script>
import { authList } from '@/services/module/dou'
import { addMoreStoreWithMoreAuthorV2 } from '@/services/module/store'
import AuthDouPopup from './auth-dou-popup'
import { addIndex, clone, filter, includes, join, map, pluck } from 'ramda'
import {
  mapAddSource,
  SOURCE_COPY_LINK,
  SOURCE_PC_VIDEO_CLIP_SHOWCASE_ADD_GOODS_DETAIL_NEW
} from '@/utils/const/add-source'
import { reportWxEvent, trackEvent } from '@/common/event'
import { recordVisited } from '@/common/behavior'
import AddShowcaseResultPopV2 from './add-showcase-result-pop-v2.vue'
import ScoreIntro from './score-intro.vue'
import { myCache } from '@/utils/storage'
import { ADDSHOWCASEDOU } from '@/utils/const/parent-page'
import { FROM_INDEX_NEW_HOME, FROMINDEX_HOME } from '@/utils/const/from-index'
import TaskFinishPopup from '@/components/lottery/task-finish-popup.vue'
import { lastPageRoute, showToast } from '@/utils/tools'
import { it } from 'partial-application.macro'
import { getTotalIncCommission } from '../../services/module/store'
import loginPopup from '@/components/login/login-popup.vue'
import CodePopup from '@/components/home/code-popup.vue'
import { mapGetters } from 'vuex'
import AutoHighPopup from './auto-high-popup.vue'
import { isRelease } from '@/utils/env'

const MAXIMUM_DK_QUANTITY = 10
export default {
  name: 'DouShowcasePopup',
  components: {
    AutoHighPopup,
    CodePopup,
    loginPopup,
    TaskFinishPopup,
    AuthDouPopup,
    AddShowcaseResultPopV2,
    ScoreIntro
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
      type: Number,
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
      isFromInvestment: 0,
      isRelease,
      authPermissions: [
        { icon: require('@cdn?07b70e273f76'), text: '橱窗高佣保障，定向链接不会被替换' },
        { icon: require('@cdn?07b70e273f76'), text: '400w+高佣选品库，一键领样/加橱窗' },
        { icon: require('@cdn?07b70e273f76'), text: '同步账号基础信息及查看账号运营数据' },
        { icon: require('@cdn?07b70e273f76'), text: '管理账号橱窗，免费定制橱窗高佣' },
        { icon: require('@cdn?07b70e273f76'), text: '秒级订单监控，账号出单数据全掌握' },
        { icon: require('@cdn?07b70e273f76'), text: '海量免费原创素材下载，一键跟创热点视频' }
      ]
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token']),
    isShowPoints() {
      return this.info && this.info.score !== undefined && this.info.activity_score_status > 0
    },
    computedAddSource() {
      if (this.issuing_position) {
        return mapAddSource[this.issuing_position]
      }
      if (this.fromPage == 'clip_video_goods') {
        return SOURCE_PC_VIDEO_CLIP_SHOWCASE_ADD_GOODS_DETAIL_NEW
      }
      return this.add_source
    },
    checkboxValue() {
      console.log('checkboxValue')
      return this.dataList |> filter(it.show) |> pluck('access_id')
    }
  },
  methods: {
    checkboxChange(n) {
      console.log('change', n)
    },
    seeCourse() {
      uni.navigateTo({
        url: '/pagesA/add-window-course/index'
      })
    },
    onOpen(product_list, index, isFromInvestment) {
      this.isFromInvestment = isFromInvestment
      if (this.show) return
      this.goodsList = product_list
      uni.hideTabBar()
      this.index = index
      this.product_list =
        product_list
        |> map((item) => {
          return {
            product_id: item.product_id
          }
        })
      this.dataInfo = product_list[0] ?? {}
      this.getData()
      this.show = true
    },
    onQiepianOpen(product_list, index) {
      if (this.show) return
      this.goodsList = product_list
      uni.hideTabBar()
      this.index = index
      this.product_list =
        product_list
        |> map((item) => {
          return {
            product_id: item.product_id,
            activity_url: item.product_url
          }
        })
      this.dataInfo = product_list[0] ?? {}
      this.getData()
      this.show = true
    },
    onClose() {
      this.show = false
      uni.showTabBar()
      // 解决添加橱窗弹窗关闭时数据清空短暂出现空数据闪烁问题
      setTimeout(() => {
        this.index = 0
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
      if (item.access_id === 0 || item.access_id === '') return
      let ids = this.dataList |> filter((n) => n.show) |> pluck('access_id')
      if (ids.length > MAXIMUM_DK_QUANTITY - 1 && !(ids |> includes(item.access_id))) {
        uni.showToast({
          title: `最多选择${MAXIMUM_DK_QUANTITY}个抖音号，请重新勾选`,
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
    async onSave() {
      // 20240307 埋点
      // let idOpt = this.goodsList.map((idt) => {
      //   return {
      //     refer_url: lastPageRoute(),
      //     product_id: idt.product_id,
      //     resource: this.from_index,
      //     dimension_id: (idt?.biz_tag_arr ?? []).map((it) => it.dimension_id).join(','),
      //     ab_test: idt.layerid_expid,
      //     match_id: idt.match_id
      //   }
      // })
      // trackEvent('AddShowcasePopup', 'Click', 'Verlfy', `${idOpt.join(',')}`)
      reportWxEvent('add_window')
      const ids = this.dataList |> filter((n) => n.show) |> pluck('access_id')
      if (ids.length === 0) {
        uni.showToast({
          title: '请选择抖音号',
          icon: 'none'
        })
        return
      }
      this.loadingButton = true
      try {
        const match_id_list = this.goodsList.map((it) => it?.match_id)
        let match_id_string = match_id_list.filter((n) => n).join(',')
        const params = {
          products: this.product_list,
          nedd_hide: true,
          access_ids: ids,
          add_source: this.isFromInvestment ? this.isFromInvestment : this.computedAddSource,
          cmm_userid: +this.cmm_userid,
          from_index: this.from_index,
          match_id: match_id_string
        }
        const {
          data: { data, errCode, errMsg }
        } = await addMoreStoreWithMoreAuthorV2(params, () => {
          this.drawFinishOpera()
        })
        this.burialPoint(data?.add_fail ?? [], data?.add_fail_v2 ?? [])
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        const authList = clone(this.dataList)
        this.onlyCloseModel()
        const failList = data?.add_fail_v2 ?? []
        if (failList.length > 0) {
          this.$refs.addShowcaseResultPopV2Ref.open(data, authList, ids)
        } else {
          const isOpenDialog = await this.$refs.autoHighPopupRef.onOpen()
          if (!isOpenDialog) {
            this.$refs.addShowcaseResultPopV2Ref.open(data, authList, ids)
          }
        }
        let l = {}
        if (this.isRequestVisted) {
          const authorIds = this.dataList |> filter((n) => n.show) |> pluck('author_id') |> join(',')
          recordVisited({
            related_type: 1,
            action: 2,
            author_id: authorIds.toString(),
            related_id: this.product_list[0].product_id.toString(),
            related_help_id: this.pallet_id.toString(),
            media_user_id: Number(this.dataInfo.media_user_id)
          })
        }
        this.$emit('success', l, ids, data.add_fail_v2 === null, this.goodsList)
      } catch (e) {
        console.log(e)
      } finally {
        this.loadingButton = false
      }
    },
    // 蝉选抽奖选品完成返回
    drawFinishOpera() {
      this.$refs.taskFinishPopup.onOpen(() => {
        let routes = getCurrentPages()
        const lotteryRouteIndex = routes.findIndex((it) => it.route === 'pages_activity/lottery/index')
        console.log('lotteryRouteIndex', lotteryRouteIndex)
        if (lotteryRouteIndex !== -1) {
          uni.navigateBack({
            delta: routes.length - 1 - lotteryRouteIndex
          })
        } else {
          uni.navigateTo({
            url: '/pages_activity/lottery/index'
          })
        }
      })
    },
    // 添加橱窗成功埋点
    burialPoint(add_fail = [], add_fail_list = []) {
      try {
        const trackValue = []
        for (const key in add_fail) {
          const result = `${key}:${add_fail[key] ? add_fail[key][0].error_msg : '添加成功'}`
          trackValue.push(result)
        }
        const authorIds = this.dataList |> filter((n) => n.show) |> pluck('author_id') |> join(',')
        trackEvent(
          this.from_index == FROMINDEX_HOME || this.from_index == FROM_INDEX_NEW_HOME ? '为你推荐' : '商品详情',
          '点击',
          '添加橱窗结果',
          JSON.stringify(trackValue),
          {
            product_info: {
              product_id: this.product_list[0].product_id,
              activity_id: this.dataInfo.activity_id,
              match_id: this.dataInfo.match_id,
              ab_test: this.dataInfo.layerid_expid,
              from_index: this.from_index,
              index: this.index
            },
            addShowcase_author_id: authorIds
          }
        )
        // 添加橱窗完成新埋点
        const failIdList = add_fail_list.map((item) => item.product_id_enc)
        const successFailList = this.goodsList.map((item) => {
          return {
            refer_url: lastPageRoute(),
            resource: this.from_index,
            product_id: item.product_id,
            match_id: item.match_id,
            ab_test: item.layerid_expid,
            dimension_id: (item?.biz_tag_arr ?? []).map((it) => it.dimension_id).join(','),
            result: failIdList.includes(item.product_id) ? 'False' : 'True'
          }
        })
        const toStringList = successFailList.map((item) => JSON.stringify(item))
        trackEvent('AddShowcasePopup', 'Click', 'Verlfy', `${toStringList.join(',')}`)
      } catch (e) {
        console.log(e)
      }
    },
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
        } = await authList({ all: true, sort_column: 'auth_type' }, false)
        if (errCode != 0) {
          showToast(errMsg)
          return
        }
        const { list, total } = data
        let mapIndexed = addIndex(map)
        this.dataList =
          list
          |> filter((n) => n.access_id !== 0 && n.access_id !== '' && n.author_id !== '')
          |> mapIndexed((item, index) => {
            item.show = index === 0
            return item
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
        item.access_id === 0 ||
        item.access_id === '' ||
        (!item.show && this.checkboxValue.length >= MAXIMUM_DK_QUANTITY)
      )
    },
    updataLength() {
      this.$refs?.addShowcaseResultPopV2Ref?.updataLength()
    }
  }
}
</script>

<style lang="scss" scoped>
.no-dy-div {
  .add-dy-btn {
    width: 654rpx;
    height: 88rpx;
    background: #ff5628;
    border-radius: 50rpx;
  }

  .bottom-box {
    width: 80%;
    padding: 32rpx;
    margin-top: 48rpx;
    background: #f7f8fa;
    border-radius: 16rpx;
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

.image-close {
  position: absolute;
  top: 32rpx;
  right: 32rpx;
  width: 48rpx;
  height: 48rpx;
  background: url('~@cdn?61465eb4821f') no-repeat;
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
    width: 100%;
    height: 84rpx;
    background: #ff5628;
    border-radius: 50rpx;
  }
}

.loading-container {
  min-height: 600rpx;
  padding: 40rpx 32rpx;
}

::v-deep .u-btn {
  padding: 0;
  border-radius: 50rpx 0 0 50rpx !important;
}
</style>
