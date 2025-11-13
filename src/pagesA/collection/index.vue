<template>
  <div class="page-background-F5F5F5 fs24 w100p overflow-hidden">
    <div v-show="current === 0" class="pl24 pr24 bg-f">
      <u-search
        v-model="search_str"
        :show-action="true"
        action-text="搜索"
        :animation="false"
        :height="40"
        placeholder="输入商品名称/链接、商品ID查询"
        bg-color="#F9F9F9"
        search-icon="https://cdn-static.chanmama.com/sub-module/static-file/7/8/2622135979"
        style="width: 100%"
        @search="onQuery"
        @custom="onQuery"
        @clear="onQuery('')"
      />
    </div>
    <div v-show="current === 1" class="pl24 pr24 bg-f">
      <u-search
        v-model="video_search_str"
        :show-action="true"
        action-text="搜索"
        :animation="false"
        :height="40"
        placeholder="输入视频标题查询"
        bg-color="#F9F9F9"
        search-icon="https://cdn-static.chanmama.com/sub-module/static-file/7/8/2622135979"
        style="width: 100%"
        @search="onVideoQuery"
        @custom="onVideoQuery"
        @clear="onVideoQuery('')"
      />
    </div>
    <div class="w100p bg-f pb6">
      <u-tabs
        :list="list"
        :scrollable="false"
        :current="current"
        :active-style="{ color: '#333' }"
        :inactive-style="{ color: '#666' }"
        line-color="#FF5628"
        @change="change"
      ></u-tabs>
    </div>
    <div v-if="current === 0">
      <NoDataCom v-if="dataList.length === 0 && loadStatus === 'nomore'" />
      <view v-else class="goods-list-warp mb200">
        <view class="goods-list ml24">
          <view v-for="(item, index) in dataList" :key="index" class="flex u-flex-nowrap">
            <view
              v-show="batchMode"
              class="flex justify-content-center align-items-center"
              style="width: 76rpx; height: 208rpx"
            >
              <view
                :class="[addList.includes(index) ? '' : 'cx-border-4', 'br50p mr16']"
                style="width: 44rpx; height: 44rpx"
                @click="handleClickBatchItem(index)"
              >
                <image
                  v-show="addList.includes(index)"
                  :src="require('@cdn?fbd239d42c86')"
                  style="width: 100%; height: 100%"
                />
              </view>
            </view>
            <view class="goods-item mb24">
              <u-swipe-action>
                <u-swipe-action-item
                  :key="index"
                  :show="item.show"
                  :index="index"
                  :options="btnOptions"
                  btn-width="70"
                  bg-color="unset"
                  :disabled="batchMode"
                  @click="onSwipeClick($event, index)"
                  @open="onSwipeOpen"
                >
                  <collection-goods-item :item="item" @addUser="addOneUser"></collection-goods-item>
                </u-swipe-action-item>
              </u-swipe-action>
            </view>
          </view>
        </view>
        <u-loadmore :status="loadStatus" icon-color="#FF7752" @loadmore="addRandomData"></u-loadmore>
      </view>
    </div>
    <div v-else>
      <NoDataCom v-if="videoList.length === 0 && loadStatusVideo === 'nomore'" />
      <view v-else class="goods-list-warp mb200">
        <view class="goods-list ml24">
          <view v-for="(item, index) in videoList" :key="index" class="flex u-flex-nowrap">
            <!--            <view v-show="batchMode" class="flex justify-content-center align-items-center" style="width: 76rpx;height: 208rpx;">-->
            <!--              <view :class="[addList.includes(index)?'':'cx-border-4','br50p mr16']" style="width: 44rpx;height: 44rpx;" @click="handleClickBatchItem(index)">-->
            <!--                <image :src="require('@cdn?fbd239d42c86')" style="width: 100%;height: 100%;" v-show="addList.includes(index)"/>-->
            <!--              </view>-->
            <!--            </view>-->
            <view class="goods-item mb24">
              <u-swipe-action>
                <u-swipe-action-item
                  :key="index"
                  :show="item.show"
                  :index="index"
                  :options="btnOptions"
                  btn-width="70"
                  bg-color="unset"
                  :disabled="batchMode"
                  @click="onSwipeClick($event, index)"
                  @open="onSwipeOpen"
                >
                  <video-goods-item :item="item"></video-goods-item>
                </u-swipe-action-item>
              </u-swipe-action>
            </view>
          </view>
        </view>
        <u-loadmore :status="loadStatusVideo" icon-color="#FF7752" @loadmore="addRandomData"></u-loadmore>
      </view>
    </div>
    <view
      v-if="current === 0 && isRelease"
      class="fixed b0 w100p bg-f safe-area-padding flex justify-content-center align-items-center"
      style="z-index: 9999; height: 120rpx"
    >
      <view
        v-show="!batchMode"
        class="btn-bgff7 flex justify-content-center align-items-center cfff br43 fs28"
        style="width: 702rpx; height: 85rpx"
        @click.stop="changeBatchMode"
        >批量上架橱窗</view
      >
      <view v-show="batchMode" class="flex w100p align-items-center justify-content-space-between">
        <view class="flex align-items-center ml24" @click.stop="addAll">
          <image
            v-if="addList.length === filterList.length"
            class="mr16"
            :src="require('@cdn?fbd239d42c86')"
            style="width: 44rpx; height: 44rpx"
          />
          <view v-else class="br50p mr16 cx-border-4" style="width: 44rpx; height: 44rpx"></view>
          <text class="fs32 c333">全选</text>
        </view>
        <view class="flex btnArea fs28 mr24">
          <view class="cancel flex justify-content-center align-items-center" @click.stop="changeBatchMode">
            <text class="cff7752">取消</text>
          </view>
          <view class="addUser flex justify-content-center align-items-center cfff" @click.stop="batchSelected"
            >批量上架</view
          >
        </view>
      </view>
    </view>
    <u-modal
      :show="collectPopup"
      :async-close="true"
      :show-cancel-button="true"
      confirm-color="#FF7752"
      @confirm="onDelCollect"
      @cancel="collectPopup = false"
    >
      <div slot="default" class="text-align-center fs30 c666">您确认要取消收藏么?</div>
    </u-modal>
    <dou-showcase-popup
      ref="douShowcasePopup"
      :title="isRelease ? '选择抖音号' : '请选择'"
      :from_index="INDEX_COLLECT_ADDSHOWCASE"
      :add_source="SOURCE_MINIPROGRAM_COLLECT_SHOWCASE_ADD"
    />
    <showcase-result-popup ref="showcaseResultPopup" />
    <back-app></back-app>
  </div>
