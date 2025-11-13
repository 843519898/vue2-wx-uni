<template>
  <view>
    <u-popup :show="show" :round="16" mode="bottom" :safe-area-inset-bottom="true" @close="onClose">
      <template v-if="!loading && dataList.length === 0">
        <div class="flex flex-direction-column align-items-center no-dy-div mb90">
          <img src="@cdn?c59bc627bd24" class="mt50" style="width: 288rpx; height: 286rpx" />
          <div class="c999 fs28 mt26">无法直接参加</div>
          <div class="c999 fs28">请先点击按钮添加抖音号授权</div>
          <div class="add-dy-btn flex justify-content-center align-items-center mt50 mb70" @click="addUser">
            <span class="cfff font-weight-600 fs34">添加抖音号</span>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="has-dy-div">
          <div class="c333 fs34 font-weight-600 mt36 text-align-center">选择授权账号</div>
          <div class="flex-1 mt54 mb30 flex justify-content-space-between align-items-center pl32 pr32">
            <div
              class="add-dy-btn flex justify-content-center align-items-center cff7752 fs24 font-weight-600"
              @click="addUser"
            >
              新增抖音号
            </div>
            <span class="c999 fs24">请选择一个抖音号授权</span>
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
                      <div class="fs32 c333">{{ item.info.nickname }}</div>
                      <div class="fs24 c999">粉丝数：{{ item.info.total_fans_cnt }}</div>
                    </div>
                  </view>
                  <div v-if="item.info.type === 3" class="min-w-100 text-right flex-center fs24">
                    <div class="c999">授权过期，</div>
                    <div class="cff5628 flex-center" @click="addUser">
                      <span>点击授权</span>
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
              <span class="relative" style="top: -2rpx">确认添加</span>
            </button>
          </view>
        </div>
      </template>
      <view class="image-close" @click="onClose"></view>
      <auth-dou-popup ref="authDouPopup" :parent-page="ADDSHOWCASEDOU" @success="onSuccess" />
    </u-popup>
    <task-finish-popup ref="taskFinishPopup" />
  </view>
</template>

<script>
import { authList } from '@/services/module/dou'
import { addIndex, filter, join, map, pluck } from 'ramda'
import { mapAddSource, SOURCE_COPY_LINK, SOURCE_PC_VIDEO_CLIP_SHOWCASE_ADD } from '@/utils/const/add-source'
import { trackEvent } from '@/common/event'
import { getCommonNewUc } from '@/services/module/product'
import { getProductChain } from '@/services/module/instool/goods'
import { myCache } from '@/utils/storage'
import { ADDSHOWCASEDOU } from '@/utils/const/parent-page'
import { FROM_INDEX_NEW_HOME, FROMINDEX_HOME } from '@/utils/const/from-index'
import TaskFinishPopup from '@/components/lottery/task-finish-popup.vue'
import { lastPageRoute, showToast } from '@/utils/tools'
import { it } from 'partial-application.macro'
import { partnershipPlanApply } from '@/services/module/activity'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'

const MAXIMUM_DK_QUANTITY = 10
export default {
  name: 'AddDyDialog',
  components: { TaskFinishPopup, AuthDouPopup },
  props: {
    source: {
      type: String,
      default: 'cx'
    },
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
      goodsList: []
    }
  },
  computed: {
    computedAddSource() {
      if (this.issuing_position) {
        return mapAddSource[this.issuing_position]
      }
      if (this.fromPage == 'clip_video_goods') {
        return SOURCE_PC_VIDEO_CLIP_SHOWCASE_ADD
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
    async onCopyFromInStool() {
      try {
        const {
          data: { data, code, errMsg }
        } = await getProductChain({
          product_id: this.dataInfo.product_id,
          from_index: this.fromIndex,
          issuing_position: this.issuing_position
        })
        console.log('res', data)
        if (code === 0) {
          uni.setClipboardData({
            data,
            success: function () {
              uni.showToast({
                title: '复制成功',
                icon: 'none'
              })
            },
            fail: function () {
              uni.showToast({
                title: '复制失败',
                icon: 'none'
              })
            }
          })
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none',
            duration: 3000
          })
        }
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: e,
          icon: 'error'
        })
      }
    },
    async onCopy() {
      if (this.from_instool) {
        await this.onCopyFromInStool()
        return
      }
      console.log('复制链接', this.dataInfo)
      const obj = {
        product_id: this.dataInfo.product_id,
        add_source: SOURCE_COPY_LINK,
        user_id: myCache('user_id') ? myCache('user_id') - 0 : '',
        from_index: this.fromIndex + ''
      }
      const {
        data: { data, errCode, errMsg }
      } = await getCommonNewUc(obj)
      if (errCode === 0) {
        uni.setClipboardData({
          data: data?.product_url,
          success: function () {
            uni.showToast({
              title: '复制成功',
              icon: 'none'
            })
          }
        })
      } else {
        uni.showToast({
          title: errMsg,
          icon: 'none',
          duration: 3000
        })
      }
    },
    onOpen() {
      if (this.show) return
      uni.hideTabBar()
      this.getData()
      this.show = true
    },
    onClose() {
      this.index = 0
      this.product_list = []
      this.dataList = []
      this.dataInfo = {}
      uni.showTabBar()
      this.show = false
    },
    onlyCloseModel() {
      this.show = false
    },
    onClickRadio(item) {
      if (this.loading) return
      if (item.access_id === 0 || item.access_id === '') return
      let ids = this.dataList |> filter((n) => n.show) |> pluck('access_id')
      if (item.show) {
        item.show = false
      } else {
        this.dataList.forEach((e) => {
          e.show = false
        })
        item.show = true
      }
    },
    addUser() {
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
      const ids = this.dataList |> filter((n) => n.show) |> pluck('author_id')
      console.log(this.dataList)
      console.log('ids', ids)
      if (ids.length === 0) {
        uni.showToast({
          title: '请选择抖音号',
          icon: 'none'
        })
        return
      }
      this.loadingButton = true
      try {
        const {
          data: { code, msg }
        } = await partnershipPlanApply({
          author_id: ids[0],
          source: this.source
        })
        if (code === 0) {
          showToast('报名成功')
          this.$emit('applyDone')
        } else {
          showToast(msg)
          this.$emit('refresh')
        }
        this.onClose()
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
            match_id: item.product_id,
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
    }
  }
}
</script>

<style lang="scss" scoped>
.no-dy-div {
  .add-dy-btn {
    width: 476rpx;
    height: 84rpx;
    background: #ff5628;
    border-radius: 50rpx;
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
  width: 690rpx;
  height: 2rpx;
  background: #f1f1f1;
}

.image-close {
  position: absolute;
  top: 44rpx;
  right: 30rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?3eb268b51a9d') no-repeat;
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
    width: 476rpx;
    height: 84rpx;
    background: #ff5628;
    border-radius: 50rpx;
  }
}

::v-deep .u-btn {
  padding: 0;
  border-radius: 50rpx 0 0 50rpx !important;
}
</style>
