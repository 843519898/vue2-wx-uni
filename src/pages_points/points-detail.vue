<template>
  <div class="min-h-100vh bg-#F7F8FA">
    <div class="bg-#fff">
      <u-tabs
        :list="topTabs"
        :scrollable="false"
        :current="current"
        line-color="#FF5628"
        :active-style="{ color: '#1A1A1A', fontWeight: 600, fontSize: '28rpx' }"
        :inactive-style="{ color: '#1A1A1A', fontSize: '28rpx' }"
        :line-width="22"
        :line-height="4"
        class="nowrap h-80 pr-30 bg-#fff"
        @click="onClickTabs"
      ></u-tabs>
    </div>
    <div class="pt-20 pl-24 pb-16 bg-#fff">
      <select-button
        v-if="current === 0"
        color="primary"
        default-text="结算积分明细"
        :text="subTypeText"
        @click="subTypeChoose"
      ></select-button>
      <select-button
        v-if="subType === 1 || current === 1"
        default-text="积分类型"
        :text="sourceText"
        @click="sourceChoose"
      ></select-button>
      <select-button v-else default-text="全部抖音号" :text="authorText" @click="authorChoose"></select-button>
      <select-button default-text="结算周期" :text="dateText" @click="dateChoose"></select-button>
    </div>
    <div class="p-24 bg-#F7F8FA">
      <div class="flex items-center text-24 text-#4E5969 gap-8 mt-8">
        <img src="@cdn?ac7015f8cd95" class="w-42 h-42" />
        <span class="font-400">汇总：</span>
        <span class="font-600">{{ formatNumber(total_score) }}</span>
        <img
          src="@cdn?30777050a879"
          class="w-28 h-28"
          alt=""
          @click="showTips('汇总', '当前时间范围和筛选条件下的积分汇总')"
        />
      </div>
      <div class="bg-white rounded-24 px-32 mt-16">
        <template v-if="subType === 1">
          <no-data-com v-if="loadStatus !== 'loading' && detailList.length === 0" title="暂无数据"></no-data-com>
          <div v-else>
            <div
              v-for="(item, index) in detailList"
              :key="index"
              class="flex justify-between items-center h-140"
              style="border-bottom: 1rpx solid #d9d9d9"
            >
              <div>
                <div class="text-28 text-#333 flex items-center" @click="goDetail(item)">
                  {{ item.comment }}
                  <img v-if="item.show_detail_page" src="@cdn?0dcaf9d8977c" class="w-32 h-32" />
                </div>
                <div class="text-24 text-#999 mt-8">{{ item.created_at.replaceAll('-', '.') }}</div>
              </div>
              <div class="flex items-center">
                <img src="@cdn?ac7015f8cd95" class="w-42 h-42" />
                <span v-if="item.score >= 0" class="text-#ff5628 text-28 font-500">+{{ item.score }}</span>
                <span v-else class="text-#00B42A text-28 font-500">{{ item.score }}</span>
              </div>
            </div>
          </div>
        </template>
        <template v-else>
          <div
            v-for="(item, index) in detailList"
            :key="index"
            class="flex justify-between items-center h-140"
            style="border-bottom: 1rpx solid #d9d9d9"
          >
            <div>
              <div class="flex items-center">
                <img :src="item.author_avatar" alt="" class="h-48 w-48 rounded-full" />
                <div class="text-#111111 text-28 ml-16 ellipsis-1 max-w-150">{{ item.author_name }}</div>
              </div>
              <div class="flex items-center mt-8">
                <div class="text-24 text-#999">{{ item.date.replaceAll('-', '.') }}</div>
                <div class="text-24 text-#999 ml-16">商品数：{{ formatNumber(item.product_num) }}</div>
              </div>
            </div>
            <div class="flex items-center">
              <span class="text-#4E5969 text-24">预估积分：</span>
              <img src="@cdn?ac7015f8cd95" class="w-42 h-42" />
              <span v-if="item.estimated_score >= 0" class="text-#ff5628 text-28 font-500"
                >+{{ item.estimated_score }}</span
              >
              <span v-else class="text-#00B42A text-28 font-500">{{ item.estimated_score }}</span>
            </div>
          </div>
        </template>
        <div class="pt-32 pb-32">
          <u-loadmore
            :margin-top="24"
            :nomore-text="detailList.length > 0 ? '没有更多了' : ''"
            :status="loadStatus"
            icon-color="#FF5628"
            @loadmore="getList"
          ></u-loadmore>
        </div>
      </div>
    </div>
    <!-- 新增商品类型选择器 -->
    <u-picker
      ref="uSubTypePicker"
      :show="subTypeShow"
      :columns="subTypeList"
      key-name="name"
      @confirm="subTypeConfig"
      @cancel="closePicker('subTypeShow')"
    ></u-picker>
    <u-picker
      ref="uSourcePicker"
      :show="sourceShow"
      :columns="sourceOptions"
      key-name="name"
      @confirm="sourceConfig"
      @cancel="closePicker('sourceShow')"
    ></u-picker>
    <u-picker
      ref="uAuthorPicker"
      :show="authorShow"
      :columns="authorOptions"
      key-name="name"
      @confirm="authorConfig"
      @cancel="closePicker('authorShow')"
    ></u-picker>
    <div class="u-popup-zindex-10099">
      <u-calendar
        :show="show"
        title="自定义周期"
        color="#FF5628"
        mode="range"
        month-num="36"
        :max-range="90"
        round="24rpx"
        :min-date="minDate"
        :max-date="maxDate"
        allow-same-day
        close-on-click-overlay
        :default-date="defaultDate"
        range-prompt="周期最多支持90天"
        @confirm="confirmDate"
        @close="onCloseDate"
      >
      </u-calendar>
    </div>
    <u-popup :show="showTipsPopup" mode="center" :round="16" :custom-style="{ width: `85%` }">
      <div class="relative text-align-center p-48">
        <div class="absolute right-32 top-32" @click="showTipsPopup = false">
          <img src="@cdn?e5234fd1e925" class="w-32 h-32" alt="" />
        </div>
        <div class="text-#111111 text-36 font-500">{{ tipsPopup.title }}</div>
        <div class="text-#4E5969 text-28 mt-20">{{ tipsPopup.desc }}</div>
      </div>
    </u-popup>
  </div>