</template>

<script>
// import { favList } from '@/services/module/collect'
import { isRelease } from '@/utils/env'
import NoDataCom from '@/components/common/no-data-com'
import { cmmRoutes } from '@/routes'
import DouShowcasePopup from '@/components/common/dou-showcase-popup'
import showcaseResultPopup from '@/components/common/showcase-result-popup'
import { mapGetters } from 'vuex'
import { formatPenny, lastPageRoute } from '@/utils/tools'
import { SOURCE_MINIPROGRAM_COLLECT_SHOWCASE_ADD } from '@/utils/const/add-source'
import { FROMINDEX_MINIPROGRAM_COLLECT_GOOD, INDEX_COLLECT_ADDSHOWCASE } from '@/utils/const/from-index'
import { delFav, favProductList } from '@/services/module/collect'
import { deleteVideoFav, getVideoFavList } from '@/services/module/video'
import VideoGoodsItem from './components/video-goods-item'
import CollectionGoodsItem from './components/collection-goods-item'
import { trackEvent } from '@/common/event'
import { pluck } from 'ramda'
export default {
  components: {
    CollectionGoodsItem,
    VideoGoodsItem,
    DouShowcasePopup,
    NoDataCom,
    showcaseResultPopup
  },
  data() {
    return {
      isRelease,
      FROMINDEX_MINIPROGRAM_COLLECT_GOOD,
      SOURCE_MINIPROGRAM_COLLECT_SHOWCASE_ADD,
      INDEX_COLLECT_ADDSHOWCASE,
      dataList: [],
      collectPopup: false,
      selectId: '',
      selectIndex: 0,
      btnOptions: [
        {
          text: ' 取消收藏',
          style: {
            backgroundColor: '#F03924',
            color: '#ffffff',
            'font-size': '28rpx',
            'border-radius': '0 16rpx 16rpx 0'
          }
        }
      ],
      batchMode: false, //批量收藏模式
      addList: [],
      loadStatus: 'loadmore',
      search_str: '',
      video_search_str: '',
      pageInfo: {
        page: 1,
        total_count: 0,
        total_page: 1
      },
      list: [
        {
          name: '商品'
        },
        {
          name: '视频'
        }
      ],
      current: 0,
      videoList: [],
      pageVideoInfo: {
        page: 1,
        size: 6,
        total_count: 0,
        total_page: 1
      },
      loadStatusVideo: 'loadmore'
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    isShow() {
      return !(this.dataList && this.dataList.length > 0)
    },
    filterList() {
      return this.dataList.filter((item) => item.promotion_status === 2)
    }
  },

  onLoad() {
    this.onReset()
    this.getData()
    this.getVideoList()
    this.$nextTick(() => {
      this.$refs?.douShowcasePopup.updataLength()
      if (!this.info?.phone) {
        this.$refs?.douShowcasePopup.onClose()
      }
    })
    const pages = getCurrentPages()
    const page = pages[pages.length - 1]
    if (page.data?.backSuccessInfo) {
      this.$refs?.douShowcasePopup.getData()
      // #ifdef MP-WEIXIN
      page.setData({
        backSuccessInfo: false
      })
      // #endif
    }
  },
  async onPullDownRefresh() {
    await this.getData()
    uni.stopPullDownRefresh()
  },
  methods: {
    onQuery(search_str) {
      console.log({ search_str })
      this.search_str = search_str
      this.getData(true, true)
    },
    onVideoQuery(search_str) {
      this.video_search_str = search_str
      this.getVideoList(true, true)
    },
    change({ index }) {
      console.log('change', index)
      this.current = index
    },
    onSwipeClick(e, index) {
      console.log('onSwipeClick', index)
      this.selectIndex = index
      this.collectPopup = true
    },
    onSwipeOpen(index) {
      // 先将正在被操作的swipeAction标记为打开状态，否则由于props的特性限制，
      // 原本为'false'，再次设置为'false'会无效
      this.dataList[index].show = true
      this.dataList.map((val, idx) => {
        if (index != idx) this.dataList[idx].show = false
      })
    },
    onClick(item) {
      this.collectPopup = true
      this.selectId = item.product_id
    },
    onNavigateTo(url) {
      uni.navigateTo({
        url
      })
    },
    async getData(firstPage = false, clearList = false) {
      this.loadStatus = 'loading'
      if (clearList) {
        this.dataList = []
      }
      if (firstPage) {
        this.pageInfo.page = 1
      }
      try {
        const pageInfo = {
          search_str: this.search_str,
          page: this.pageInfo.page,
          size: 6
        }
        const {
          data: { data, errCode, errMsg }
        } = await favProductList(pageInfo)
        const list = data.list.map((item) => {
          item.show = false
          return item
        })
        this.dataList = [...this.dataList, ...list]
        console.log(this.dataList)
        this.pageInfo = data.page_info
        this.list[0].name = `商品（${this.pageInfo.total_count}）`
      } catch (e) {
        console.log('err', e)
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    async getVideoList(firstPage = false, clearList = false) {
      try {
        if (clearList) {
          this.videoList = []
        }
        if (firstPage) {
          this.pageVideoInfo.page = 1
        }
        const {
          data: { data, errCode, errMsg }
        } = await getVideoFavList({
          ...this.pageVideoInfo,
          title: this.video_search_str
        })
        this.videoList = [
          ...this.videoList,
          ...data.list.map((item) => {
            item.show = false
            return item
          })
        ]
        this.pageVideoInfo = data.page_info
        this.list[1].name = `视频（${this.pageVideoInfo.total_count}）`
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageVideoInfo.page >= this.pageVideoInfo.total_page) {
          this.loadStatusVideo = 'nomore'
        } else {
          this.loadStatusVideo = 'loadmore'
        }
        this.pageVideoInfo.page++
      }
    },
    onReachBottom() {
      if (this.current === 0) {
        if (this.pageInfo.page > this.pageInfo.total_page) {
          return
        }
        this.loadMore()
      } else {
        if (this.pageVideoInfo.page > this.pageVideoInfo.total_page) {
          return
        }
        this.getVideoList()
      }
    },
    async onDelCollect() {
      if (this.current === 0) {
        try {
          const product_id = this.dataList[this.selectIndex]?.product_id
          const {
            data: { data, errCode, errMsg }
          } = await delFav({
            product_id
          })
          if (errCode == 0) {
            uni.showToast({
              title: '取消收藏成功',
              icon: 'success'
            })
            this.onReset()
            this.getData()
            this.collectPopup = false
          }
        } catch (e) {
          console.log(e)
        } finally {
          this.collectPopup = false
        }
      } else {
        try {
          const aweme_id = this.videoList[this.selectIndex]?.aweme_id
          const {
            data: { data, errCode, errMsg }
          } = await deleteVideoFav({
            aweme_id
          })
          if (errCode === 0) {
            uni.showToast({
              title: '取消收藏成功',
              icon: 'success'
            })
            this.onReset()
            this.getVideoList()
            this.collectPopup = false
          }
        } catch (e) {
          console.log(e)
        } finally {
          this.collectPopup = false
        }
      }
    },
    onReset() {
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 100
      })
      if (this.current === 0) {
        this.dataList = []
        this.pageInfo = {
          page: 1,
          size: 6,
          total_count: 0,
          total_page: 1
        }
      } else {
        this.videoList = []
        this.pageVideoInfo = {
          page: 1,
          size: 6,
          total_count: 0,
          total_page: 1
        }
      }
    },
    onClickItem(item, index) {
      if (this.batchMode) {
        this.handleClickBatchItem(index)
      } else {
        if (item.promotion_status !== 2) {
          uni.showToast({
            title: '该商品已下架',
            icon: 'none'
          })
          return
        }
        this.onJumpDetail(item)
      }
    },
    onJumpDetail(item) {
      const endTime = new Date(item.promotion_end_time)
      const nowTime = new Date()
      if (nowTime > endTime) {
        uni.showToast({
          title: '商品已过期',
          icon: 'none'
        })
        return
      }
      cmmRoutes.nav2_goods_detail(
        {
          product_id: item.product_id,
          from_index: FROMINDEX_MINIPROGRAM_COLLECT_GOOD
        },
        {
          cover: item.cover ?? ''
        }
      )
    },
    changeBatchMode() {
      this.addList = []
      this.batchMode = !this.batchMode
    },
    handleClickBatchItem(index) {
      if (this.dataList[index].promotion_status !== 2) {
        return
      }
      if (this.addList.includes(index)) {
        let newList = [...this.addList]
        newList.splice(newList.indexOf(index), 1)
        this.addList = newList
      } else {
        this.addList = [...this.addList, index]
      }
    },
    addAll() {
      if (this.addList.length !== this.filterList.length) {
        this.addList = [
          ...this.dataList.map((item, index) => index).filter((item) => this.dataList[item].promotion_status === 2)
        ]
      } else {
        this.addList = []
      }
    },
    // 批量上架
    batchSelected() {
      if (this.addList.length === 0) {
        uni.showToast({
          title: '请选择商品',
          icon: 'none'
        })
        return
      }
      console.log('addList', this.addList)
      this.addUser()
      this.changeBatchMode()
    },
    addUser() {
      if (!this.info?.phone) {
        cmmRoutes.nav2_login()
        return
      }
      let dataInfo = this.dataList.filter((item, index) => this.addList.includes(index))
      this.trackList(dataInfo)
      this.$refs.douShowcasePopup.onOpen(dataInfo)
    },
    addOneUser(item) {
      this.trackList([item])
      this.$refs.douShowcasePopup.onOpen([item])
    },
    trackList(list) {
      // 20240307 埋点
      let idOpt = list.map((idt) => {
        return {
          refer_url: lastPageRoute(),
          product_id: idt.product_id,
          resource: INDEX_COLLECT_ADDSHOWCASE,
          product_label: idt?.tag_list ?? [] |> pluck('name')
        }
      })
      let idOtpString = idOpt.map((item) => JSON.stringify(item))
      trackEvent('MineCollect', 'Click', 'Addshowcase', `${idOtpString.join(',')}`)
    },
    addRandomData() {
      this.$nextTick(() => {
        this.loadMore()
      })
    },
    // 加载更多
    async loadMore() {
      await this.getData()
    },
    formatPenny
  }
}
</script>

<style lang="scss" scoped>
.goods-list {
  padding: 24rpx 0 1rpx;

  .goods-item {
    width: 702rpx;
    overflow: hidden;
    background-color: #fff;
    border-radius: 16rpx;
    box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
  }

  .goods-item-main {
    width: 702rpx;
  }

  .goods-title {
    height: 120rpx;
  }

  .goods-btn {
    height: 80rpx;
  }
}

.btnArea {
  .cancel {
    width: 200rpx;
    height: 85rpx;
    background: linear-gradient(90deg, rgb(255 135 85 / 24%) 0%, rgb(255 178 100 / 24%) 100%);
    border-radius: 50px 0 0 50px;
  }

  .addUser {
    width: 200rpx;
    height: 85rpx;
    background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
    border-radius: 0 50px 50px 0;
  }
}
</style>
