<template>
  <div class="douyin-detail-pages fs28 c333">
    <u-navbar placeholder title="账号详情" title-style="{ 'font-weight': 'bold' }" @leftClick="backLastPage">
      <div slot="left" class="flex align-items-center">
        <img src="@cdn?35cb637532b3" class="w-17 h-30" alt="" />
        <img src="@cdn?cea7fa0152f9" class="w-90 h-36 ml-26" />
      </div>
    </u-navbar>
    <scroll-view
      scroll-y
      :style="{
        height: totalHeight + 'px'
      }"
      @touchmove.stop.prevent
    >
      <!-- 基础信息 -->
      <div class="bg-white p-24">
        <div class="flex">
          <cmm-image
            :src="detailInfo.author_avatar"
            width="132rpx"
            height="132rpx"
            border-radius="200rpx"
            class="shrink-0"
          />
          <div class="flex-1 flex flex-col justify-between ml-16">
            <div class="flex items-center">
              <div class="text-28 font-500 text-#1D2129 ellipsis-1">{{ detailInfo.author_name }}</div>
              <img :src="levalUrl(detailInfo.jx_level)" class="w-56 h-28 ml-8" />
            </div>
            <div class="flex items-center text-20">
              <div class="text-#86909C">抖音号：</div>
              <div class="text-#4E5969 ml-4">{{ detailInfo.author_short_id }}</div>
              <img
                src="@cdn?eaa2e8cc43ec"
                class="w-24 h-24 ml-4"
                alt=""
                @click="onCopyText(detailInfo.author_short_id)"
              />
            </div>
            <div class="flex items-center text-20">
              <div class="text-#86909C">抖音UID：</div>
              <div class="text-#4E5969 ml-4">{{ detailInfo.author_id }}</div>
              <img
                src="@cdn?eaa2e8cc43ec"
                class="w-24 h-24 ml-4"
                alt=""
                @click="onCopyText(detailInfo.author_id)"
              />
            </div>
          </div>
        </div>
        <div class="mt-24 p-16 bg-#F7F8FA rounded-24 flex justify-between">
          <div v-for="(item, index) in basicInfoList" :key="index" class="flex-1 flex flex-center flex-col">
            <div class="text-20 text-#86909C">{{ item.title }}</div>
            <div class="text-28 font-500 text-#1D2129 leading-48">{{ item.value }}</div>
          </div>
        </div>
      </div>

      <!-- 橱窗信息 -->
      <div class="mt-32 px-24">
        <div class="bg-white rounded-24 p-24">
          <div class="flex items-center justify-between">
            <div class="text-28 font-600 text-#1D2129">橱窗管理</div>
            <div class="flex-center text-24 text-#86909C" @click="goStorePage()">
              <span>查看更多</span>
              <img src="@cdn?d2c846a313ff" class="w-28 h-28 ml-4" alt="" />
            </div>
          </div>
          <div v-if="storeList.length === 0" class="w-full flex-center bg-white">
            <div v-if="storeLoading">
              <u-loading-icon></u-loading-icon>
            </div>
            <div v-else class="flex-center flex-col mt-20 mb-24">
              <img src="@cdn?0b48aff7391c" class="w-200 h-173" alt="" />
              <span class="text-24 text-#86909C mt-8">恭喜！橱窗商品均为最高佣</span>
            </div>
          </div>
          <div v-else>
            <div class="store-tip px-16 pt-24 pb-12 mt-2">
              <div class="flex justify-between items-center">
                <div class="text-24 text-#4E5969">
                  <span class="font-500 text-28 text-#FF5628 mr-4">{{ moreIncomeInfo.can_change_cx_count }}</span>
                  个商品可升级，预计赚
                  <span class="font-500 text-28 text-#FF5628 ml-4"
                    >¥{{ formatBigNumber(moreIncomeInfo.total_increase_commission) }}</span
                  >
                </div>
                <div
                  class="px-20 py-4 rounded-80 text-24 font-500 text-white bg-gradient-to-l from-[#FF306E] from-11.76% to-[#FF7C91] to-90.44%"
                  @click.stop="handleGrowUpCommision"
                >
                  <div class="leading-40">一键升级</div>
                </div>
              </div>
            </div>
            <div
              v-for="(item, index) in storeList"
              :key="index"
              :class="[index > 0 ? 'mt-32' : 'mt-24']"
              @click="goToDetail(item)"
            >
              <div class="flex">
                <cmm-image
                  :src="item.cover"
                  width="140rpx"
                  height="140rpx"
                  border-radius="16rpx"
                  class="shrink-0"
                />
                <div class="flex-1 flex flex-col justify-between ml-16">
                  <div class="text-28 font-500 text-#1D2129 ellipsis-2">{{ item.title }}</div>
                  <div class="flex justify-between text-24">
                    <div class="text-#4E5969">¥{{ item.price / 100 }}</div>
                    <div class="flex-center text-20 text-#86909C">
                      30天销量
                      <span class="ml-6">{{ item.day30_order_num }} </span>
                      <img src="@cdn?e5184f06c452" class="w-24 h-24 ml-6" alt="" />
                    </div>
                  </div>
                </div>
              </div>
              <div class="flex justify-end mt-16 relative">
                <div class="current-ratio">
                  当前<span class="text-24 font-600 ml-4">{{ item.cos_ratio }}%</span>
                </div>
                <div
                  class="store-up-income w-356 h-80 flex-center flex-col"
                  @click.stop="handleGrowUpCommision(false, item)"
                >
                  <div class="text-20 text-#1D2129 font-500 mr-80">蝉选保障</div>
                  <div class="text-#FF5628 font-600 mr-80 mt-8 leading-28">
                    <span class="text-28">{{ item.activity_cos_ratio }}<span class="text-20">%</span></span>
                    <span class="text-20 ml-16"
                      >¥<span class="text-28">{{ item.more_income }}</span></span
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 近30天出单数据  -->
      <div class="mt-16 px-24">
        <div class="bg-white rounded-24 p-24">
          <div class="flex items-center justify-between">
            <div class="text-28 font-600 text-#1D2129">近30天出单数据</div>
            <div class="flex-center text-24 text-#86909C" @click="goAccountPage()">
              <span>查看更多</span>
              <img src="@cdn?d2c846a313ff" class="w-28 h-28 ml-4" alt="" />
            </div>
          </div>

          <div class="mt-24 p-[16rpx] bg-#F7F8FA rounded-24 flex justify-between">
            <div v-for="(item, index) in basicInfoList" :key="index" class="flex-1 flex flex-center flex-col">
              <div class="text-20 text-#86909C">{{ item.title }}</div>
              <div class="text-24 font-500 text-#1D2129 leading-48">{{ item.value }}</div>
            </div>
          </div>

          <detail-sales-trend :data="saleTrend" date-type="日" />
        </div>
      </div>

      <!-- 运营信息 -->
      <div class="flex flex-col py-24 mt-16 mx-24 pl-24 bg-white rounded-24">
        <div class="text-#1D2129 text-32 font-500 mb-20">运营信息</div>
        <div class="flex items-center justify-between py-24" style="border-bottom: 1rpx solid #ebedf0">
          <span class="text-#1D2129 text-28 line-height-52">运营人</span>
          <div class="flex items-center mr-24" @click="onChangeOperater">
            <span class="c86909C text-28 font-400 mr-4">{{ detailInfo.member_name }}</span>
            <u-icon name="arrow-right" size="16" color="#C9CDD4"></u-icon>
          </div>
        </div>
        <div
          class="flex items-center justify-between py-24"
          style="border-bottom: 1rpx solid #ebedf0"
          @click="onUpdateTag"
        >
          <span class="text-#1D2129 text-28 line-height-52">标签</span>
          <div class="flex items-center mr-24">
            <u-tag
              v-for="(item, index) in sliceTagList"
              :key="item.unique_id"
              :text="item.name"
              size="mini"
              plain
              plain-fill
              :bg-color="getTypeByIndex(index, 'bg')"
              :color="getTypeByIndex(index, 'text')"
              @click="onUpdateTag"
            ></u-tag>
            <div v-if="detailInfo.tag && detailInfo.tag.length > 3">
              <span class="mt-20 c86909C ml-8">...</span>
            </div>
            <u-icon name="arrow-right" size="16" color="#C9CDD4"></u-icon>
          </div>
        </div>
        <div class="flex items-center justify-between pt-24" @click="onUpdateRemark">
          <span class="text-#1D2129 text-28 line-height-52">备注</span>
          <div class="flex items-center mr-24">
            <span class="c86909C text-28 font-400 mr-4">{{ detailInfo.remark }}</span>
            <u-icon name="arrow-right" size="16" color="#C9CDD4"></u-icon>
          </div>
        </div>
      </div>

      <!-- 占位信息，解决真机上滚动无法到底部问题 -->
      <div class="w-full" :style="{ height: `${footerBtnHeight}px` }"></div>
    </scroll-view>
    <view class="pages-foot pt18 safe-area-padding flex justify-between px-24">
      <view class="footer-btn mb18 delete-btn" @click="onDeleteAccount">
        <span>删除</span>
      </view>
      <view class="footer-btn add-btn mb18" @click="showUpdatePopup = true">
        <span>更新账号信息</span>
      </view>
    </view>

    <u-modal
      :show="douPopup"
      width="540rpx"
      round="24rpx"
      :async-close="true"
      title="确定删除吗？"
      :show-cancel-button="true"
      confirm-color="#FF5628"
      cancel-color="#86909C"
      @confirm="onDelDou"
      @cancel="douPopup = false"
    >
      <div slot="default" class="text-align-center fs28 c4E5969 line-height-44">
        删除后将无法抓取该抖音账号的新订单
      </div>
    </u-modal>
    <AuthDouPopup ref="authDouPopup" :parent-page="MINEADDDOU" @success="onSuccess" />
    <u-picker
      :show="showPickOperater"
      close-on-click-overlay
      title="修改运营人"
      cancel-color="#86909C"
      confirm-color="#FF5628"
      key-name="name"
      :default-index="defaultMemberIndex"
      :columns="memberList"
      @cancel="showPickOperater = false"
      @close="showPickOperater = false"
      @confirm="onConfirmPick"
    ></u-picker>
    <!-- 修改标签 -->
    <u-popup
      :show="showTagPopup"
      mode="bottom"
      round="24rpx"
      bg-color="#F2F3F5"
      closeable
      safe-area-inset-bottom
      @close="showTagPopup = false"
    >
      <scroll-view class="flex flex-col h-640" scroll-y>
        <div class="py-24 text-32 font-500 c000 line-height-50 text-center">选择标签</div>
        <div class="flex items-center flex-wrap px-24">
          <template v-if="tagList.length > 0">
            <div
              v-for="item in tagList"
              :key="item.unique_id"
              class="rounded-40 border-1 border-style-solid text-28 flex items-center justify-center mr-16 px-32 p-8 mb-16"
              :class="
                tagActive.includes(item.unique_id)
                  ? 'border-#FF5628 cFF5628 bg-#FFEDE8'
                  : 'border-#ffffff text-#1D2129 bg-#ffffff'
              "
              @click="onClickTag(item)"
            >
              {{ item.name }}
            </div>
          </template>
          <div v-else class="flex justify-center items-center w-full">
            <no-data-com title="暂无可选择的标签" padding-top="0rpx"></no-data-com>
          </div>
        </div>
      </scroll-view>
      <div v-if="tagList.length > 0" class="flex justify-center pb-20">
        <view class="footer-btn add-btn mx-40 w-full!" @click="onConfirmTag">确定</view>
      </div>
    </u-popup>
    <!-- 修改备注 -->
    <u-popup
      :show="showRemarkPopup"
      mode="bottom"
      round="24rpx"
      bg-color="#F2F3F5"
      closeable
      @close="showRemarkPopup = false"
    >
      <div class="flex flex-col h-700">
        <div class="py-24 text-32 font-500 c000 line-height-50 text-center">修改备注</div>
        <div class="mx-24 bg-white rounded-24">
          <u--textarea
            v-model="remarkText"
            placeholder="请输入备注，20字内"
            maxlength="20"
            height="286rpx"
            border="none"
            count
            placeholder-style="color: #86909C;font-size:28rpx;font-weight: 400;"
            :cursor-spacing="140"
          ></u--textarea>
        </div>
      </div>
      <div class="flex justify-center pb-20">
        <view class="footer-btn add-btn mx-40 w-full!" @click="onConfirmRemark">确定</view>
      </div>
    </u-popup>
    <u-modal
      :show="showUpdatePopup"
      width="540rpx"
      round="24rpx"
      :async-close="true"
      title="更新信息"
      :show-cancel-button="true"
      confirm-color="#FF5628"
      cancel-color="#86909C"
      @confirm="onUpdateInfo"
      @cancel="showUpdatePopup = false"
    >
      <div slot="default" class="text-align-center fs28 c4E5969 line-height-44">
        确定更新基础信息（头像、昵称等）吗？
      </div>
    </u-modal>
    <close-comfire-popup ref="closeComfirePopupRef" @needRefresh="getStoreList()"></close-comfire-popup>
    <AutoUpgradeCommissionPopup ref="autoUpgradeCommissionPopupRef" />
  </div>
