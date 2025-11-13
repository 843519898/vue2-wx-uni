<template>
  <view class="page-query">
    <!--搜索框-->
    <view
      style="position: sticky; top: 0; z-index: 999; height: 110rpx"
      class="flex align-items-center pl24 pr24 bg-f"
    >
      <u-search
        v-model="keyword"
        search-icon="https://cdn-static.chanmama.com/sub-module/static-file/7/8/2622135979"
        search-icon-size="30rpx"
        :show-action="true"
        action-text="搜索"
        :animation="true"
        height="80rpx"
        placeholder="搜索达人昵称/抖音号"
        style="width: 100%"
        focus
        @search="search"
        @custom="search"
        @focus="focus"
      ></u-search>
    </view>
    <view>
      <!--搜索历史-->
      <view v-if="!showList" class="fs28 pl24 pr24">
        <view class="flex justify-content-space-between mt30">
          <text class="c333 font-weight-500">搜索历史</text>
          <text class="c999" @click="clearList">清除</text>
        </view>
        <view class="flex flex-flow-row-wrap mt24">
          <view
            v-for="(item, index) in historyList"
            :key="index"
            class="histroy-item ellipsis-1 flex align-items-center justify-content-center c666 fs28 mr16 mb16"
            @click="onHistroy(item)"
          >
            {{ item.name }}
          </view>
        </view>
      </view>
      <!--搜索结果列表内容-->
      <view v-else class="pt24 pl24 pr24 pb24">
        <view class="mt16 c333 font-weight-500 mb28">我的达人</view>
        <item v-for="(item, index) in dataList" :key="index" class="mb24" :item="item"></item>
        <no-data-com
          v-if="dataList.length === 0 && loadStatus === 'nomore'"
          title="暂无我的达人"
          padding-top="24rpx"
        ></no-data-com>
        <view class="mt16 c333 font-weight-500 mb28">不是我的达人</view>
        <item v-for="(item, index) in IsnotMyTalentList" :key="index" class="mb24" :item="item"></item>
        <no-data-com
          v-if="IsnotMyTalentList.length === 0 && loadStatus === 'nomore'"
          title="暂无达人"
          padding-top="24rpx"
        ></no-data-com>
        <u-loadmore v-else :status="loadStatus" :margin-top="24" icon-color="#FF7752" @loadmore="loadMore" />
      </view>
    </view>
    <back-app></back-app>
  </view>
</template>

<script>
import { getAuthorList } from '@/services/module/instool/talent'
import { gls, rls, sls } from '@/utils/storage'
import Item from '@/pages_instool/components/talent/item'

export default {
  name: 'Index',
  components: { Item },
  data() {
    return {
      customBar: '109rpx',
      keyword: '',
      historyList: [],
      dataList: [],
      IsnotMyTalentList: [],
      loadStatus: 'loadmore',
      pageInfo: {
        page: 1,
        total_count: 0,
        total_page: 1
      },
      showList: false
    }
  },
  onLoad() {
    this.historyList = this.gls('historyTalentList') ?? []
  },
  onReachBottom() {
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    this.getGoods()
  },
  methods: {
    // 搜索事件
    search() {
      // reportWxEvent('search_click', {})
      // 初始化参数
      this.showList = true
      this.getGoods()
      if (!this.keyword) return
      this.setList()
    },
    // 存缓存list
    setList() {
      const p = this.historyList.some((item) => {
        return item.name === this.keyword
      })
      if (p) return
      this.historyList.unshift({ name: this.keyword })
      if (this.historyList.length > 10) {
        this.historyList.pop()
      }
      this.sls('historyTalentList', this.historyList)
    },
    // 清除历史
    clearList() {
      this.historyList = []
      this.sls('historyTalentList', this.historyList)
    },
    // 获取焦点
    focus() {
      this.initPage()
      this.showList = false
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 100
      })
    },
    // 初始化
    initPage() {
      this.dataList = []
      this.IsnotMyTalentList = []
      this.pageInfo = {
        page: 1,
        total_count: 0,
        total_page: 1
      }
    },
    // 获取商品全部信息
    async getGoods() {
      this.loadStatus = 'loading'
      try {
        const page = {
          page: this.pageInfo.page,
          size: 10,
          author_nickname: this.keyword,
          searched: true
        }
        const {
          data: { data, errCode, errMsg }
        } = await getAuthorList(page)
        data.list?.forEach((item) => {
          if (item.is_your_user) {
            this.dataList.push(item)
          } else {
            this.IsnotMyTalentList.push(item)
          }
        })
        this.pageInfo = data.page_info
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: e,
          icon: 'error'
        })
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    // 加载更多
    loadMore() {
      this.getGoods()
    },
    // 点击历史记录
    onHistroy({ name }) {
      this.keyword = name
      this.showList = true
      this.getGoods()
    },
    sls,
    gls,
    rls
  }
}
</script>

<style lang="scss" scoped>
.page-query {
  min-height: 100vh;
  background: #f5f5f5;

  .histroy-item {
    max-width: 200rpx;
    padding: 0 24rpx;
    overflow: hidden;
    line-height: 60rpx;
    background: #ebebeb;
    border-radius: 30rpx;
  }
}
</style>
