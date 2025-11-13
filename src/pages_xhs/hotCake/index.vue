<template>
  <div class="page-hot">
    <mescroll-body
      sticky
      :up="{ use: false, toTop: { src: '' } }"
      :down="{
        auto: false,
        offset: 80
      }"
      opt-down-bg-color="linear-gradient(90deg, #ff7854 0%, #ff537c 100%)"
      @enterSecondFloor="enterSecondFloor"
      @down="onDownScroll"
      @init="mescrollInit"
    >
      <div
        style="position: sticky; top: 0; background: linear-gradient(94.64deg, #ff7854 0%, #ff537c 100%)"
        :style="{ zIndex: showSortPopup ? 9999 : 10080 }"
      >
        <img src="@cdn?9db880eb29bb" class="absolute w-538 h-370 right-0 top-30" style="z-index: -1" />
        <template v-if="!isInMiniProgram">
          <div :style="{ height: customBar + 'px' }"></div>
          <div class="pl24 flex items-center">
            <u-transition :show="!showSwitchPlatform">
              <div class="flex items-center">
                <div class="w-64 h-64 br32 flex-center" style="background: rgb(255 255 255 / 20%)" @click="goBack">
                  <img src="@cdn?4ddc4f73e81c" class="w-64 h-64" />
                </div>
                <u-line
                  direction="column"
                  color="#FFFFFF"
                  :hairline="false"
                  length="16"
                  margin="0 0rpx 0 20rpx"
                ></u-line>
              </div>
            </u-transition>
            <u-transition :show="showSwitchPlatform">
              <div class="h-64"></div>
            </u-transition>

            <platform-switch
              ref="platformSwitchRef"
              :platform-pages="RANKING_PAGE_URL"
              location="榜单"
              bg-color="linear-gradient(94.64deg, #ff7854 0%, #ff537c 100%)"
              @onBeforeEnterSwitch="showSwitchPlatform = true"
              @onBeforeLeaveSwitch="showSwitchPlatform = false"
            ></platform-switch>
            <div class="flex-1"></div>
            <div v-if="isInApp" class="flex justify-center items-center pr-20" @click="onAppShare">
              <img src="@cdn?12cc65443b05" class="w-40 h-40 flex-shrink-0" />
            </div>
          </div>
        </template>

        <div
          :style="{
            marginTop: showSwitchPlatform ? '310rpx' : '0rpx',
            transition: `all ease-in-out ${showSwitchPlatform ? 0.2 : 0.15}s`
          }"
        >
          <div class="pt26 pl24">
            <div class="font-title fs50 cfff">{{ textTitle }}·{{ list[current].desc }}</div>
            <div class="fs28 cfff font-weight-500 mt4">{{ list[current].key }}</div>
          </div>
          <div class="pt28 flex items-center justify-between px24">
            <div class="nav-container">
              <div class="nav-tabs">
                <div
                  v-for="(item, index) in tabs.slice(0, 3)"
                  :key="index"
                  class="nav-item"
                  :class="{
                    'nav-active': currentTabs === index,
                    'show-divider':
                      (currentTabs === 0 && index === 1) ||
                      (currentTabs === 2 && index === 0) ||
                      (currentTabs === 3 && (index === 0 || index === 1)),
                    '-ml-2': currentTabs === 0,
                    '-mr-2': currentTabs === 2
                  }"
                  @click="onClickTabs(index)"
                >
                  <img
                    v-if="item.img"
                    :src="currentTabs === index ? item.currentImg : item.img"
                    class="nav-icon"
                  />
                  <span class="nav-text" :class="{ 'nav-active': currentTabs === index }">{{ item.name }}</span>
                </div>
              </div>
            </div>

            <!-- 右侧买手tab -->
            <div class="buyer-tab" :class="{ 'buyer-tab-active': currentTabs === 3 }" @click="onClickTabs(3)">
              <img
                v-if="tabs[3].img"
                :src="currentTabs === 3 ? tabs[3].currentImg : tabs[3].img"
                class="nav-icon"
              />
              <span class="nav-text" :class="{ 'nav-active': currentTabs === 3 }">{{ tabs[3].name }}</span>
            </div>
          </div>
          <div class="bg-f overflow-hidden mt-32" style="border-radius: 24rpx 24rpx 0 0">
            <u-tabs
              v-if="list.length > 1"
              :list="list"
              :current="current"
              line-color="#FF5628"
              :line-width="14"
              :line-height="4"
              :item-style="{ height: '110rpx', fontSize: '28rpx', padding: '0 24rpx' }"
              :inactive-style="{ color: '#333333', fontWeight: 400 }"
              :active-style="{ fontWeight: 500, fontSize: '32rpx' }"
              @change="change"
            ></u-tabs>
            <div class="ui-dropdown nowrap">
              <div class="flex py-18 pl24 align-items-center justify-between">
                <div class="flex items-center">
                  <template v-if="currentTabs !== 3">
                    <div class="flex-center bg-#F7F8FA rounded-88 px-24 py-9" @click="onClickItem(1)">
                      <div class="fs24 c333 mr8">{{ value1 }}</div>
                      <img v-if="!open1" src="@cdn?bd56bd0bc2d9" style="width: 12rpx; height: 10rpx" />
                      <img v-else src="@cdn?fca89d915354" style="width: 12rpx; height: 10rpx" />
                    </div>
                    <div class="flex-center ml-16 bg-#F7F8FA rounded-88 px-24 py-9" @click="onClickItem(2)">
                      <div class="fs24 c333 mr8">{{ value2 }}</div>
                      <img v-if="!showPricePicker" src="@cdn?bd56bd0bc2d9" style="width: 12rpx; height: 10rpx" />
                      <img v-else src="@cdn?fca89d915354" style="width: 12rpx; height: 10rpx" />
                    </div>
                    <div class="flex-center ml-16 bg-#F7F8FA rounded-88 px-24 py-9" @click="onClickItem(3)">
                      <div class="fs24 c333 mr8">{{ value3 }}</div>
                      <img
                        v-if="!showCommissionPicker"
                        src="@cdn?bd56bd0bc2d9"
                        style="width: 12rpx; height: 10rpx"
                      />
                      <img v-else src="@cdn?fca89d915354" style="width: 12rpx; height: 10rpx" />
                    </div>
                  </template>
                  <div
                    v-if="currentTabs === 3"
                    class="flex-center bg-#F7F8FA rounded-88 px-24 py-9"
                    @click="onClickItem(4)"
                  >
                    <div class="fs24 c333 mr8">{{ value4 }}</div>
                    <img
                      v-if="!showAuthorCategoryPicker"
                      src="@cdn?bd56bd0bc2d9"
                      style="width: 12rpx; height: 10rpx"
                    />
                    <img v-else src="@cdn?fca89d915354" style="width: 12rpx; height: 10rpx" />
                  </div>
                  <div
                    v-if="currentTabs === 3"
                    class="flex-center bg-#F7F8FA ml-16 rounded-88 px-24 py-9"
                    @click="onClickItem(5)"
                  >
                    <div class="fs24 c333 mr8">{{ value5Name }}</div>
                    <img v-if="!showWeekPicker" src="@cdn?bd56bd0bc2d9" style="width: 12rpx; height: 10rpx" />
                    <img v-else src="@cdn?fca89d915354" style="width: 12rpx; height: 10rpx" />
                  </div>
                </div>
                <!-- <div v-if="currentTabs !== 3" class="flex items-center justify-between mr-24">
                  <div class="w-2 h-20 bg-[#D9D9D9] mr-20"></div>
                  <div class="flex items-center">
                    <div v-if="!isEditStatus" class="flex items-center" @click="goEdit">
                      <img class="w-28 h-28" src="@cdn?e38ac209a370" alt="" />
                      <div class="ml-8 text-24 c-#4E5969">批量</div>
                    </div>
                    <div v-else class="text-24 c-primary" @click="quitEdit">退出批量</div>
                  </div>
                </div> -->
              </div>
            </div>
          </div>
        </div>
      </div>
      <!--列表页-->
      <no-data-com
        v-if="rankList.length === 0 && status === 'nomore'"
        :margin-top="150"
        text="暂无数据"
        mode="list"
        background-color="#F5F5F5"
      ></no-data-com>
      <div
        v-else
        class="px-24 item-list w-full bg-#f5f5f5 pt-20"
        style="z-index: -1; box-sizing: border-box"
        :class="{ 'pb-24': !is_limit_user_tips }"
      >
        <template v-if="currentTabs === 3">
          <xhs-item
            v-for="(item, index) in rankList"
            :key="index"
            :index="index"
            :item="item"
            :current-tabs="currentTabs"
            :current="current"
          ></xhs-item>
        </template>
        <template v-else>
          <hot-cake-item
            v-for="(item, index) in rankList"
            :ref="`hotCakeItem-${index}`"
            :key="index"
            :item="item"
            :index="index"
            :item-text="list[current].itemText"
            :current-tabs="currentTabs"
            :current="current"
            :show-edit="true"
            :is-edit-status="isEditStatus"
          ></hot-cake-item>
        </template>
        <u-loadmore :status="status" :margin-top="0" icon-color="#FF7752" @loadmore="loadMore" />
      </div>
      <template v-if="!token">
        <div class="h-250 w-full"></div>
        <div
          class="fixed left-0 right-0 bottom-login-ref bg-#f5f5f5 z-10 bottom-0"
          :style="{ paddingBottom: 'calc(0px + env(safe-area-inset-bottom))' }"
        >
          <div class="px-32 py-16">
            <div class="text-24 text-#86909C text-center leading-36">登录可查看更多数据</div>
            <div class="mt-16">
              <div class="w-full h-80 bg-#ff5628 rounded-48 flex-center-col" @click="gotoLogin">
                <div class="text-24 text-white">去登录</div>
              </div>
            </div>
          </div>
        </div>
      </template>

      <bottom-batch-addition
        v-if="isEditStatus"
        ref="bottomBatchAdditionRef"
        :total="listTotal"
        :select-num="selectNum"
        :max-num="maxLimitEditNum"
        @selectAll="selectAll"
        @addShowcase="bottomAddShowcase"
      />
      <dou-showcase-popup
        ref="douShowcasePopup"
        :overlay-z-index="10081"
        :z-index="10085"
        :add_source="SOURCE_XHS_BATCH_ADD_SHELF_BANGDAN"
        :from_index="FROMINDEX_XHS_RANK"
        title="选择小红书号"
      />
      <select-category-popup
        ref="selectCategoryPopup"
        @ok="onOkCategory"
        @onClose="onSelectCategoryClose"
      ></select-category-popup>
      <!-- 价格 -->
      <u-picker
        :show="showPricePicker"
        :default-index="defaultPriceIndex"
        :columns="priceOptions"
        cancel-color="#86909C"
        confirm-color="#FF5628"
        close-on-click-overlay
        @close="onCancelPicker('price')"
        @cancel="onCancelPicker('price')"
        @confirm="onPriceChange"
      ></u-picker>
      <!-- 佣金率 -->
      <u-picker
        :show="showCommissionPicker"
        :default-index="defaultCommissionIndex"
        :columns="commissionOptions"
        cancel-color="#86909C"
        confirm-color="#FF5628"
        close-on-click-overlay
        @close="onCancelPicker('commission')"
        @cancel="onCancelPicker('commission')"
        @confirm="onCommissionChange"
      ></u-picker>
      <!-- 买手分类 -->
      <u-picker
        :show="showAuthorCategoryPicker"
        :default-index="defaultAuthorCategoryIndex"
        :columns="authorCategoryList"
        cancel-color="#86909C"
        confirm-color="#FF5628"
        close-on-click-overlay
        immediate-change
        @close="onCancelPicker('authorCategory')"
        @cancel="onCancelPicker('authorCategory')"
        @confirm="onAuthorCategoryChange"
      ></u-picker>
      <!-- 周榜选择 -->
      <u-picker
        :show="showWeekPicker"
        :default-index="defaultWeekIndex"
        :columns="weekList"
        key-name="label"
        cancel-color="#86909C"
        confirm-color="#FF5628"
        close-on-click-overlay
        @close="onCancelPicker('week')"
        @cancel="onCancelPicker('week')"
        @confirm="onWeekChange"
      ></u-picker>
      <back-app></back-app>
      <view-top ref="VT" :scroll-top="0" :duration="0" />
    </mescroll-body>
  </div>
