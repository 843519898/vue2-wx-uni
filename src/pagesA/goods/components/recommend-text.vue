<template>
  <div v-if="topicList.length > 0" class="details-card">
    <template v-if="topicList.length > 0">
      <div class="details-title">热门话题TOP10</div>
      <div class="mt40">
        <table class="u-table w100p">
          <tr class="u-tr-th">
            <th>话题名称</th>
            <th>关联视频</th>
            <th>占比</th>
          </tr>
          <tr v-for="(item, index) in topicList" :key="index">
            <td class="table-ellipsis">
              <div style="width: 150rpx" class="ellipsis-1">{{ item.text }}</div>
            </td>
            <td>{{ getNumberShow(item.aweme_count) }}</td>
            <td>
              <div style="width: 90rpx">
                <u-line-progress
                  :percentage="item.rate * 100"
                  inactive-color="#ECEDEE"
                  :show-text="false"
                  height="16rpx"
                >
                </u-line-progress>
              </div>
              <span class="ml10">{{ Math.round(item.rate * 100) }}%</span>
            </td>
          </tr>
        </table>
      </div>
    </template>
  </div>
</template>

<script>
import { copyToClipboard } from '@/utils/tools'
import { getHotComment, getHotTopic } from '../../../services/module/product'
import { getNumberShow } from '@/utils/tools.js'

export default {
  name: 'RecommendText',
  props: {
    dataInfo: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  data() {
    return {
      commentsList: [],
      page_info: {
        page: 1,
        size: 5
      },
      topicList: []
    }
  },
  watch: {
    dataInfo(newVal, oldVal) {
      this.getGetList(newVal)
      this.getGetTopic(newVal)
    }
  },
  methods: {
    copyToClipboard,
    getNumberShow,
    // 获取热门文案
    async getGetList({ product_id }) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getHotComment({
          product_id,
          ...this.page_info
        })
        this.commentsList = data?.list
        this.page_info = data?.page_info
        this.$emit('changeTotal', data?.page_info?.total_count)
      } catch (e) {
        console.log(e)
      }
    },
    async getGetTopic({ product_id }) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getHotTopic({
          product_id
        })
        this.topicList = data
        if (data.length > 0) {
          this.$emit('changeHotTopic', data.length)
        }
      } catch (e) {
        console.log(e)
      }
    },
    onNextPage() {
      if (this.page_info.total_page > this.page_info.page) {
        this.page_info.page++
      } else {
        this.page_info.page = 1
      }
      this.getGetList(this.dataInfo)
    }
  }
}
</script>

<style lang="scss" scoped>
.score {
  height: 52rpx;
  background: #ff7878;
  border-radius: 12rpx;
}

.copy {
  height: 46rpx;
  max-width: 88rpx;
  min-width: 88rpx;
  background: #f7f7f7;
  border-radius: 38rpx;
}

.text-button {
  width: 166rpx;
  height: 56rpx;
  border: 2rpx solid #d8d8d8;
  border-radius: 28rpx;
}

::v-deep .u-line-progress__line {
  background: linear-gradient(270deg, #5adfca 0%, #2cb9a2 100%);
}
</style>
