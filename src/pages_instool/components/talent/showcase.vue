<template>
  <view class="pb24">
    <view v-if="auth_type === 0 || auth_type === 1" class="text-align-center">
      <no-data-com title="未授权无数据"></no-data-com>
    </view>
    <view v-else-if="auth_type === 3" class="text-align-center">
      <no-data-com title="已授权但过期，无数据"></no-data-com>
    </view>
    <template v-else>
      <view class="pt26 pl24 pr24">
        <showcase-item v-for="(item, index) in dataList" :key="index" :shop-item="item" @onShare="onShare" />
      </view>
      <u-loadmore :status="loadStatus" :margin-top="24" icon-color="#FF7752" @loadmore="loadMore" />
    </template>
  </view>
</template>

<script>
import { getStoreList } from '@/services/module/instool/talent'
import { concat } from 'ramda'
import ShowcaseItem from './showcase-item'

export default {
  name: 'Showcase',
  components: { ShowcaseItem },
  props: {
    author_id: {
      type: String,
      default: () => {
        return ''
      }
    }
  },
  data() {
    return {
      loadStatus: 'loading',
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 0
      },
      dataList: [],
      auth_type: undefined
    }
  },
  methods: {
    async getShowCase() {
      try {
        this.loadStatus = 'loading'
        const {
          data: {
            data: { list, page_info, auth_type }
          }
        } = await getStoreList({
          author_id: this.author_id,
          ...this.pageInfo
        })
        this.dataList = list |> concat(this.dataList)
        this.pageInfo = page_info
        this.auth_type = auth_type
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
    loadMore() {
      if (this.pageInfo.page < this.pageInfo.total_page) {
        this.pageInfo.page++
        this.getShowCase()
      }
    },
    onShare() {
      this.$emit('onShare')
    }
  }
}
</script>

<style scoped></style>