</template>

<script>
import dayjs from 'dayjs'
import weekday from 'dayjs/plugin/weekday'
dayjs.extend(weekday)

import { formatPenny, getNumberShow, showToast } from '@/utils/tools'
import NoDataCom from '@/components/common/no-data-com'
import ViewTop from '@/components/common/view-top'
import { gls } from '@/utils/storage'
import { find, map, prop, propEq } from 'ramda'
import Vue from 'vue'
import { getProductCategory } from '@/services/module/xhs'
import { getProductRanking, authorCategory, authorRank } from '@/services/module/xhs'
import HotCakeItem from './components/hot-cake-item'
import SelectCategoryPopup from '@/pages_xhs/selectGoods/components/select-category-popup'
import { mapGetters } from 'vuex'
import BottomBatchAddition from '@/pages_xhs/components/batch-addition/bottom-batch-addition.vue'
import DouShowcasePopup from '@/pages_xhs/components/dou-showcase-popup.vue'
import { SOURCE_XHS_BATCH_ADD_SHELF_BANGDAN } from '@/pages_xhs/const/add-source'
import { FROMINDEX_XHS_RANK } from '@/pages_xhs/const/from-index'
import PlatformSwitch from '@/components/platform-switch'
import { RANKING_PAGE_URL } from '@/store/modules/platform'
import globalGestureMixin from '@/mixins/globalGestureMixin'
import { MAX_LIMIT_EDIT_NUM } from '@/pages_xhs/const/enum'
import routeMixin from '@/mixins/route'
import MescrollBody from '@/components/mescroll-uni/components/mescroll-body/mescroll-body.vue'
import MescrollMixin from '@/components/mescroll-uni/components/mescroll-uni/mescroll-mixins.js'
import xhsItem from './components/xhs-item.vue'
import { trackEvent, reportWxEvent } from '@/common/event'
import store from '@/store'
import { platformEnum, HOME_PAGE_URL } from '@/store/modules/platform.js'
import { setShareContentNeedPath, statusbarShow, webShareClick } from '@/utils/js-bridge'
import { cmmRoutes } from '@/routes'