</template>
<script>
import { getEstimatedIncomeList, getScoreList, getScoreSourceTypeList } from '../services/module/points'
import { concat } from 'ramda'
import SelectButton from './components/select-button.vue'
import { reportWxEvent, trackEvent } from '@/common/event'
import { authList } from '@/services/module/dou'
import { lastNDay, todayday } from '@/utils/date'
import { sls } from '@/utils/storage'
import { formatNumber } from '@/utils/tools'

export default {
  components: {
    SelectButton
  },
  data() {
    return {
      current: 0,
      loadStatus: 'loading',
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      },
      formData: {
        source_type: 0,
        author_id: '',
        start_time: '',
        end_time: ''
      },
      total_score: 0,
      detailList: [],
      pointsInfo: {},
      subType: 1,
      subTypeShow: false,
      subTypeText: '结算积分明细',
      subTypeList: [
        [
          { name: '结算积分明细', value: 1 },
          { name: '预估积分明细', value: 2 }
        ]
      ],
      sourceShow: false,
      sourceText: '积分类型',
      sourceOptions: [],
      authorShow: false,
      authorText: '全部抖音号',
      authorOptions: [],
      dateText: '',
      show: false,
      defaultDate: todayday(),
      minDate: lastNDay(90)[0],
      maxDate: todayday()[0],
      showTipsPopup: false,
      tipsPopup: {
        title: '',
        desc: ''
      }
    }
  },
  computed: {
    topTabs() {
      return [
        {
          name: `积分收入`
        },
        {
          name: `积分支出`
        }
      ]
    }
  },
  onReachBottom() {
    if (this.loadStatus === 'loading' || this.pageInfo.page > this.pageInfo.total_page) return
    this.getList()
  },
  onLoad() {
    this.getList()
    this.getScoreSourceTypeList()
    this.getAuthorList()
  },
  methods: {
    formatNumber,
    dateChoose() {
      uni.hideTabBar()
      this.show = true
    },
    async confirmDate(e) {
      this.defaultDate = e
      this.show = false
      setTimeout(() => {
        uni.showTabBar()
      }, 500)
      this.formData.start_time = e[0]
      this.formData.end_time = e[e.length - 1]
      this.getList(true)
    },
    onCloseDate() {
      this.show = false
      setTimeout(() => {
        uni.showTabBar()
      }, 500)
    },
    async getScoreSourceTypeList() {
      const {
        data: { data, code }
      } = await getScoreSourceTypeList({
        typ: this.current + 1
      })
      if (code === 0) {
        const d = data.map((v) => ({
          name: v.label,
          value: v.value
        }))
        this.sourceOptions = [d]
      }
    },
    async getAuthorList() {
      const {
        data: { data, code }
      } = await authList()
      if (code === 0) {
        let list = data?.list ?? []
        list = list.map((item) => ({
          name: item?.info.nickname,
          value: item?.author_id
        }))
        list.unshift({
          name: '全部抖音号',
          value: ''
        })
        this.authorOptions = [list]
      }
    },
    closePicker(field) {
      this[field] = false
    },
    subTypeChoose() {
      this.subTypeShow = true
    },
    subTypeConfig(e) {
      const item = e.value[0]
      this.subTypeText = item.name
      this.subType = item.value
      this.getScoreSourceTypeList()
      this.closePicker('subTypeShow')
      this.onResetList()
    },
    sourceChoose() {
      this.sourceShow = true
    },
    sourceConfig(e) {
      const item = e.value[0]
      this.sourceText = item.name
      this.formData.source_type = item.value
      this.closePicker('sourceShow')
      this.getList(true)
    },
    authorChoose() {
      this.authorShow = true
    },
    authorConfig(e) {
      const item = e.value[0]
      this.authorText = item.name
      this.formData.author_id = item.value
      this.closePicker('authorShow')
      this.getList(true)
    },
    async getList(refresh) {
      console.log(this.current)
      if (refresh) {
        this.pageInfo = {
          page: 1,
          size: 10,
          total_count: 0,
          total_page: 1
        }
        this.total_score = 0
        this.detailList = []
      }
      this.loadStatus = 'loading'
      try {
        if (this.subType === 1) {
          const {
            data: { data }
          } = await getScoreList({
            ...this.pageInfo,
            source_type: this.formData.source_type,
            start_time: this.formData.start_time,
            end_time: this.formData.end_time,
            typ: this.current + 1
          })
          this.total_score = data.list?.total_score
          this.pointsInfo = data.list
          this.detailList = data.list?.list |> concat(this.detailList)
          this.pageInfo = data.page_info
        } else {
          const {
            data: { data }
          } = await getEstimatedIncomeList({
            ...this.pageInfo,
            start_time: this.formData.start_time,
            end_time: this.formData.end_time,
            author_id: this.formData.author_id,
            typ: this.current + 1
          })
          this.total_score = data.list?.total_score
          this.detailList = data.list?.list |> concat(this.detailList)
          this.pageInfo = data.page_info
        }
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    onClickTabs({ index }) {
      this.current = index
      this.subType = 1
      this.subTypeText = '结算积分明细'
      this.getScoreSourceTypeList()
      this.onResetList()
    },
    goDetail({ show_detail_page, uuid }) {
      if (!show_detail_page) return
      uni.navigateTo({
        url: `/pages_points/points-goods-exchange-detail?uuid=${uuid}`
      })
    },
    onResetList() {
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
      this.formData = {
        source_type: 0,
        author_id: '',
        start_time: '',
        end_time: ''
      }
      this.sourceText = '积分类型'
      this.authorText = '全部抖音号'
      this.dateText = ''
      this.total_score = 0
      this.detailList = []
      this.getList()
    },
    showTips(title, desc) {
      this.tipsPopup.title = title
      this.tipsPopup.desc = desc
      this.showTipsPopup = true
    }
  }
}
</script>

<style scoped lang="scss"></style>
