<template>
  <div class="pt48 pl30 pr30 pb24">
    <u-swipe-action>
      <u-swipe-action-item
        v-for="item in list"
        :key="item.report_id"
        :options="options1"
        @click="() => onDelItem(item.report_id)"
      >
        <div
          class="h-120 flex justify-content-space-between align-items-center pl32 pr22"
          @click.stop="onClickDetail(item)"
        >
          <div class="flex">
            <img :src="item.avatar" class="w-76 h-76 rounded-full" />
            <div class="ml28 flex flex-direction-column justify-content-space-between">
              <div class="c333 fs28 font-weight-500">
                <div class="ellipsis-1 max-w-250">{{ item.nickname }}</div>
              </div>
              <div class="c999 fs24 mt6">抖音号:{{ item.unique_id }}</div>
            </div>
          </div>
          <div class="flex flex-direction-column align-items-end">
            <div class="c333 fs28 num-font font-weight-600">¥{{ formatNumber(item.author_amount) }}</div>
            <div class="c999 fs24">{{ item.created_at }}</div>
          </div>
        </div>
        <div class="h-2 bg-[#F1F1F1]"></div>
      </u-swipe-action-item>
    </u-swipe-action>
    <no-data-com v-if="list.length === 0 && loadStatus === 'nomore'"></no-data-com>
    <u-loadmore
      v-else
      :margin-top="24"
      :status="loadStatus"
      icon-color="#FF7752"
      @loadmore="getHistoryList"
    ></u-loadmore>
  </div>
</template>
<script>
import { deleteEvaluationLog, getEvaluationLog } from '../../services/module/evaluation'
import { concat } from 'ramda'
import { formatNumber, getNumberShow } from '@/utils/tools'

export default {
  data() {
    return {
      list: [],
      options1: [
        {
          text: '删除',
          style: {
            backgroundColor: '#FF3433',
            color: '#fff',
            fontSize: '24rpx'
          }
        }
      ],
      page_info: {
        page: 1,
        size: 12,
        total_page: 0
      },
      loadStatus: 'loadmore'
    }
  },
  onLoad() {
    this.getHistoryList()
  },
  onReachBottom() {
    if (this.page_info.page > this.page_info.total_page) {
      return
    }
    this.getHistoryList()
  },
  methods: {
    formatNumber,
    async getHistoryList() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, errCode }
        } = await getEvaluationLog({
          ...this.page_info
        })
        this.page_info = data?.page_info
        this.list = data?.list |> concat(this.list)
      } catch (e) {
        console.log(e)
      } finally {
        if (this.page_info.page >= this.page_info.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.page_info.page++
      }
    },
    async onDelItem(report_id) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await deleteEvaluationLog({
          report_id: report_id
        })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '删除成功',
          icon: 'none'
        })
        this.onResetList()
      } catch (e) {
        console.log(e)
      }
    },
    onResetList() {
      this.page_info = {
        page: 1,
        size: 12,
        total_page: 0
      }
      this.list = []
      this.getHistoryList()
    },
    onClickDetail({ report_id, author_id, expire }) {
      if (expire) {
        uni.showToast({
          title: '查看失败，请确认账号是否授权状态哦～',
          icon: 'none'
        })
        return
      }
      uni.navigateTo({
        url: `/pagesB/valuation/result?report_id=${report_id}&author_id=${author_id}`
      })
    }
  }
}
</script>

<style scoped lang="scss"></style>