const valueWeekDate = dayjs().subtract(1, 'week').weekday(7).format('YYYYMMDD')

const tabsConfig = {
  0: [
    {
      name: '高佣榜',
      key: '近7天热销高佣商品',
      desc: '高佣榜',
      rank_type: 5,
      bring_type: 0,
      itemText: '7日销量'
    },
    {
      name: '昨日新兴榜',
      key: '昨日热销商品，有爆款潜质',
      desc: '新兴榜',
      rank_type: 1,
      bring_type: 0,
      itemText: '昨日销量'
    },
    {
      name: '3日潜力榜',
      key: '近3天热销商品，有爆款潜质',
      desc: '潜力榜',
      rank_type: 2,
      bring_type: 0,
      itemText: '3日销量'
    },
    {
      name: '7日热销榜',
      key: '近7天热销商品，短期流行风向标',
      desc: '热销榜',
      rank_type: 3,
      bring_type: 0,
      itemText: '7日销量'
    },
    {
      name: '30日好货榜',
      key: '近30天热销的商品，持续高光销量',
      desc: '好货榜',
      rank_type: 4,
      bring_type: 0,
      itemText: '30日销量'
    }
  ],
  1: [
    {
      name: '昨日新兴榜',
      key: '昨日小红书笔记销量最高的商品',
      desc: '笔记榜',
      rank_type: 1,
      bring_type: 1,
      itemText: '昨日销量'
    },
    {
      name: '7日热销榜',
      key: '近7天小红书笔记销量最高的商品',
      desc: '笔记榜',
      rank_type: 3,
      bring_type: 1,
      itemText: '7日销量'
    },
    {
      name: '30日好货榜',
      key: '近30天小红书笔记销量最高的商品',
      desc: '笔记榜',
      rank_type: 4,
      bring_type: 1,
      itemText: '30日销量'
    }
  ],
  2: [
    {
      name: '7日热销榜',
      key: '近7天小红书直播销量最高的商品',
      desc: '直播榜',
      rank_type: 3,
      bring_type: 3,
      itemText: '7日销量'
    },
    {
      name: '30日好货榜',
      key: '近30天小红书直播销量最高的商品',
      desc: '直播榜',
      rank_type: 4,
      bring_type: 3,
      itemText: '30日销量'
    }
  ],
  3: [
    {
      name: '成长榜',
      key: '近30天销售额增长最快的买手',
      desc: '成长榜',
      rank_type: 1,
      bring_type: 0,
      itemText: '7日销量'
    },
    {
      name: '能力榜',
      key: '近30天销售额增长最快的买手',
      desc: '能力榜',
      rank_type: 2,
      bring_type: 0,
      itemText: '7日销量'
    }
  ]
}

