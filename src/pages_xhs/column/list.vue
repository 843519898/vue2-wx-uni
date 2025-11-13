<template>
  <div class="page-background-F5F5F5 pt24 pb24 safe-area-inset-bottom">
    <view class="type-image ml24 mr24 mb24">
      <!--      <image src="@cdn?b91dfe5de224" style=";width: 100%;border-radius: 16rpx"></image>-->
    </view>
    <view class="swiper-banner pl24 pr24 pb24">
      <view v-for="(item, index) in dataList" :key="index" class="box">
        <view class="flex align-items-center justify-content-space-between pl16 pr16" style="height: 80rpx">
          <text class="fs28 c333 font-weight-600">{{ item.banner.name }}</text>
          <view class="flex align-items-center">
            <text class="fs24 cff7752 mr8" @click="onColumn(item, FROMINDEX_MINIPROGRAM_HOME_HOT_TOPIC)"
              >更多</text
            >
            <image :src="require('@cdn?4de05ae86d88')" style="width: 8rpx; height: 14rpx"></image>
          </view>
        </view>
        <view class="pb16 grid grid-gap-16 grid-template-columns-2 pl16 pr16">
          <column-item
            v-for="(columnItem, columnIndex) in take(2)(item.product_list)"
            :key="columnIndex"
            :item="columnItem"
            type="large"
            width="145rpx"
            :from_index="FROMINDEX_MINIPROGRAM_HOME_HOT_TOPIC"
          ></column-item>
        </view>
      </view>
    </view>
    <view class="pb24">
      <u-loadmore :status="loadStatus" icon-color="#FF7752" @loadmore="addRandomData"></u-loadmore>
    </view>
    <back-app></back-app>
  </div>
</template>

<script>
import { take } from 'ramda'
import { bannerPage } from '@/services/module/column'
import ColumnItem from '@/pages_xhs/components/good/column-item'
import { cmmRoutes } from '@/routes'
import { FROMINDEX_MINIPROGRAM_HOME_HOT_TOPIC } from '@/utils/const/from-index'

export default {
  components: { ColumnItem },
  data() {
    return {
      FROMINDEX_MINIPROGRAM_HOME_HOT_TOPIC,
      dataList: [],
      loadStatus: 'loadmore',
      page_info: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 0
      },
      loadingBanner: false
    }
  },
  onLoad(option) {
    this.getBanner()
  },
  onReachBottom() {
    if (!this.page_info || this.loadStatus === 'loading') return
    if (this.page_info.page > this.page_info.total_page) {
      return
    }
    this.getBanner()
  },
  methods: {
    async getBanner() {
      this.loadStatus = 'loading'
      try {
        const {
          data: { data, errCode, errMsg }
        } = await bannerPage(this.page_info)
        this.dataList = this.dataList.concat(data.list)
        this.page_info = data.page_info
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        if (this.page_info.page >= this.page_info.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.page_info.page++
      }
    },
    addRandomData() {
      this.$nextTick(() => {
        this.getBanner()
      })
    },
    onColumn({ banner }, from_index) {
      cmmRoutes.nav2_column(banner.id, from_index)
    },
    initPage() {
      this.dataList = []
      this.page_info = {
        page: 1,
        total_count: 0,
        total_page: 1
      }
    },
    take
  }
}
</script>

<style lang="scss" scoped>
.type-image {
  height: 210rpx;
  overflow: hidden;
  background: url('~@cdn?b91dfe5de224');
  background-size: 100% auto;
  border-radius: 16rpx;
  box-shadow: 0 10px 100rpx -10rpx rgb(255 119 82 / 50%);
}

.swiper-banner {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-gap: 24rpx;
}

.box {
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
  flex: 1;
}
</style>