</template>

<script>
import {
  deleteDouyinItem,
  getDyOperatorList,
  getDyTagList,
  updateDouyinItem,
  getDouyinDetail,
  updateDouyinBaseInfo
} from '@/services/module/dou'
import { cmmRoutes } from '@/routes'
import { lastNDay } from '@/utils/date'
import { formatBigNumber } from '@/utils/tools'
import { MINEADDDOU } from '@/utils/const/parent-page'
import { FROM_INDEX_INCOME } from '@/utils/const/from-index'
import { getOrderTeamRevenueAnalysis } from '@/services/module/team-view.js'
import { SOURCE_MINIPROGRAM_SHOWCASE_REPLACE } from '@/utils/const/add-source'
import { getStoreMergeList, addStoreChangeAuthorV3 } from '@/services/module/store.js'

import AuthDouPopup from '@/components/common/auth-dou-popup'
import DetailSalesTrend from './components/detail-sales-trend'
import CloseComfirePopup from '@/pagesA/displayWindow/cpns/close-comfire-popup.vue'
import AutoUpgradeCommissionPopup from '@/pages/index/components/auto-upgrade-commission-popup.vue'

export default {
  components: { AuthDouPopup, DetailSalesTrend, CloseComfirePopup, AutoUpgradeCommissionPopup },
  data() {
    return {
      MINEADDDOU,
      douPopup: false,
      footerBtnHeight: 0,
      showUpdateAction: false,
      detailInfo: {},
      showPickOperater: false,
      memberList: [[]],
      tagList: [],
      showTagPopup: false,
      tagActive: [],
      showRemarkPopup: false,
      remarkText: '',
      scrollHeight: 0,
      defaultMemberIndex: [0],
      updateForm: {
        tag_unique_id: [],
        remark: '',
        update_type: '',
        unique_id: '',
        member_unique_id: ''
      },
      showUpdatePopup: false,
      basicInfoList: [],
      storeList: [],
      moreIncomeInfo: {},
      saleTrend: [],
      overviewInfo: {},
      storeLoading: false
    }
  },
  computed: {
    totalHeight() {
      return this.scrollHeight - this.footerBtnHeight
    },
    authText() {
      return this.detailInfo.empower_type === 1 ? '授权成功' : '授权过期, 去授权'
    },
    authBackground() {
      if (this.detailInfo.empower_type === 1) {
        return 'linear-gradient(90deg, #e4f9f3 0%, rgba(228, 249, 243, 0) 100%)'
      }
      return 'linear-gradient(90deg, #FFECEC 0%, rgba(255, 236, 236, 0.00) 100%)'
    },
    sliceTagList() {
      if (!this.detailInfo.tag || this.detailInfo.tag.length === 0) {
        return []
      }
      return this.detailInfo.tag.slice(0, 3)
    }
  },
  async onLoad(options) {
    await this.getMemberOptions()
    await this.getTagOptions()
    this.detailInfo = options
    await this.getDouyinDetailData()
    this.getStoreList()
    this.getEarningData()

    const that = this
    uni.getSystemInfo({
      success: function (res) {
        // 计算可滚动高度
        that.scrollHeight = res.windowHeight
      }
    })
    this.calcHeight('footerBtnHeight', '.pages-foot')
  },
  methods: {
    formatBigNumber,
    getTypeByIndex(index, type = 'bg') {
      const types = type === 'bg' ? ['#FFF1E5', '#EEECFF', '#E7F4FF'] : ['#FF8214', '#7752FF', '#1F96FF']
      return types[index % 3]
    },
    async getDouyinDetailData() {
      const {
        data: { errCode, errMsg, data }
      } = await getDouyinDetail({ tiktok_unique_id: this.detailInfo.unique_id })
      if (errCode != 0) {
        uni.showToast({
          title: errMsg,
          icon: 'error'
        })
        return
      }
      this.detailInfo = {
        ...data
      }
      this.basicInfoList = [
        {
          title: '粉丝数',
          value: formatBigNumber(data.follow_count)
        },
        {
          title: '视频总数',
          value: formatBigNumber(data.aweme_count)
        },
        {
          title: '口碑分',
          value: data.opinions_score
        }
      ]
      if (this.detailInfo.member_unique_id) {
        this.defaultMemberIndex = [
          this.memberList[0].findIndex((i) => i.unique_id === this.detailInfo.member_unique_id)
        ]
      }
      if (this.detailInfo.tag && this.detailInfo.tag.length > 0) {
        this.tagActive = this.detailInfo.tag.map((i) => i.unique_id)
      }
    },
    async getMemberOptions() {
      const {
        data: { errCode, errMsg, data }
      } = await getDyOperatorList()
      if (errCode != 0) {
        uni.showToast({
          title: errMsg,
          icon: 'error'
        })
        return
      }
      this.memberList = [data]
    },
    async getTagOptions() {
      const {
        data: { errCode, errMsg, data }
      } = await getDyTagList()
      if (errCode != 0) {
        uni.showToast({
          title: errMsg,
          icon: 'error'
        })
        return
      }
      this.tagList = data
    },
    /**
     * 橱窗相关
     */
    async getStoreList() {
      try {
        this.storeLoading = true
        const {
          data: { data, errCode, errMsg }
        } = await getStoreMergeList({
          access_id: [this.detailInfo.access_id],
          sort_column: 'cos_diff',
          order_by: 'desc',
          page: 1,
          size: 3
        })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.storeList = data.list.filter((i) => i.activity_cos_ratio > 0)
        this.moreIncomeInfo = data.extend
      } catch (e) {
        console.log(e)
      } finally {
        this.storeLoading = false
      }
    },
    /**
     * 一键换高佣
     */
    async handleGrowUpCommision(all = true, productInfo) {
      try {
        uni.showLoading({
          title: '替换中'
        })
        let params = {
          add_source: SOURCE_MINIPROGRAM_SHOWCASE_REPLACE,
          from_index: '',
          ...(all
            ? { all: true, access_ids: [this.detailInfo.access_id] }
            : {
                products: [
                  {
                    access_ids: [this.detailInfo.access_id],
                    cx_activity_url: productInfo.cx_activity_url,
                    product_id: productInfo.product_id
                  }
                ]
              })
        }
        const {
          data: { data, errCode, errMsg }
        } = await addStoreChangeAuthorV3(params)
        if (errCode !== 0) {
          if (errCode === 41005) {
            this.$refs.closeComfirePopupRef.onOpen(data?.targeted_cos_num, true, params)
          } else {
            uni.showToast({
              title: msg,
              icon: 'none'
            })
          }
        } else {
          if (all) {
            uni.showToast({
              title: data?.add_fail_v2.length > 0 ? `${data?.add_fail_v2.length}个商品失败` : '一键升级成功',
              icon: 'none'
            })
          } else {
            this.$refs?.autoUpgradeCommissionPopupRef.open()
          }
          this.getStoreList()
        }
      } catch (error) {
        console.log(error)
      } finally {
        uni.hideLoading()
      }
    },
    /**
     * 出单数据
     */
    async getEarningData() {
      try {
        const [start_date, end_date] = lastNDay(30, true, false)
        const {
          data: { data, code }
        } = await getOrderTeamRevenueAnalysis({
          start_date,
          end_date,
          page: 1,
          page_size: 20,
          filter_list: [
            {
              field_name: 'author_id',
              field_value: this.detailInfo.author_id
            }
          ]
        })
        if (code === 0) {
          // 销售趋势
          this.saleTrend = data?.trend ?? []
          this.overviewInfo = data?.overview ?? {}
        }
      } catch (error) {
        console.error(error)
      }
    },
    calcHeight(key, className) {
      const query = uni.createSelectorQuery().in(this)
      query
        .select(className)
        .boundingClientRect((data) => {
          if (data) {
            this[key] = data.height // 获取节点高度
          }
        })
        .exec()
    },
    onDeleteAccount() {
      this.douPopup = true
    },
    // 更新账号信息
    async onUpdateInfo() {
      try {
        const { unique_id } = this.detailInfo
        const {
          data: { errCode, errMsg }
        } = await updateDouyinBaseInfo({ tiktok_unique_id: unique_id })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '操作成功，请稍后刷新查看',
          icon: 'none'
        })
        this.showUpdatePopup = false
      } catch (e) {
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      }
    },
    async onDelDou() {
      try {
        const { unique_id } = this.detailInfo
        const {
          data: { errCode, errMsg }
        } = await deleteDouyinItem({ tiktok_unique_id: unique_id })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'error'
          })
          return
        }
        uni.showToast({
          title: '操作成功',
          icon: 'success'
        })
        // 返回上一页 抖音号列表
        const eventChannel = this.getOpenerEventChannel()
        eventChannel.emit('onRefresh')
        uni.navigateBack()
      } catch (e) {
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        this.douPopup = false
      }
    },
    onCopyText(text) {
      try {
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path: 'pages/copy/index?link=' + encodeURIComponent(text),
          envVersion: require('@/../get-version-env')(),
          success() {
            uni.showToast({
              title: '复制成功',
              icon: 'none'
            })
          }
        })
      } catch (error) {
        uni.showToast({
          title: '复制失败',
          icon: 'none'
        })
      }
    },
    goToDetail({ product_id, cover }) {
      cmmRoutes.nav2_goods_detail(
        {
          product_id,
          from_index: FROM_INDEX_INCOME
        },
        {
          cover: cover ?? ''
        }
      )
    },
    goToAuth() {
      if (this.detailInfo.empower_type === 1) return
      this.$refs.authDouPopup.onOpen()
    },
    onSuccess(author_id) {
      // 更新信息
      this.getDouyinDetailData()
    },
    onChangeOperater() {
      this.showPickOperater = true
    },
    onConfirmTag() {
      // if (this.tagActive.length === 0) {
      //   uni.showToast({
      //     title: '请选择标签',
      //     icon: 'none'
      //   })
      //   return
      // }
      this.showTagPopup = false
      this.hanldeUpdateDouyinInfo({
        update_type: 'tag',
        tag_unique_id: this.tagActive
      })
    },
    onConfirmRemark() {
      this.showRemarkPopup = false
      this.hanldeUpdateDouyinInfo({
        update_type: 'remark',
        remark: this.remarkText
      })
    },
    onConfirmPick({ indexs, value }) {
      this.showPickOperater = false
      if (indexs.length === 0) {
        return
      }
      if (value.length > 0 && value[0]) {
        const { unique_id, name } = value[0]
        if (unique_id === this.detailInfo.member_unique_id) {
          return
        }
        this.hanldeUpdateDouyinInfo({
          update_type: 'member',
          member_unique_id: unique_id,
          member_name: name
        })
      }
    },
    async hanldeUpdateDouyinInfo(info = {}) {
      this.updateForm = {
        unique_id: this.detailInfo.unique_id,
        tag_unique_id: this.tagActive,
        remark: this.remarkText,
        ...info
      }

      const {
        data: { errCode, errMsg }
      } = await updateDouyinItem(this.updateForm)
      if (errCode != 0) {
        uni.showToast({
          title: errMsg,
          icon: 'error'
        })
        return
      }
      uni.showToast({
        title: '操作成功',
        icon: 'success'
      })
      // 返回上一页 抖音号列表
      const eventChannel = this.getOpenerEventChannel()
      eventChannel.emit('onRefresh')
      uni.navigateBack()
    },
    onClickTag(item) {
      if (this.tagActive.includes(item.unique_id)) {
        this.tagActive = this.tagActive.filter((i) => i !== item.unique_id)
      } else {
        this.tagActive.push(item.unique_id)
      }
    },
    onUpdateRemark() {
      this.remarkText = this.detailInfo.remark
      this.showRemarkPopup = true
    },
    onUpdateTag() {
      this.tagActive = this.detailInfo.tag.map((i) => i.unique_id)
      this.showTagPopup = true
    },
    levalUrl(jx_leval) {
      const mapUrlField = {
        O: require('@cdn?7974a54e4b91'),
        1: require('@cdn?578feb8df719'),
        2: require('@cdn?acc338bb74c2'),
        3: require('@cdn?004d29fff367'),
        4: require('@cdn?1f5196b3611b'),
        5: require('@cdn?78fd46606ac7'),
        6: require('@cdn?e9cf2eb98976'),
        7: require('@cdn?58e1e06ddd96')
      }
      return mapUrlField[jx_leval] || require('@cdn?7974a54e4b91')
    },
    goStorePage() {
      uni.navigateTo({ url: '/pagesA/displayWindow/newIndex?isAllSelectGoods=true' })
    },
    goAccountPage() {
      const [start_date, end_date] = lastNDay(30, true, false)
      uni.navigateTo({
        url: `/pagesB/earnings/earnings-details?detailtype=account&id=${this.detailInfo.author_id}&start_date=${start_date}&end_date=${end_date}`
      })
    },
    backLastPage() {
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped>
.douyin-detail-pages {
  width: 100vw;
  background-color: #f2f3f5;

  ::v-deep {
    .u-modal__title {
      font-size: 36rpx;
      font-weight: 500;
      line-height: 50rpx;
      color: #1d2129;
    }

    .u-modal__content {
      padding: 24rpx 24rpx 48rpx !important;
    }

    .u-action-sheet__cancel-text {
      color: #86909c;
    }

    .u-toolbar__title {
      color: #1d2129;
    }

    .u-popup__content {
      border-top-right-radius: 32rpx;
      border-top-left-radius: 32rpx;
    }

    .u-textarea {
      padding: 24rpx;
      margin: 24rpx;
      background-color: #f7f8fa;
      border-radius: 24rpx;
    }

    .u-textarea__field {
      font-size: 28rpx;
    }

    .u-textarea__count {
      font-size: 28rpx;
      font-weight: 400;
      color: #86909c;
      background-color: #f7f8fa !important;
    }

    .u-tag {
      height: 36rpx !important;
      margin-right: 8rpx !important;
      font-size: 22rpx !important;
      border: none !important;
    }
  }

  .store-tip {
    background: url('~@cdn?5319ccc69527') no-repeat;
    background-size: 100% 100%;
  }

  .current-ratio {
    position: absolute;
    right: 300rpx;
    bottom: 0;
    z-index: 0;
    display: flex;
    width: 156rpx;
    height: 48rpx;
    font-size: 20rpx;
    color: #86909c;
    background: linear-gradient(270deg, #f7f8fa 49.12%, rgb(247 248 250 / 0%) 100%);
    align-items: center;
  }

  .store-up-income {
    position: relative;
    z-index: 1;
    background: url('~@cdn?9d7196851230') no-repeat;
    background-size: 100% 100%;
  }

  .footer-btn {
    display: flex;
    width: 340rpx;
    height: 80rpx;
    line-height: 80rpx;
    text-align: center;
    border-radius: 48rpx;
    justify-content: center;
    align-items: center;
  }

  .add-btn {
    color: #fff;
    background: #ff5628;
  }
}

.pages-foot {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  padding-top: 18rpx;
  background-color: #f2f3f5;

  .delete-btn {
    color: #4e5969;
    background: #fff;
    border: 1rpx solid #c9cdd4;
  }
}
</style>
