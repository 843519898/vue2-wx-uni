<template>
  <view>
    <scroll-view
      v-show="showLoadNum === 2"
      :scroll-x="true"
      enable-flex
      class="flex mt30 pb20"
      :class="getHeightClass"
    >
      <!--      <search-hot-item-->
      <!--        class="search-hot-item"-->
      <!--        :msg="hotRankMsg"-->
      <!--        trackevent-text="RealtimeExplosiveList"-->
      <!--        @loadOk="loadOk"-->
      <!--      />-->
      <div class="flex" style="width: max-content">
        <search-hot-item
          class="search-hot-item"
          :msg="historyRankMsg"
          trackevent-text="HistoricalContemporaneousList"
          @loadOk="loadOk"
        />
        <search-hot-banner-item class="search-hot-item ml-32" :msg="bannerRankMsg" @loadOk="loadOk" />
      </div>
    </scroll-view>
    <view class="space-box"></view>
    <!--    <button @click="goToPage">去测试页</button>-->
  </view>
</template>

<script>
import searchHotItem from './search-hot-item'
import searchHotBannerItem from './search-hot-banner-item'

export default {
  name: 'SearchHotList',
  components: {
    searchHotItem,
    searchHotBannerItem
  },
  data() {
    return {
      monthImg: [
        'https://cdn-static.chanmama.com/sub-module/static-file/f/6/17b3d9a1fc',
        'https://cdn-static.chanmama.com/sub-module/static-file/f/6/17b3d9a1fc',
        'https://cdn-static.chanmama.com/sub-module/static-file/3/0/a89145fb48',
        'https://cdn-static.chanmama.com/sub-module/static-file/1/a/318434f3a9',
        'https://cdn-static.chanmama.com/sub-module/static-file/d/3/426e78fabf',
        'https://cdn-static.chanmama.com/sub-module/static-file/d/f/0f13604714',
        'https://cdn-static.chanmama.com/sub-module/static-file/0/7/5d61960bed',
        'https://cdn-static.chanmama.com/sub-module/static-file/8/a/27c6d2def2',
        'https://cdn-static.chanmama.com/sub-module/static-file/d/c/85b9f6a6d5',
        'https://cdn-static.chanmama.com/sub-module/static-file/8/c/26f78129c3',
        'https://cdn-static.chanmama.com/sub-module/static-file/5/0/d0cbb13ef3',
        'https://cdn-static.chanmama.com/sub-module/static-file/5/0/d0cbb13ef3'
      ],
      hotRankMsg: {
        title: '第一时间发现爆品（近2小时）',
        titleImg: 'https://cdn-static.chanmama.com/sub-module/static-file/6/d/0bd877aea1',
        imgWidth: '160rpx',
        imgHeight: '32rpx',
        moreSrc: 'pagesC/hotCake/index',
        rank_type: 0
      },
      historyRankMsg: {
        title: '预测今年同期爆款',
        imgWidth: '260rpx',
        imgHeight: '32rpx',
        moreSrc: 'pagesC/hotCake/index',
        rank_type: 4
      },
      bannerRankMsg: {
        titleImg: 'https://cdn-static.chanmama.com/sub-module/static-file/b/8/bd7e700ac4',
        imgWidth: '240rpx',
        imgHeight: '32rpx',
        title: '优质好货，打包带走'
      },
      showLoadNum: 0 // 几个榜单就等于几才显示出来
    }
  },
  computed: {
    getHeightClass() {
      // #ifdef MP-WEIXIN
      return 'h-1200'
      // #endif
      // #ifdef H5
      return 'h-full'
      // #endif
    }
  },
  methods: {
    loadOk(rank_type) {
      this.showLoadNum += 1
    },
    goToPage() {
      uni.navigateTo({
        url: `/pagesA/goodsAnalysis/index`
      })
    }
  }
}
</script>

<style scoped lang="scss">
//::v-deep ::-webkit-scrollbar {
//  display: block !important;
//  width: 4px !important;
//  height: 4px !important;
//  color: #fff;
//}
//
///* 定义滚动条轨道 内阴影 圆角 */
//::v-deep ::-webkit-scrollbar-track {
//  background-color: #fff;
//  border-radius: 10px;
//  box-shadow: inset 0 0 10px rgb(0 0 0 / 30%);
//  box-shadow: inset 0 0 6px rgb(0 0 0 / 10%);
//}
//
///* 定义滑块 内阴影 圆角 */
//::v-deep ::-webkit-scrollbar-thumb {
//  background-color: #6d6b6b;
//  border-radius: 10px;
//  box-shadow: inset 0 0 10px rgb(0 0 0 / 30%);
//  box-shadow: inset 0 0 6px rgb(0 0 0 / 10%);
//}
//
//.box {
//  overflow-x: scroll;
//}

.space-box {
  width: 100%;
  height: 60rpx;
}
</style>
