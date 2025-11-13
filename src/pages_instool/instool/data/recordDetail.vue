<template>
  <view class="pt24 pl24 pr24 pb24 page-background-F5F5F5">
    <view v-if="params.related_type === 1" class="w100p flex bg-f pt10 pb10 pl10 pr10 br16">
      <image class="imageBox br10" :src="headInfo.product_pic" />
      <view class="flex-1 ml20 flex flex-direction-column justify-content-space-between">
        <view class="ellipsis-2 c333">
          {{ headInfo.product_name }}
          <img
            class="ml4 relative"
            :src="require('@cdn?360ef959f704')"
            style="top: 4rpx; width: 28rpx; height: 28rpx"
            @click.stop="onCopy(headInfo.product_name)"
          />
        </view>
        <view class="c999 fs24">{{ headInfo.created_at }} 推荐</view>
      </view>
    </view>
    <view v-if="params.related_type === 2" class="w100p flex bg-f pt10 pb10 pl10 pr10 br16">
      <img v-if="headInfo.pallet_type === 1" class="imageBox br16" src="@cdn?9795f8083494" />
      <img v-else-if="headInfo.pallet_type === 2" class="imageBox br16" src="@cdn?cec946c4577b" />
      <img v-else-if="headInfo.pallet_type === 3" class="imageBox br16" src="@cdn?cc3a61f2fa13" />
      <view class="flex-1 ml20 flex flex-direction-column justify-content-space-between">
        <view class="fs28 c333 ellipsis-2">
          <span v-if="headInfo.pallet_type === 1">默认方向</span>
          <span v-else-if="headInfo.pallet_type === 2">自定义方向</span>
          <span v-else-if="headInfo.pallet_type === 3">人工组</span>
          <span>货盘ID{{ headInfo.pallet_id }}</span>
        </view>
        <view class="c999 fs24">{{ formatTime(headInfo.created_at, 'YYYY-MM-DD HH:mm:ss') }} 推荐</view>
      </view>
    </view>
    <view class="mt24 br16 bg-f overflow-hidden">
      <u-tabs
        :list="tabList"
        :scrollable="false"
        :current="currentTabs"
        height="100"
        :inactive-style="{ color: '#333', fontSize: '24rpx' }"
        :active-style="{ color: '#FF7752', fontSize: '28rpx' }"
        line-height="4"
        line-width="30"
        :duration="200"
        line-color="#ff7752"
        @change="onChangeTabs"
      ></u-tabs>
    </view>
    <view class="bg-f br16 pt24 pb24 pl32 pr32 mt24">
      <u-search
        v-model="keyword"
        animation
        :height="40"
        placeholder="请输入达人昵称"
        bg-color="#f9f9f9"
        @search="search"
        @custom="search"
      ></u-search>
      <u-divider bg-color="#ebebeb" margin-top="24" margin-bottom="24"></u-divider>
      <authorDetail
        v-if="currentTabs === 0 && dataList.length !== 0"
        :table-body-list="dataList"
        :type="params.related_type"
        @onClickGoodsNum="onClickGoodsNum"
        @onClickCheck="onClickCheck"
      />
      <operateDetail
        v-else-if="currentTabs === 1 && dataList.length !== 0"
        :table-body-list="dataList"
        @onClickDetail="onClickDetail"
      />
      <no-data-com v-if="dataList.length === 0 && loadStatus !== 'loading'" title="暂无数据"></no-data-com>
      <u-loadmore v-else :status="loadStatus" :margin-top="24" icon-color="#FF7752" @loadmore="loadMore" />
    </view>
    <operatePopup
      ref="operatePopup"
      :recommend-time="headInfo.created_at"
      :type="params.related_type"
      :item="operateItem"
    />
    <goodsPopup ref="goodsPopup" :author-item="authorItem" :type="params.related_type" :item="headInfo" />
  </view>
</template>

<script>
import authorDetail from '@/pages_instool/instool/data/components/author-detail.vue'
import operateDetail from '@/pages_instool/instool/data/components/operate-detail.vue'
import operatePopup from '@/pages_instool/instool/data/components/operate-popup.vue'
import goodsPopup from '@/pages_instool/instool/data/components/goods-popup.vue'
import { logProductRecordList, logVistedRecordList, palletRecommendAuthors } from '@/services/module/data'
import { copyToClipboard, formatTime } from '@/utils/tools'

