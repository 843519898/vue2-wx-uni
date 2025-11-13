<template>
  <view>
    <u-navbar
      :left-icon-size="0"
      :border-bottom="false"
      :background="{ backgroundColor: '#FFF' }"
      z-index="9999"
      placeholder
    >
      <div
        slot="center"
        class="w100p h100p c333 fs34 font-weight-500 nowrap flex align-items-center justify-content-center"
      >
        达人
      </div>
    </u-navbar>
    <view class="pt16 pl24 pr24 bg-f" style="position: sticky; z-index: 999" :style="{ top: customBar }">
      <div class="flex items-center h-80 px-24" @click="onClickSearch">
        <div class="bg-#F9F9F9 rounded-full self-stretch flex-1 flex items-center p-20">
          <img src="@cdn?bb625b845774" class="w-30 h-30" />
          <div class="ml-10 text-28 text-#606266">搜索达人昵称/抖音号</div>
        </div>
        <div class="ml-20 text-28 text-#303133">搜索</div>
      </div>
      <view class="flex align-items-center mt14">
        <u-tabs
          :list="list"
          :scrollable="false"
          :current="current"
          :active-style="{ color: '#FF5110', fontSize: '28rpx', fontWeight: 500 }"
          :inactive-style="{ fontSize: '24rpx' }"
          line-color="#FF5110"
          :item-style="{ height: '88rpx', width: '190rpx' }"
          class="flex-4"
          @change="change"
        >
        </u-tabs>
        <view class="flex-5 flex align-items-center justify-content-end" @click="onClickSelect">
          <img src="@cdn?33f7e25e15f8" style="width: 32rpx; height: 32rpx" />
          <text class="fs24 c333 ml8">筛选</text>
        </view>
      </view>
    </view>
    <view class="pl24 pr24 pb24 pt24">
      <item v-for="(item, index) in dataList" :key="index" :item="item"></item>
      <no-data-com v-if="dataList.length === 0 && loadStatus !== 'loading'" title="暂无达人"></no-data-com>
      <u-loadmore v-else :status="loadStatus" :margin-top="24" icon-color="#FF7752" @loadmore="loadMore" />
    </view>
    <picker-popup ref="pickerPopup" @select="onSelect" />
    <div class="fixed flex align-items-center justify-content-center br50p cart-box" @click="goPallet">
      <img src="@cdn?4be081fbdfa1" style="width: 110rpx; height: 122rpx" />
    </div>
  </view>
</template>

<script>
import Item from '@/pages_instool/components/talent/item'
import { getAuthorList } from '@/services/module/instool/talent'
import { clone, concat, join, map } from 'ramda'
import PickerPopup from '@/pages_instool/components/talent/picker-popup'
import { getInstoolType } from '@/services/module/instool/goods'
import Vue from 'vue'

export default {
  name: 'Talent',
  components: { PickerPopup, Item },
  data() {
    return {
      loadStatus: 'loading',
      customBar: Vue.prototype.statusBar + 44 + 'px',
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 0
      },
      bring_product_category: [],
      jx_level: [],
      list: [
        {
          name: '今日待跟进'
        },
        {
          name: '全部达人'
        }
      ],
      current: 0,
      dataList: [],
      tabList: []
    }
  },
  mounted() {
    this.getType()
    // setTimeout(() => {
    //   this.goPallet()
    // }, 200)
  },
  methods: {
    goPallet() {
      uni.navigateTo({
        url: '/pages_instool/instool/goods/pallet'
      })
    },
    onShowFunction() {
      this.onReset()
    },
    async getApiList() {
      try {
        this.loadStatus = 'loading'
        const res = await getAuthorList({
          unfollowed: this.current === 0,
          ...this.pageInfo,
          bring_product_category: this.bring_product_category |> join(','),
          jx_level:
            this.jx_level
            |> map((i) => {
              return i.split('')[1]
            })
            |> join(',')
        })
        if (!res) {
          uni.showToast({
            title: '权限不足',
            icon: 'none'
          })
          return
        }
        const {
          data: {
            data: { list, page_info }
          }
        } = res
        this.dataList = list |> concat(this.dataList)
        this.pageInfo = page_info
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      }
    },
    // 获取类目数据
    async getType() {
      try {
        const res = await getInstoolType()
        if (!res) {
          uni.showToast({
            title: '权限不足',
            icon: 'none'
          })
          return
        }
        const {
          data: { data, errCode }
        } = res
        this.tabList = data ?? []
      } catch (e) {
        console.log(e)
      }
    },
    loadMore() {
      if (this.pageInfo.page < this.pageInfo.total_page) {
        this.pageInfo.page++
        this.getApiList()
      }
    },
    refresh() {
      if (!this.$refs.pickerPopup.show) {
        this.onReset()
      }
      uni.stopPullDownRefresh()
    },
    onReset() {
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 0
      }
      this.dataList = []
      this.getApiList()
    },
    resetSelect() {
      this.bring_product_category = []
      this.jx_level = []
    },
    change({ index }) {
      this.current = index
      this.resetSelect()
      this.onReset()
    },
    onClickSearch() {
      uni.navigateTo({
        url: '/pages_instool/instool/talent/query'
      })
    },
    onClickSelect() {
      this.$refs.pickerPopup.onOpen(this.tabList, clone(this.bring_product_category), clone(this.jx_level))
    },
    onSelect(bring_product_category, jx_level) {
      this.bring_product_category = bring_product_category
      this.jx_level = jx_level
      this.onReset()
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .u-tab-item {
  font-size: 24rpx;
}

.cart-box {
  right: 24rpx;
  bottom: 15%;
  z-index: 100;
}
</style>
