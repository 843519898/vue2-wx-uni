<template>
  <div class="pages fs28 c333 don-box-team">
    <div class="bg-white search-bar z-9999" :style="{ top: '0px' }">
      <div class="px-24 py-16">
        <u-search
          v-model="formState.search"
          :placeholder="isRelease ? '搜索账号名称、抖音号ID或备注' : ''"
          :show-action="false"
          :search-icon-size="16"
          search-icon="https://cdn-static.chanmama.com/sub-module/static-file/5/f/f26cb3aeec"
          bg-color="#F2F3F5"
          search-icon-color="#86909C"
          placeholder-color="#86909C"
          @clear="onSearch"
          @search="onSearch"
        ></u-search>
      </div>
    </div>
    <div
      class="flex items-center justify-between px-74 py-26 bg-#F2F3F5 sort-content z-9999"
      :style="{ top: searchHeight + 'px' }"
    >
      <div
        v-for="(item, index) in sortList"
        :key="index"
        class="flex items-center"
        @click="onOpenDownSelect(index)"
      >
        <span class="c1D2129 text-28 ellipsis-1 max-w-120" :class="{ cFF5628: currentSortIndex === index }">{{
          item
        }}</span>
        <!-- <u-icon
          name="arrow-down-fill"
          size="12"
          :color="currentSortIndex !== index ? '#C9CDD4' : '#FF5628'"
        ></u-icon> -->
        <img v-if="currentSortIndex !== index" src="@cdn?4aaf0cd380c1" class="w-16 h-10 ml-6" />
        <img v-else src="@cdn?2391c9550b07" class="w-16 h-10 ml-6" />
      </div>
    </div>
    <view class="don-box" :style="{ paddingBottom: footerBtnHeight + 'px' }">
      <u-swipe-action v-if="dataList.length > 0">
        <u-swipe-action-item
          v-for="(item, index) of dataList"
          :key="item.author_id"
          :options="options"
          :index="index"
          :threshold="100"
          @click="onClick(index)"
          @open="onOpen"
        >
          <view
            class="don-box-item-main flex flex-direction-row align-items-center justify-content-space-between"
            @click="onOpenDetail(item)"
          >
            <view class="flex align-items-center justify-content-space-between">
              <view class="flex align-items-center">
                <u-image lazy-load shape="circle" :src="item.author_avatar" width="88rpx" height="88rpx" />
                <view class="flex flex-col ml-16">
                  <view class="flex items-center mb-9">
                    <text class="fs30 c1D2129 font-bold line-height-44">
                      {{ item.author_name }}
                    </text>
                    <img
                      v-if="item.empower_type === 1"
                      :src="levalUrl(item.jx_level)"
                      class="w-56 h-28 ml-8 mb-4"
                    />
                  </view>
                  <template v-if="item.empower_type === 1">
                    <view class="flex items-center mb-9 line-height-34">
                      <text class="c4E5969 text-24">粉丝数: {{ formatBigNumber(item.follow_count) }} </text>
                      <view class="w-1 h-20 bg-#C9CDD4 mx-16"></view>
                      <text class="c4E5969 text-24">口碑分: {{ item.opinions_score }}</text>
                    </view>
                    <view class="c86909C text-24 line-height-34"
                      >{{ isRelease ? '抖音号ID' : 'ID' }}: {{ item.author_short_id }}</view
                    >
                  </template>
                  <view v-else class="c86909C fs24 flex items-center">
                    授权过期，
                    <span class="cFF474E" @click.stop="onDonPopup">去授权</span>
                    <img src="@cdn?a6172f38205f" class="w-20 h-20 ml-2" />
                  </view>
                </view>
              </view>
            </view>
          </view>
        </u-swipe-action-item>
      </u-swipe-action>
      <NoDataCom v-if="isShow && loadStatus !== 'loading'" title="暂无数据" />
      <u-loadmore
        v-else
        :margin-top="10"
        :status="loadStatus"
        icon-color="#FF7752"
        nomore-text=" "
        @loadmore="loadMoreData"
      ></u-loadmore>
      <u-toast ref="uToast" />
    </view>
    <view class="pages-foot pt18 safe-area-padding flex justify-content-center">
      <view class="add-btn mb18" @click="onDonPopup">
        <!-- <u-icon name="plus" color="#ffffff" size="15" /> -->
        <img src="@cdn?45b25ef98495" class="w-34 h-34" />
        <span class="ml-8">新增账号</span>
      </view>
    </view>

    <AuthDouPopup ref="authDouPopup" :parent-page="MINEADDDOU" @success="onSuccess" />
    <cash-remind-popup ref="cashRemindPopup" />
    <back-app></back-app>
    <order-down-select
      ref="orderDownSelectRef"
      :select-list="sortSelectList"
      is-fixed
      :is-pl="false"
      is-center
      top="180rpx"
      font-size="28rpx"
      class="absolute top-180 w-100vw"
      @onSelect="confirmChangeStatus"
      @close="onDownSelectClose"
    />
    <u-modal
      :show="douPopup"
      width="540rpx"
      round="24rpx"
      :async-close="true"
      title="确定删除吗？"
      :show-cancel-button="true"
      confirm-color="#FF5628"
      cancel-color="#86909C"
      @confirm="onDelDou"
      @cancel="douPopup = false"
    >
      <div slot="default" class="text-align-center fs28 c4E5969 line-height-44">
        {{ isRelease ? '删除后将无法抓取该抖音账号的新订单' : '' }}
      </div>
    </u-modal>
  </div>