// 1. 首先定义埋点事件常量
const TRACK_EVENTS = {
  tabs: {
    0: {
      weText: 'productlist',
      eventText: 'ProductList',
      subEvents: {
        0: {
          weText: 'HighCommissionList',
          eventText: 'HighCommissionList'
        },
        1: {
          weText: 'EmergingList',
          eventText: 'EmergingList'
        },
        2: {
          weText: 'PotentialList',
          eventText: 'PotentialList'
        },
        3: {
          weText: 'HotList',
          eventText: 'HotList'
        },
        4: {
          weText: 'GoodsList',
          eventText: 'GoodsList'
        }
      }
    },
    1: {
      weText: 'NoteList',
      eventText: 'NoteList',
      subEvents: {
        0: {
          weText: 'EmergingList',
          eventText: 'EmergingList'
        },
        1: {
          weText: 'HotList',
          eventText: 'HotList'
        },
        2: {
          weText: 'GoodsList',
          eventText: 'GoodsList'
        }
      }
    },
    2: {
      weText: 'LiveList',
      eventText: 'LiveList',
      subEvents: {
        0: {
          weText: 'HotList',
          eventText: 'HotList'
        },
        1: {
          weText: 'GoodsList',
          eventText: 'GoodsList'
        }
      }
    },
    3: {
      weText: 'BuyerList',
      eventText: 'BuyerList',
      subEvents: {
        0: {
          weText: 'GrowthList',
          eventText: 'GrowthList'
        },
        1: {
          weText: 'AbilityList',
          eventText: 'AbilityList'
        }
      }
    }
  }
}

// 2. 创建埋点工具函数
const trackTabEvent = (tabIndex, subIndex = null) => {
  const tabEvent = TRACK_EVENTS.tabs[tabIndex]
  if (!tabEvent) return

  if (subIndex !== null && tabEvent.subEvents?.[subIndex]) {
    const subEvent = tabEvent.subEvents[subIndex]
    trackEvent(tabEvent.eventText, 'Click', subEvent.eventText)
  } else {
    trackEvent(tabEvent.eventText, 'Click', tabEvent.eventText)
  }
}

