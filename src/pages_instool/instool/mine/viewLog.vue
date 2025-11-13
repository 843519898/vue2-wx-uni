<template>
  <div class="page-background-F5F5F5 pt2">
    <view class="box">
      <div class="flex align-items-center justify-content-center ui-subsection-talent text-align-center">
        <div style="width: 300rpx">
          <u-subsection
            :list="dayList"
            :current="daySelectedIndex"
            mode="subsection"
            bg-color="#FFFFFF"
            active-color="#FF5110"
            @change="selectDayItem"
          />
        </div>
      </div>
      <view class="flex">
        <view
          v-for="(item, index) in totalList.slice(0, 3)"
          :key="index"
          class="flex-1 flex flex-direction-column align-items-center justify-content-center pt40"
        >
          <view class="num-font c333 fs40">{{ item.value }}</view>
          <view class="c999 fs24">{{ item.name }}</view>
        </view>
      </view>
    </view>
    <view class="box">
      <view class="flex justify-content-space-between align-items-center mb20">
        <view class="flex align-items-center">
          <image
            :src="require('@cdn?c8deb895660a')"
            style="max-width: 30rpx; max-height: 32rpx; min-width: 30rpx; min-height: 32rpx"
          ></image>
          <text class="fs28 c333 font-weight-500 ml18">查看推品日志</text>
        </view>
      </view>
      <template>
        <no-data-com v-if="!logList.length > 0" padding-top="0rpx"></no-data-com>
        <table v-else class="u-table w100p">
          <tr class="u-tr-th">
            <th><view class="pl10 c666 fs24">达人信息</view></th>
            <th><view class="pl10 c666 fs24">查看时间</view></th>
          </tr>
          <tr v-for="(item, index) in logList" :key="index">
            <td class="pl10 pr10">
              <view class="fs24 c333 ellipsis-1" @click="checkMoreName(item.nameList)">{{ item.nickname }}</view>
            </td>
            <td class="fs24 c666 pl10">{{ formatTime(item.created_at, 'YYYY-MM-DD HH:mm:ss') }}</td>
          </tr>
        </table>
      </template>
    </view>
    <view class="mt16 pb16">
      <u-loadmore :status="loadStatus" icon-color="#FF7752" bg-color="#F5F5F5" @loadmore="getLogList"></u-loadmore>
    </view>
    <u-action-sheet
      :actions="nameList"
      :show="isShowAction"
      safe-area-inset-bottom
      cancel-text="关闭"
      @close="isShowAction = false"
    ></u-action-sheet>
  </div>
</template>

<script>
import { getLogList, getMediaCount } from '@/services/module/instool/pallet'
import { concat } from 'ramda'
import { formatTime } from '@/utils/tools'

const debounce = require('lodash.debounce')
export default {
  name: 'ViewLog',
  data() {
    return {
      //日期数组
      dayList: [
        { name: '昨日', key: 1 },
        { name: '7日', key: 7 },
        { name: '30日', key: 30 }
      ],
      daySelectedIndex: 0,
      // 推广概况数组
      totalList: [
        { name: '推品次数', key: 'push_count', value: '--' },
        { name: '查看达人', key: 'talent_count', value: '--' }
      ],
      //日志列表
      logList: [],
      page_info: {
        page: 1,
        size: 20,
        total_count: 0,
        total_page: 0
      },
      loadStatus: 'loadmore',
      isShowAction: false,
      nameList: []
    }
  },
  onLoad() {
    this.getMediaCount()
    this.getLogList()
  },
  onReachBottom() {
    if (this.page_info.page > this.page_info.total_page) {
      return
    }
    this.getLogList()
  },
  methods: {
    formatTime,
    selectDayItem(index) {
      this.daySelectedIndex = index
      this.getMediaCount()
    },
    //获取媒介维度统计信息
    async getMediaCount() {
      try {
        const {
          data: { code, data, message }
        } = await getMediaCount({
          before_days: this.dayList[this.daySelectedIndex].key
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.totalList[0].value = data.media_recommend_count
        this.totalList[1].value = data.visited_author_count
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      }
    },
    //获取日志列表
    async getLogList() {
      this.loadStatus = 'loading'
      const { size, page } = this.page_info
      try {
        const {
          data: { code, data, message }
        } = await getLogList({
          page,
          size
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        data.list.forEach((item) => {
          item.nameList = item.nickname.split(',')
          // console.log(data.list)
        })
        this.logList = data?.list ?? [] |> concat(this.logList)
        this.page_info = data?.page_info
      } catch (e) {
        console.log(e)
        uni.showToast({ title: '网络错误', icon: 'error' })
      } finally {
        if (this.page_info.page >= this.page_info.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.page_info.page++
      }
    },
    //查看更多名字
    checkMoreName(list) {
      if (list.length > 1) {
        this.nameList = list.map((item) => {
          return { text: item }
        })
        this.isShowAction = true
      } else {
        uni.showToast({ title: '没有更多了', icon: 'none' })
      }
    }
  }
}
</script>

<style scoped lang="scss">
.box {
  padding: 24rpx;
  margin: 24rpx 24rpx 0;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
}

::v-deep .u-td {
  justify-content: start !important;
}

.ui-subsection-talent ::v-deep .u-subsection {
  height: 70rpx;
  padding: 4px;
  border: 2rpx solid #d1d1d1 !important;
  border-radius: 30px;

  .u-subsection__bar {
    border-top-right-radius: 30px !important;
    border-bottom-right-radius: 30px !important;
    border-bottom-left-radius: 30px !important;
    border-top-left-radius: 30px !important;
  }

  .u-subsection__item {
    border-width: 0 !important;
  }
}
</style>
