<template>
  <div class="pages fs28 c333 don-box-team">
    <u-navbar
      v-if="!isInMiniProgram"
      title="小红书号管理"
      :title-style="{ fontWeight: 'bold' }"
      :safe-area-inset-top="true"
    >
      <div slot="left" class="u-nav-slot flex items-center w-300! outline-none">
        <img src="@cdn?15d6b26c473a" class="w-48 h-48" @click="onBackpage" />
      </div>
    </u-navbar>
    <div
      class="bg-white search-bar z-99"
      :style="{
        top: topHeight + 'px'
      }"
    >
      <div class="px-24 py-16">
        <u-search
          v-model="searchStr"
          placeholder="请输入小红书号名称或UID"
          show-action
          :height="40"
          :search-icon-size="16"
          search-icon="https://cdn-static.chanmama.com/sub-module/static-file/5/f/f26cb3aeec"
          :action-style="{ color: '#1D2129' }"
          bg-color="#F2F3F5"
          search-icon-color="#86909C"
          placeholder-color="#86909C"
          @clear="onSearch"
          @search="onSearch"
          @custom="onSearch"
        ></u-search>
      </div>
    </div>
    <view
      class="don-box"
      :style="{
        paddingBottom: footerBtnHeight + 'px',
        paddingTop: topHeight + rpx2px(24) + 'px'
      }"
    >
      <u-swipe-action v-if="dataList.length > 0">
        <u-swipe-action-item
          v-for="(item, index) of dataList"
          :key="item.author_id"
          :options="options"
          :index="index"
          :threshold="100"
          @click="onClick(index)"
        >
          <view class="don-box-item-main flex flex-direction-row align-items-center justify-content-space-between">
            <view class="flex align-items-center justify-content-space-between">
              <view class="flex align-items-center">
                <u-image lazy-load shape="circle" :src="item.avatar_medium" width="88rpx" height="88rpx" />
                <view class="flex flex-col ml-16">
                  <view class="flex items-center mb-9">
                    <text class="fs30 c1D2129 font-bold line-height-44">
                      {{ item.nickname }}
                    </text>
                    <!-- <img v-if="item.type === 2" :src="levalUrl(item.jx_level)" class="w-56 h-28 ml-8 mb-4" /> -->
                  </view>
                  <template v-if="item.type === 2">
                    <!-- <view class="flex items-center mb-9 line-height-34">
                      <text class="c4E5969 text-24">粉丝数: {{ formatBigNumber(item.total_fans_cnt) }} </text>
                    </view> -->
                    <view class="flex items-center mb-9 line-height-34">
                      <text class="c4E5969 text-24">UID: {{ item.author_id }} </text>
                    </view>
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
      <div v-if="isShow && !loading" class="flex flex-col items-center justify-center mt-140">
        <img src="@cdn?4523130f9751" class="w-194 h-160 mb-30" />
        <div class="c86909C fs28 font-weight-400">抱歉，暂无小红书号～</div>
      </div>
      <view v-if="loading" class="w100p flex align-items-center justify-content-center pt10">
        <u-loading-icon text="正加载中..." text-size="14" color="#FF7752" text-color="#606266" />
      </view>
    </view>
    <view class="pages-foot pt18 safe-area-padding flex justify-content-center bg-white">
      <view class="add-btn mb18" @click="onDonPopup">
        <!-- <u-icon name="plus" color="#ffffff" size="15" /> -->
        <img src="@cdn?45b25ef98495" class="w-34 h-34" />
        <span class="ml-8">新增小红书号</span>
      </view>
    </view>

    <AuthDouPopup ref="authDouPopup" :parent-page="MINEADDDOU" @success="onSearch" />
    <back-app></back-app>
    <u-modal
      :show="douPopup"
      width="540rpx"
      round="24rpx"
      :async-close="true"
      title="确定删除小红书号"
      :show-cancel-button="true"
      confirm-color="#FF5628"
      cancel-color="#86909C"
      @confirm="onDelDou"
      @cancel="douPopup = false"
    >
      <div slot="default" class="text-align-center fs28 c4E5969 line-height-44">删除后将无法添加商品至小清单</div>
    </u-modal>
  </div>
</template>