export default {
  components: {
    DouShowcasePopup,
    BottomBatchAddition,
    SelectCategoryPopup,
    HotCakeItem,
    NoDataCom,
    ViewTop,
    PlatformSwitch,
    MescrollBody,
    xhsItem
  },
  mixins: [globalGestureMixin, routeMixin, MescrollMixin],
  provide: function () {
    return {
      selectChange: this.selectChange
    }
  },
  data() {
    return {
      SOURCE_XHS_BATCH_ADD_SHELF_BANGDAN,
      FROMINDEX_XHS_RANK,
      customBar: Vue.prototype.statusBar - 1,
      currentTabs: 0,
      showFocus: Vue.prototype.platform === 'windows',
      top: '-1px',
      popupTop: 585,
      tabs: [
        {
          name: '商品',
          value: 1,
          img: require('@cdn?929a708f4a75'),
          currentImg: require('@cdn?dee7dbc19e52'),
          weText: 'productlist',
          eventText: 'ProductList'
        },
        {
          name: '笔记',
          value: 2,
          img: require('@cdn?d84bea14437c'),
          currentImg: require('@cdn?459822d79821'),
          eventText: 'NoteList'
        },
        {
          name: '直播',
          value: 4,
          img: require('@cdn?bd04f824449f'),
          currentImg: require('@cdn?742eb8821ae9'),
          eventText: 'LiveList'
        },
        {
          name: '买手',
          value: 3,
          img: require('@cdn?191902767a9d'),
          currentImg: require('@cdn?282e0f451d69'),
          eventText: 'BuyerList'
        }
      ],
      list: [],
      rankList: [],
      current: 0,
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1,
        is_limit: 0
      },
      status: 'loadmore',
      rank_type: 0,
      open1: false,
      open2: false,
      value2: '价格',
      options2: [
        {
          label: '全部',
          value: '全部',
          price_min: '',
          price_max: ''
        },
        {
          label: '10元以下',
          value: '10元以下',
          price_min: 0,
          price_max: 10
        },
        {
          label: '10-50元',
          value: '10-50元',
          price_min: 10,
          price_max: 50
        },
        {
          label: '50-100元',
          value: '50-100元',
          price_min: 50,
          price_max: 100
        },
        {
          label: '100-300元',
          value: '100-300元',
          price_min: 100,
          price_max: 300
        },
        {
          label: '300以上',
          value: '300以上',
          price_min: 300,
          price_max: ''
        }
      ],
      categoryList: [{ id: '', cat_name: '全部', sub_categories: [] }],
      selectedCategory: [],
      isEditStatus: false,
      maxLimitEditNum: MAX_LIMIT_EDIT_NUM,
      showSwitchPlatform: false,
      dropdownBottom: 0,
      RANKING_PAGE_URL,
      showPricePicker: false,
      showCommissionPicker: false,
      value3: '佣金率',
      // 0-10%、10-20%、20-30%、30-40%、40%以上
      options3: [
        {
          label: '全部',
          value: '全部',
          ratio_min: '',
          ratio_max: ''
        },
        {
          label: '0-10%',
          value: '0-10%',
          ratio_min: 0,
          ratio_max: 10
        },
        {
          label: '10-20%',
          value: '10-20%',
          ratio_min: 10,
          ratio_max: 20
        },
        {
          label: '20-30%',
          value: '20-30%',
          ratio_min: 20,
          ratio_max: 30
        },
        {
          label: '40%以上',
          value: '40%以上',
          ratio_min: 40,
          ratio_max: ''
        }
      ],
      authorCategoryList: [[]],
      showAuthorCategoryPicker: false,
      value4: '全部',
      defaultPriceIndex: [0],
      defaultCommissionIndex: [0],
      showWeekPicker: false,
      defaultWeekIndex: [0],
      defaultAuthorCategoryIndex: [0],
      value5: valueWeekDate,
      value5Name: '',
      initValue5: valueWeekDate,
      weekList: [],
      isInApp: Vue.prototype.isInApp,
      isInMiniProgram: Vue.prototype.isInMiniProgram
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    is_limit_user_tips() {
      // 是否展示用户权限不足
      return !this.token
    },
    value1() {
      return this.selectedCategory[this.selectedCategory.length - 1]?.name ?? '商品类目'
    },
    listTotal() {
      if (this.rankList.length === 0) {
        return 0
      } else {
        const total = this.rankList?.length ?? 0
        if (total >= this.maxLimitEditNum) {
          return this.maxLimitEditNum
        } else {
          return total
        }
      }
    },
    selectNum() {
      let count = 0
      if (this.rankList.length === 0) {
        return 0
      } else {
        this.rankList.forEach((item) => {
          if (item.is_select) count++
        })
      }
      return count
    },
    textTitle() {
      return this.currentTabs === 3 ? '买手' : '商品'
    },
    priceOptions() {
      return [this.options2.map((item) => item.label)]
    },
    commissionOptions() {
      return [this.options3.map((item) => item.label)]
    },
    showSortPopup() {
      if (
        this.open1 ||
        this.open2 ||
        this.showPricePicker ||
        this.showCommissionPicker ||
        this.showAuthorCategoryPicker
      )
        return true
      return false
    }
  },
  watch: {
    token: {
      immediate: true,
      handler(newVal, oldVal) {
        // 未登录时 登录后返回需刷新
        if (newVal && oldVal === null) {
          this.initPage()
          this.pageInfo.is_limit = 0
          this.getDataLiat()
        }
      }
    }
  },
  async onLoad(opt) {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(false)
    }
    uni.setNavigationBarTitle({
      title: '榜单'
    })
    store.commit('platform/setCurrentPlatform', platformEnum.XIAOHONGSHU)

    this.weekList = this.generateWeekList()
    this.setTabsList()
    // 获取class.ui-dropdown的dom的bottom
    await this.$nextTick()
    this.getType()

    this.dropdownBottom = await this.getDomTop(this, '.ui-dropdown', 'bottom')

    if (opt.currentTabs) {
      this.onClickTabs(+opt.currentTabs)
      return
    }

    if (opt.index != null) {
      this.change(opt)
      return
    }
    this.getDataLiat()
  },
  onShow() {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(false)
    }
  },
  onHide() {
    if (Vue.prototype.isInAndroidWebView) {
      statusbarShow(true)
    }
  },
  onShareAppMessage(res) {
    const title = '实时爆品榜 - 蝉选，达人选品服务平台'
    return {
      title,
      imageUrl: require('@cdn?d9af36017cbb'),
      path: `pages_xhs/hotCake/index?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    }
  },
  onPageScroll(e) {
    this.$refs.VT.topData(e.scrollTop)
  },
  onReachBottom() {
    if (this.is_limit_user_tips) return
    if (this.status === 'loading') return
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    this.getDataLiat()
  },
  methods: {
    onAppShare() {
      const path = window.location.href
      setShareContentNeedPath(
        `/pages/goods/commont-more?url=${encodeURIComponent(path)}`,
        this.shareData.title,
        '',
        this.shareData.imageUrl,
        ''
      )
      setTimeout(() => {
        webShareClick()
      }, 300)
    },
    onSelectCategoryClose() {
      this.mescroll.optDown.use = true
      this.open1 = false
    },
    onCancelPicker(type) {
      this.mescroll.optDown.use = true
      const typeMap = {
        price: 'showPricePicker',
        commission: 'showCommissionPicker',
        authorCategory: 'showAuthorCategoryPicker',
        week: 'showWeekPicker'
      }
      this[typeMap[type]] = false
      this.$nextTick(() => {
        const keyName = `default${type[0].toUpperCase() + type.slice(1)}Index`
        const lastIndex = this[keyName]
        this[keyName] = [lastIndex[lastIndex.length - 1]]
      })
    },
    onClickTabs(index) {
      if (index === this.currentTabs) return
      this.currentTabs = index
      this.current = 0

      trackTabEvent(index, this.current)

      this.setTabsList()

      if (this.currentTabs === 3) {
        this.getAuthorCategory()
      }
      this.initPage()
      this.getDataLiat()
    },
    setTabsList() {
      this.list = tabsConfig[this.currentTabs] || []
    },
    onDownScroll() {
      this.initPage()
      this.getDataLiat()
      this.mescroll.endSuccess()
    },
    enterSecondFloor(params) {
      if (params.isLockCallback) {
        this.mescroll.endSuccess()
        setTimeout(() => {
          this.$refs.platformSwitchRef.onSelectPlatform(false, true)
        }, 50)
      }
    },
    bottomAddShowcase() {
      if (this.selectNum === 0) {
        showToast('请先选择至少1款商品')
        return
      }
      const flowlist_urls_product_id = this.rankList.filter((item) => {
        return item.is_select
      })
      this.$refs.douShowcasePopup.onOpen(flowlist_urls_product_id)
    },
    async selectAll(v) {
      let maxItem = null
      let maxIndex = 0
      this.rankList.forEach((item, index) => {
        if (this.selectNum === this.maxLimitEditNum - 1) {
          maxItem = item
          maxIndex = index
        }
        if (this.selectNum < this.maxLimitEditNum || !v) item.is_select = v
      })
      if (maxItem && v) {
        const scrollDomTop = await this.getDomTop(this, '.item-list')
        const maxDomTop = await this.getDomTop(this.$refs[`hotCakeItem-${maxIndex}`][0], `#good-item-${maxIndex}`)
        uni.pageScrollTo({
          scrollTop: maxDomTop - scrollDomTop,
          duration: 300
        })
        showToast(`每次限选${this.maxLimitEditNum}个商品，已补充排名前列的商品`)
      }
    },
    selectChange(item) {
      const product_id = item.product_id
      const v = item.is_select
      if (this.selectNum >= this.maxLimitEditNum && !v) {
        uni.showToast({
          title: `每次最多可选${this.maxLimitEditNum}个商品！已超出限制`,
          icon: 'none'
        })
        return
      }
      if (this.rankList?.length ?? 0 > 0) {
        const flowItem = this.rankList.find((item) => {
          return item.product_id == product_id
        })
        if (flowItem) flowItem.is_select = !flowItem.is_select
      }
    },
    goEdit() {
      this.isEditStatus = true
    },
    quitEdit() {
      this.isEditStatus = false
      this.rankList.forEach((item) => {
        item.is_select = false
      })
    },
    async getDomTop(whichIn, select, key = 'top') {
      return new Promise((resolve) => {
        uni
          .createSelectorQuery()
          .in(whichIn)
          .select(select)
          .boundingClientRect(function (rect) {
            if (rect) {
              resolve(rect[key])
            } else {
              resolve(null)
            }
          })
          .exec()
      })
    },
    getParams() {
      if (this.currentTabs === 3) {
        return {
          category: this.value4,
          date_type: 1, // 周榜
          day: this.value5
        }
      }
      const bring_type = tabsConfig[this.currentTabs][this.current].bring_type
      return {
        price_min: (this.options2 |> find(propEq('value', this.value2)) |> prop('price_min')) || '',
        price_max: (this.options2 |> find(propEq('value', this.value2)) |> prop('price_max')) || '',
        ratio_min: (this.options3 |> find(propEq('value', this.value3)) |> prop('ratio_min')) || '',
        ratio_max: (this.options3 |> find(propEq('value', this.value3)) |> prop('ratio_max')) || '',
        cmm_cid: this.selectedCategory[0]?.id ?? 0,
        cmm_cid_snd: this.selectedCategory[1]?.id ?? 0,
        cmm_cid_third: this.selectedCategory[2]?.id ?? 0,
        bring_type: bring_type || 0
      }
    },
    async getDataLiat() {
      if (!this.token) {
        this.pageInfo.size = 20
      }
      this.status = 'loading'
      try {
        const commonParams = {
          ...this.pageInfo,
          rank_type: this.list.length > 0 ? this.list[this.current].rank_type : ''
        }
        const params = {
          ...commonParams,
          ...this.getParams()
        }
        const fetchFun = this.currentTabs === 3 ? authorRank : getProductRanking
        const {
          data: { data, errCode, errMsg }
        } = await fetchFun(params)

        data.list.forEach((item) => {
          item.is_select = false
        })
        this.rankList = [...this.rankList, ...data.list]
        this.pageInfo = data.page_info
        if (this.currentTabs === 3 && data.list.length === 0 && params.day === this.initValue5) {
          this.onWeekChange({ indexs: [1] })
        }
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.status = 'nomore'
        } else {
          this.status = 'loadmore'
        }
        // 游客下不能再请求下一页
        if (!this.token) {
          this.status = 'nomore'
        }
        this.pageInfo.page++
      }
    },
    change({ index }) {
      this.current = +index

      trackTabEvent(this.currentTabs, index)

      this.rank_type = this.list[index].rank_type
      this.initPage()
      this.getDataLiat()
    },
    initPage() {
      this.rankList = []
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
    },
    loadMore() {
      this.getDataLiat()
    },
    async getAuthorCategory() {
      const {
        data: { data, errCode, errMsg }
      } = await authorCategory()

      this.authorCategoryList = [data.map((i) => i.name)]
    },
    onClickItem(number) {
      // 关闭所有弹窗
      const closeAll = () => {
        this.open1 = false
        this.showPricePicker = false
        this.showCommissionPicker = false
        this.showAuthorCategoryPicker = false
        this.$refs.selectCategoryPopup?.onClose()
        this.showWeekPicker = false
      }

      const popupActions = {
        1: () => {
          this.$refs.selectCategoryPopup.onOpen(this.categoryList, this.selectedCategory)
          this.open1 = true
        },
        2: () => {
          this.showPricePicker = true
        },
        3: () => {
          this.showCommissionPicker = true
        },
        4: () => {
          this.showAuthorCategoryPicker = true
        },
        5: () => {
          this.showWeekPicker = true
        }
      }

      const currentState = {
        1: this.open1,
        2: this.showPricePicker,
        3: this.showCommissionPicker,
        4: this.showAuthorCategoryPicker,
        5: this.showWeekPicker
      }

      closeAll()
      if (!currentState[number]) {
        popupActions[number]?.()
      }
      this.mescroll.optDown.use = false
    },
    onPriceChange({ indexs }) {
      this.showPricePicker = false
      this.mescroll.optDown.use = true
      this.value2 = this.options2[indexs[0]].value
      this.defaultPriceIndex = indexs
      this.initPage()
      this.getDataLiat()
    },
    // 佣金率变更
    onCommissionChange({ indexs }) {
      this.showCommissionPicker = false
      this.mescroll.optDown.use = true
      this.value3 = this.options3[indexs[0]].value
      this.defaultCommissionIndex = indexs
      this.initPage()
      this.getDataLiat()
    },
    // 买手分类变更
    onAuthorCategoryChange({ indexs }) {
      console.log(indexs, 'indexs')
      this.showAuthorCategoryPicker = false
      this.mescroll.optDown.use = true
      this.value4 = this.authorCategoryList[0][indexs[0]]
      this.defaultAuthorCategoryIndex = indexs
      this.initPage()
      this.getDataLiat()
    },
    onWeekChange({ indexs }) {
      this.showWeekPicker = false
      this.mescroll.optDown.use = true
      this.value5Name = this.weekList[0][indexs[0]].label
      this.value5 = this.weekList[0][indexs[0]].value
      this.defaultWeekIndex = indexs
      this.initPage()
      this.getDataLiat()
    },
    onClickOpen(value) {
      if (value === this.value1) {
        this.open1 = true
      } else {
        this.open2 = true
      }
    },
    onClickClose(value) {
      if (value === this.value1) {
        this.open1 = false
      } else {
        this.open2 = false
      }
    },
    getCategoryList() {
      const commonCategory = {
        id: '',
        cat_name: '全部',
        sub_categories: []
      }
      const categoryList = this.categoryList
      categoryList |> map((x) => x.sub_categories.unshift(commonCategory))
      this.categoryList = categoryList
    },
    async getType(label = '') {
      try {
        const {
          data: { data, errCode }
        } = await getProductCategory({
          deep: 1
        })
        this.categoryList = [...this.categoryList, ...data]
      } catch (e) {
        console.log(e)
      }
    },
    onOkCategory(category) {
      this.mescroll.optDown.use = true
      this.selectedCategory = category
      this.initPage()
      this.getDataLiat()
    },
    goBack() {
      const platform = store.state.platform.currentPlatform
      const targetUrl = HOME_PAGE_URL[platform]

      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.reLaunch({
          url: targetUrl
        })
      } else {
        uni.navigateBack({
          delta: 1
        })
      }
    },
    getNumberShow,
    formatPenny,
    generateWeekList() {
      try {
        // 获取当前日期所在周的上一周的周一作为结束日期
        const endDate = dayjs().startOf('week').subtract(1, 'day')
        const startDate = endDate.subtract(3, 'month')
        const weeks = [[]]
        let currentDate = startDate

        while (currentDate.isBefore(endDate) || currentDate.isSame(endDate, 'day')) {
          // 获取当前日期所在的周一
          const weekStart = currentDate.startOf('week').add(1, 'day')
          // 获取当前日期所在的周日
          const weekEnd = weekStart.add(6, 'day')

          const weekInfo = {
            label: `${weekStart.format('YYYY-MM-DD')}至${weekEnd.format('YYYY-MM-DD')}`,
            value: weekEnd.format('YYYYMMDD')
          }

          weeks[0].push(weekInfo)

          // 移动到下一周
          currentDate = weekStart.add(1, 'week')
        }

        // 倒序排列，最新的周在最前面
        weeks[0].reverse()
        if (weeks[0].length > 0) {
          this.value5Name = weeks[0][0].label
        }

        return weeks
      } catch (error) {
        console.log('🚀 ~ generateWeekList ~ error:', error)
      }
    },
    gotoLogin() {
      // #ifdef H5
      let pages = getCurrentPages() // 获取当前页面栈
      let currentPage = pages[pages.length - 1] // 获取当前页面
      cmmRoutes.nav2_login_register(currentPage.route)
      // #endif
      // #ifndef H5
      uni.navigateTo({
        url: '/pagesA/common/login/index'
      })
      // #endif
    }
  }
}
</script>