export default {
  components: { authorDetail, operateDetail, operatePopup, goodsPopup },
  data() {
    return {
      keyWord: '',
      currentTabs: 0,
      tabList: [{ name: '查看达人数(0)' }, { name: '操作日志数(0)' }],
      keyword: '',
      dataList: [],
      params: {
        related_type: 1, // 1-商品 2-货盘
        page: 1,
        size: 20,
        total_page: 1
      },
      startDay: '',
      endDay: '',
      headInfo: {},
      authorItem: '',
      operateItem: ''
    }
  },
  onLoad() {
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('acceptDataFromOpenerPage', (data) => {
      console.log('data', data)
      this.currentTabs = Number(data.tabs) ?? 0
      this.params.related_type = Number(data.type) ?? 2
      this.startDay = data.startDay
      this.endDay = data.endDay
      this.headInfo = data.item
      this.tabList = [
        { name: `查看达人数(${data.item.visited_author_cnt})` },
        { name: `操作日志数(${data.item.rv})` }
      ]

      if (this.currentTabs === 0) {
        this.params.related_type == 2 ? this.getPalletAuthorList() : this.getLogVistedRecordList()
      } else {
        this.getLogProductRecordList()
      }
    })
  },
  onReachBottom() {
    this.loadMore()
  },
  methods: {
    onCopy(t) {
      copyToClipboard(t, '标题已复制')
    },
    // 货盘获取达人列表
    async getPalletAuthorList() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, code, message }
        } = await palletRecommendAuthors({
          author_nickname: this.keyword,
          pallet_id: this.headInfo.pallet_id,
          ...this.params
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.dataList = [...this.dataList, ...(data.list ?? [])] ?? []
        this.tabList[0].name = `查看达人数(${data.page_info.total_count})`
        this.params.total_page = data.page_info.total_page
      } catch (e) {
        console.log(e)
      } finally {
        if (this.params.page >= this.params.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      }
    },
    // 商品获取达人列表
    async getLogVistedRecordList() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, code, message }
        } = await logVistedRecordList({
          author_nickname: this.keyword,
          created_gte: this.startDay,
          created_lte: this.endDay,
          related_id: this.headInfo?.product_id,
          ...this.params
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.dataList = [...this.dataList, ...(data.list ?? [])] ?? []
        this.tabList[0].name = `查看达人数(${data.page_info.total_count})`
        this.params.total_page = data.page_info.total_page
      } catch (e) {
        console.log(e)
      } finally {
        if (this.params.page >= this.params.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      }
    },
    // 商品获取操作日志数列表
    async getLogProductRecordList() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, code, message }
        } = await logProductRecordList({
          author_nickname: this.keyword,
          record_type: this.params.related_type,
          pallet_id: this.params.related_type === 2 ? this.headInfo.pallet_id : '',
          product_id: this.params.related_type === 1 ? this.headInfo?.product_id : '',
          start_time: this.startDay,
          end_time: this.endDay,
          ...this.params
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.dataList = [...this.dataList, ...(data.list ?? [])] ?? []
        this.tabList[1].name = `操作日志数(${data.page_info.total_count})`
        this.params.total_page = data.page_info.total_page
        console.log('获取操作日志数列表', data)
      } catch (e) {
        console.log(e)
      } finally {
        if (this.params.page >= this.params.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      }
    },
    // 改变tabs栏
    onChangeTabs({ index }) {
      this.currentTabs = index
      this.dataList = []
      this.params.page = 1
      this.params.total_page = 1
      if (this.currentTabs === 0) {
        this.keyword = ''
        this.params.related_type == 2 ? this.getPalletAuthorList() : this.getLogVistedRecordList()
      } else {
        this.getLogProductRecordList()
      }
    },
    //加载更多
    loadMore() {
      if (this.params.page < this.params.total_page) {
        this.params.page++
        if (this.currentTabs === 0) {
          this.params.related_type == 2 ? this.getPalletAuthorList() : this.getLogVistedRecordList()
        } else {
          this.getLogProductRecordList()
        }
      }
    },
    // 搜索
    search() {
      console.log(this.keyword)
      this.dataList = []
      this.params.page = 1
      this.params.total_page = 1
      if (this.currentTabs === 0) {
        this.params.related_type == 2 ? this.getPalletAuthorList() : this.getLogVistedRecordList()
      } else {
        this.getLogProductRecordList()
      }
    },
    // 点击详情弹出操作弹窗
    onClickDetail(item) {
      console.log(item)
      this.operateItem = item
      this.$refs.operatePopup.onOpen()
    },
    // 点击查看商品
    onClickGoodsNum(item) {
      console.log('--------------item', item)
      this.authorItem = item
      this.$refs.goodsPopup.onOpen()
    },
    // 点击查看
    onClickCheck(nickname) {
      this.currentTabs = 1
      this.keyword = nickname
      this.onChangeTabs(1)
    },
    formatTime
  }
}
</script>

<style scoped lang="scss">
.imageBox {
  width: 140rpx;
  height: 140rpx;
}
</style>