<script>
import Vue from 'vue'
import { authList, authDelete } from '@/services/module/xhs'
import { hasPath } from 'ramda'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import { MINEADDDOU } from '@/utils/const/parent-page'
import { formatBigNumber, rpx2px } from '@/utils/tools'
import { ACCOUNT_PAGE_URL } from '@/store/modules/platform'
import globalGestureMixin from '@/mixins/globalGestureMixin'
import store from '@/store'
import { platformEnum } from '@/store/modules/platform'

export default {
  components: {
    AuthDouPopup
  },
  mixins: [globalGestureMixin],
  data() {
    return {
      MINEADDDOU,
      dataList: [],
      selectIndex: 0,
      douPopup: false,
      searchHeight: 0,
      footerBtnHeight: 0,
      scrollHeight: 0,
      searchStr: '',
      loading: false,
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
      ],
      ACCOUNT_PAGE_URL,
      topHeight: do {
        //#ifdef MP-WEIXIN
        44 + Vue.prototype.statusBar - 1
        //#endif
        //#ifdef H5
        Vue.prototype.isInMiniProgram
          ? 0
          : Vue.prototype.isInApp
          ? 44 + (Vue.prototype.isInAndroidWebView ? 0 : Vue.prototype.statusBar - 1)
          : 44
        //#endif
      },
      isInMiniProgram: Vue.prototype.isInMiniProgram
    }
  },
  computed: {
    isShow() {
      return !(this.dataList && this.dataList.length > 0)
    },
    totalHeight() {
      return this.scrollHeight - (this.searchHeight + this.footerBtnHeight)
    }
  },
  onLoad() {
    store.commit('platform/setCurrentPlatform', platformEnum.XIAOHONGSHU)
  },
  mounted() {
    this.getKuaishouList()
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
      this.calcHeight('footerBtnHeight', '.pages-foot')
    }, 500)
  },
  async onPullDownRefresh() {
    await this.getKuaishouList()
    uni.stopPullDownRefresh()
  },
  methods: {
    rpx2px,
    formatBigNumber,
    refreshDouyinList() {
      this.dataList = []
      this.getKuaishouList()
    },
    async getKuaishouList() {
      try {
        this.loading = true
        const {
          data: { errCode, errMsg, data }
        } = await authList({ keyword: this.searchStr })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'error'
          })
          return
        }
        this.dataList = data.list.map((item) => {
          item.show = false
          return {
            ...item,
            ...item.info
          }
        })
      } catch (error) {
        console.log(error)
      } finally {
        this.loading = false
      }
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
    hasPath,
    onSearch() {
      this.dataList = []
      this.getKuaishouList()
    },
    onClick(index) {
      this.selectIndex = index
      this.douPopup = true
    },
    async onDelDou() {
      try {
        const { author_id } = this.dataList[this.selectIndex]
        const {
          data: { errCode, errMsg }
        } = await authDelete({ author_id })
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
    },
    onBackpage() {
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped>
.pages {
  width: 100vw;
  min-height: 100vh;
  background-color: #f6f6f6;

  .search-bar {
    position: sticky;
  }
}

.don-box {
  width: initial;
  padding: 24rpx;

  .don-box-item {
    overflow: hidden;
    border: 1rpx solid #d1d1d1;
    border-radius: 8rpx;
  }

  .don-box-item-main {
    height: 100%;
    padding: 32rpx;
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
    width: 690rpx;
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

.don-box-team {
  ::v-deep {
    .u-swipe-action-item {
      border-radius: 23rpx !important;
    }

    .u-swipe-action-item__right__button__wrapper {
      border-radius: 0 24rpx 24rpx 0 !important;
    }

    .u-swipe-action-item__content {
      background-color: #fff !important;
    }

    .u-swipe-action-item + .u-swipe-action-item {
      margin-top: 16rpx;
    }

    .u-modal__title {
      font-size: 36rpx !important;
      font-weight: 500;
      line-height: 50rpx;
      color: #1d2129 !important;
    }

    .u-modal__content {
      padding: 24rpx 24rpx 48rpx !important;
    }

    .u-navbar__content__left--hover {
      opacity: 1 !important;
    }
  }
}
</style>