<style lang="scss" scoped>
@font-face {
  font-family: subset-HuXiaoBo-chonghei-Bold;
  font-style: normal;
  font-weight: 400;
  src: url('@/pages_xhs/hotCake/font/subset-HuXiaoBo-MengNanTi-Regular.ttf');
}

.font-title {
  font-family: subset-HuXiaoBo-chonghei-Bold;
}

.page-hot {
  min-height: 100vh;
  background: #f5f5f5;

  .hot-title {
    height: 200rpx;
    background: linear-gradient(94.64deg, #ff7854 0%, #ff537c 100%);
    border-radius: 24rpx;
  }

  .box {
    position: relative;
    padding: 16rpx;
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

    .image-ranking {
      position: absolute;
      top: 0;
      left: 16rpx;
      width: 42rpx;
      height: 48rpx;
    }

    .box-fixed {
      position: absolute;
      right: 0;
      bottom: 24rpx;
      display: flex;
      width: 138rpx;
      height: 52rpx;
      font-size: 24rpx;
      font-weight: 500;
      color: #fff;
      background: #ff7752;
      border-radius: 100px 0 0 100px;
      align-items: center;
      justify-content: center;
    }

    .box-button-1 {
      display: flex;
      padding: 5rpx;
      font-size: 18rpx;
      color: #fa8c16;
      background: #fff;
      border: 1rpx solid #fa8c16;
      border-radius: 4rpx;
      align-items: center;
      justify-content: center;
    }

    .box-button-2 {
      display: flex;
      padding: 5rpx;
      font-size: 18rpx;
      color: #ff7752;
      background: #fff;
      border: 1rpx solid #ff7752;
      border-radius: 4rpx;
      align-items: center;
      justify-content: center;
    }
  }
}

.topSticky {
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  width: 100%;
  height: 100%;
  margin-right: 28rpx;
  background: transparent;
  border: 2rpx solid rgb(255 255 255 / 50%);
  border-radius: 8rpx;
}

.nav-tabs {
  display: flex;
  height: 76rpx;
  align-items: center;
}

.nav-item {
  position: relative;
  display: flex;
  height: 100%;
  flex: 1;
  align-items: center;
  justify-content: center;

  // 添加竖线样式
  &::after {
    position: absolute;
    top: 50%;
    right: 0;
    display: none;
    width: 2rpx;
    height: 30rpx;
    background: rgb(255 255 255 / 50%);
    content: '';
    transform: translateY(-50%);
  }
}

.nav-icon {
  width: 32rpx;
  height: 32rpx;
  margin-right: 8rpx;
}

.nav-text {
  display: flex;
  font-size: 30rpx;
  font-weight: 500;
  color: fff;
  color: #fff;
  align-items: center;
  justify-content: center;
}

.nav-active {
  height: 80rpx;
  font-weight: 600;
  color: #ff5628;
  background: #fff;
  border-radius: 8rpx;

  &::after {
    display: none;
  }
}

.show-divider::after {
  display: block;
}

.buyer-tab {
  display: flex;
  width: 176rpx;
  height: 80rpx;
  border: 2rpx solid rgb(255 255 255 / 50%);
  border-radius: 8rpx;
  align-items: center;
  justify-content: center;

  .nav-active {
    font-weight: 600;
    color: #ff5628;
    background: #fff;
    border-radius: 8rpx;
  }

  &-active {
    background: #fff;

    .nav-text {
      font-weight: 600;
      color: #ff5628;
    }
  }
}
</style>