</template>

<script>
import { getDyOperatorList, getDyTagList, getNewDouyinList, deleteDouyinItem } from '@/services/module/dou'
import { hasPath } from 'ramda'
import AuthDouPopup from '@/components/common/auth-dou-popup'
import NoDataCom from '@/components/common/no-data-com'
import CashRemindPopup from '@/pagesA/components/douyin/cash-remind-popup.vue'
import OrderDownSelect from '@/pagesA/components/order/order-down-select.vue'
import { MINEADDDOU } from '@/utils/const/parent-page'
import { formatBigNumber } from '@/utils/tools'
import { isRelease } from '@/utils/env'

export default {
  components: {
    AuthDouPopup,
    NoDataCom,
    CashRemindPopup,
    OrderDownSelect
  },
  data() {
    return {
      isRelease,
      MINEADDDOU,
      dataList: [],
      selectIndex: 0,
      douPopup: false,
      statusList: [
        {
          id: '',
          name: '全部状态'
        },
        {
          id: 'success',
          name: '授权成功'
        },
        {
          id: 'expire',
          name: '已过期'
        }
      ],
      memberList: [],
      tagList: [],
      sortList: ['授权状态', '运营人', '标签'],
      searchHeight: 0,
      sortHeight: 0,
      footerBtnHeight: 0,
      currentSortIndex: -1,
      scrollHeight: 0,
      formState: {
        page: 1,
        size: 10,
        search: '',
        empower_type: '',
        tag_unique_id: '',
        member_unique_id: ''
      },
      loading: false,
      loadStatus: 'loading',
      totalCount: 0,
      options: [
        {
          text: '删除',
          style: {
            backgroundColor: '#F03924',
            color: '#ffffff',
            'font-size': '28rpx',
            'border-radius': '0 6rpx 6rpx 0'
          }
        }
      ]
    }
  },
  computed: {
    isShow() {
      return !(this.dataList && this.dataList.length > 0)
    },
    totalHeight() {
      return this.scrollHeight - (this.searchHeight + this.sortHeight + this.footerBtnHeight)
    },
    sortSelectList() {
      const mapField = {
        0: this.statusList,
        1: this.memberList,
        2: this.tagList
      }
      return mapField[this.currentSortIndex] || []
    }
  },
  mounted() {
    this.getTagOptions()
    this.getMemberOptions()
    this.getDouyinList()
    const that = this
    // 计算系统窗口高度扣除底部按钮高度、搜索框高度、筛选框高度 = 滚动高度
    uni.getSystemInfo({
      success: function (res) {
        // 计算可滚动高度
        that.scrollHeight = res.windowHeight
      }
    })
    setTimeout(() => {
      this.calcHeight('searchHeight', '.search-bar')
      this.calcHeight('sortHeight', '.sort-content')
      this.calcHeight('footerBtnHeight', '.pages-foot')
    }, 500)
  },
  methods: {
    formatBigNumber,
    refreshDouyinList() {
      this.formState.page = 1
      this.dataList = []
      this.getDouyinList()
    },
    loadMoreData() {
      if (this.loadStatus === 'loading' || this.totalCount === this.dataList.length) return
      this.getDouyinList()
    },
    async getDouyinList() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { errCode, errMsg, data }
        } = await getNewDouyinList(this.formState)
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'error'
          })
          return
        }
        data.list.forEach((item) => {
          item.show = false
        })
        this.dataList = this.dataList.concat(data.list)
        this.totalCount = data.page_info.total_count
        this.formState.page++
      } catch (error) {
        console.log(error)
      } finally {
        if (this.dataList.length >= this.totalCount) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
      }
    },
    async getMemberOptions() {
      const {
        data: { errCode, errMsg, data }
      } = await getDyOperatorList()
      if (errCode != 0) {
        uni.showToast({
          title: errMsg,
          icon: 'error'
        })
        return
      }
      data.unshift({ unique_id: '', name: '全部运营人' })
      this.memberList = data.map((i) => ({ id: i.unique_id, name: i.name }))
    },
    async getTagOptions() {
      const {
        data: { errCode, errMsg, data }
      } = await getDyTagList()
      if (errCode != 0) {
        uni.showToast({
          title: errMsg,
          icon: 'error'
        })
        return
      }
      data.unshift({ unique_id: '', name: '全部标签' })
      this.tagList = data.map((i) => ({ id: i.unique_id, name: i.name }))
    },
    calcHeight(key, className) {
      const query = uni.createSelectorQuery().in(this)
      query
        .select(className)
        .boundingClientRect((data) => {
          if (data) {
            this[key] = data.height // 获取节点高度
          }
        })
        .exec()
    },
    onDonPopup() {
      this.$refs.authDouPopup.onOpen()
    },
    onSuccess(author_id) {
      this.$emit('auth-success')
    },
    hasPath,
    confirmChangeStatus(item) {
      const mapField = {
        0: '授权状态',
        1: '运营人',
        2: '标签'
      }
      const mapKey = {
        0: 'empower_type',
        1: 'member_unique_id',
        2: 'tag_unique_id'
      }
      if (item.id) {
        this.$set(this.sortList, this.currentSortIndex, item.name)
      } else {
        this.$set(this.sortList, this.currentSortIndex, mapField[this.currentSortIndex])
      }
      if (this.currentSortIndex !== -1) {
        this.formState[mapKey[this.currentSortIndex]] = item.id
      }
      this.currentSortIndex = -1
      this.onSearch()
    },
    onSearch() {
      this.formState.page = 1
      this.dataList = []
      this.getDouyinList()
    },
    onDownSelectClose(index) {
      if (index <= 0) {
        this.currentSortIndex = -1
      }
    },
    onOpenDownSelect(index) {
      this.currentSortIndex = index
      this.$refs.orderDownSelectRef.open()
      this.$refs.orderDownSelectRef.reset()
    },
    onOpenDetail(item) {
      // 将item中的数据传递到详情页面的query
      uni.navigateTo({
        url: `/pagesA/douyin/detail?unique_id=${item.unique_id}&empower_type=${item.empower_type}`,
        events: {
          // 监听子页面的事件
          onRefresh: () => {
            this.refreshDouyinList()
          }
        }
      })
    },
    onClick(index) {
      this.selectIndex = index
      this.douPopup = true
    },
    onOpen(index) {
      // 先将正在被操作的swipeAction标记为打开状态，否则由于props的特性限制，
      // 原本为'false'，再次设置为'false'会无效
      this.dataList[index].show = true
      this.dataList.map((val, idx) => {
        if (index != idx) this.dataList[idx].show = false
      })
    },
    async onDelDou() {
      try {
        const { unique_id } = this.dataList[this.selectIndex]
        const {
          data: { errCode, errMsg }
        } = await deleteDouyinItem({ tiktok_unique_id: unique_id })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'error'
          })
          return
        }
        uni.showToast({
          title: '操作成功',
          icon: 'success'
        })
        this.dataList.splice(this.selectIndex, 1)
        this.dataList.forEach((val, idx) => {
          this.dataList[idx].show = false
        })
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        this.douPopup = false
      }
    },
    levalUrl(jx_leval) {
      const mapUrlField = {
        O: require('@cdn?7974a54e4b91'),
        1: require('@cdn?578feb8df719'),
        2: require('@cdn?acc338bb74c2'),
        3: require('@cdn?004d29fff367'),
        4: require('@cdn?1f5196b3611b'),
        5: require('@cdn?78fd46606ac7'),
        6: require('@cdn?e9cf2eb98976'),
        7: require('@cdn?58e1e06ddd96')
      }
      return mapUrlField[jx_leval] || require('@cdn?7974a54e4b91')
    }
  }
}
</script>

<style lang="scss" scoped>
.pages {
  width: 100vw;
  min-height: 100vh;
  background-color: #f2f3f5;

  .sort-content,
  .search-bar {
    position: sticky;
  }
}

.don-box {
  width: initial;
  padding: 0 24rpx 24rpx;

  .don-box-item {
    overflow: hidden;
    border: 1rpx solid #d1d1d1;
    border-radius: 8rpx;
  }

  .don-box-item-main {
    // height: 110rpx;
    padding: 34rpx 32rpx;
    background-image: url('~@cdn?91dc754fc42b');
    background-repeat: no-repeat;
    background-size: cover;
    border-radius: 24rpx 0 0 24rpx;
    box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
  }
}

.pages-foot {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 999;
  padding-top: 18rpx;
  background-color: #f2f3f5;

  .add-btn {
    display: flex;
    width: 375rpx;
    height: 80rpx;
    line-height: 80rpx;
    color: #fff;
    text-align: center;
    background: #ff5628;
    border-radius: 40rpx;
    justify-content: center;
    align-items: center;
  }
}
</style>
