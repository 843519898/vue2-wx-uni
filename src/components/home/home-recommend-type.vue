<template>
  <div class="pl24 pr24 pb16 relative pt16 relative" :class="{ shadow: isCeiling }" style="background: #f6f6f6">
    <!--    :style="{ background: topStyleBg }"-->
    <scroll-view
      v-if="categoryList.length > 0"
      scroll-x
      :scroll-left="scrollLeft + 'px'"
      scroll-with-animation
      class="w-full h-48 scroll-view-hidden"
      style="background: #f6f6f6"
    >
      <div class="flex w100p">
        <div
          v-for="(item, index) in categoryList"
          :key="index"
          class="flex-between category-box"
          :class="[currentIndex === index ? 'selected' : '', 'category-item-' + index]"
          @click="changeIndex(index)"
        >
          <div v-if="index === 0" class="mr10 flex-center">
            <img v-if="currentIndex === index" src="@cdn?cf898c6ca517" class="w-28 h-28" />
            <img v-else src="@cdn?7387732076ad" style="width: 28rpx; height: 28rpx" />
          </div>
          <!-- <div
            v-show="index != 0 && currentIndex === index"
            class="img-bg shrink-0"
            :style="'background-image: ' + categoryImg"
          ></div> -->
          <div v-if="index === 0">
            <div class="fs24 flex-center" :class="[currentIndex === index ? 'text-#FFF' : 'c727a8f']">
              {{ categoryText(item) }}
            </div>
          </div>
          <div v-else>
            <!-- 如果四个字的时候，切换会有一个僵硬跳动，这里使用淡入淡出效果 -->
            <div
              class="fs24 common-text flex-center -mt-2"
              :class="currentIndex === index ? 'text-#FFF' : 'c727a8f'"
            >
              <div class="ellipsis-1">{{ categoryText(item) }}</div>
            </div>
            <!-- <div
              class="fs24 cff5628 selected-text opacity0 flex-center"
              :class="{ opacity1: currentIndex === index }"
            >
              <div class="ellipsis-1">{{ categoryText(item) }}</div>
            </div> -->
          </div>
        </div>
        <div style="height: 48rpx; min-width: 68rpx"></div>
      </div>
    </scroll-view>
    <div class="flex-center add-box" :style="{ background: topStyleBg }" @click.stop="onJumpLike">
      <img src="@cdn?25f74b391f1e" style="width: 28rpx; height: 28rpx" />
    </div>
    <div v-if="currentIndex !== 0" class="grid grid-template-columns-4 grid-gap-18 mt-24">
      <template v-if="!isHotRankCategory">
        <div
          v-for="(item, index) in queryTypeList"
          :key="index"
          class="bg-f h-50 flex-center fs-20 rounded-40 border-solid"
          :class="[
            item.select ? 'bg-[#FFECE7] text-[#FF5628] border-[#FF5628]' : 'border-[#D1D1D1] text-[#666666]'
          ]"
          style="border-width: 0.75px"
          @click="onClickTypeList(item, index)"
        >
          {{ item.name }}
        </div>
      </template>
      <template v-else>
        <div
          v-for="(item, index) in rankTypeList"
          :key="index"
          class="bg-f h-50 flex-center fs-20 rounded-40 border-solid"
          :class="[
            item.rank_type === rankType
              ? 'bg-[#FFECE7] text-[#FF5628] border-[#FF5628]'
              : 'border-[#D1D1D1] text-[#666666]'
          ]"
          style="border-width: 0.75px"
          @click="onClickRankTypeList(item, index)"
        >
          {{ item.name }}
        </div>
      </template>
    </div>
    <div
      v-if="isComputedPage && showPopupMore && !isTwoPalletPopup"
      class="absolute top-130 h-170 w-428 right-44 bg-gradient-to-b from-[#FF6B40] to-[#FF9C72] z-100 rounded-l-12 rounded-br-12 pt-18 pl-24 pr-24"
    >
      <img src="@cdn?97c798c81441" class="w-28 h-20 absolute -top-15 right-0" />
      <div class="cfff font-weight-500 fs-22">没有合适的商品？您可以调整货盘策略， 我们将重新为您推品</div>
      <div class="flex justify-content-space-between align-items-center mt-18 nowrap">
        <span class="cfff fs-20" @click="onClosePopup">我知道了</span>
        <div>
          <u-button
            type="primary"
            color="#ffffff"
            shape="circle"
            :custom-style="{
              width: '120rpx',
              height: '48rpx',
              color: '#FF5628',
              fontSize: '20rpx'
            }"
            @click="() => onClickAdd('/pagesA/myDirection/myDirection')"
            >立即调整
          </u-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getHomeCategoryList } from '@/services/module/column'
import { cmmRoutes } from '@/routes'
import { reportWxEvent, trackEvent } from '../../common/event'
import timeout from '@/utils/timeout'
import { mapGetters } from 'vuex'
import { solveCdnImgUrlResize, throttle } from '@/utils/tools'

export default {
  name: 'HomeRecommendType',
  props: {
    result: {
      type: Array,
      default: () => []
    },
    isComputedPage: {
      type: Boolean,
      default: () => false
    },
    isTwoPalletPopup: {
      type: Boolean,
      default: () => false
    },
    showDataList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      categoryList: [],
      scrollLeft: 0,
      currentIndex: 1,
      topStyleBg: 'rgba(248, 249, 250)',
      topStyleBorder: 'rgba(255, 255, 255)',
      isCeiling: false,
      showPopupMore: true,
      queryTypeList: [
        {
          name: '免费素材',
          select: false
        },
        {
          name: '创作灵感多',
          select: false
        },
        {
          name: '佣金高',
          select: false
        },
        {
          name: '销量高',
          select: false
        }
      ],
      rankTypeList: [
        {
          name: '新兴榜',
          rank_type: 1
        },
        {
          name: '潜力榜',
          rank_type: 2
        },
        {
          name: '热销榜',
          rank_type: 3
        },
        {
          name: '好货榜',
          rank_type: 4
        }
      ],
      rankType: 1
    }
  },
  computed: {
    ...mapGetters('user', ['token']),
    isHotRankCategory() {
      const item = this.categoryList[this.currentIndex]
      if (item?.pallet_type == 5 && item?.pallet_name == '爆品榜') {
        return true
      } else {
        return false
      }
    },
    categoryImg() {
      return `linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.9) 75%, rgba(255, 255, 255, 1) 95%, rgba(255, 255, 255, 1) 100%), url(${
        solveCdnImgUrlResize(80, this.showDataList[0]?.cover) ||
        'https://cdn-static.chanmama.com/sub-module/static-file/c/9/f2b5425f7c'
      })`
    }
  },
  mounted() {
    this.getCategoryList()
    // if (this.token) {
    // } else {
    // this.categoryList = [{ category_name: '综合', id: 0 }]
    // }
    reportWxEvent('cicadachoosehome_view_listofpallets')
    trackEvent('CicadaChooseHome', 'View', 'Listofpallets')
    reportWxEvent('cicadachoosehome_view_comprehensivelist')
    trackEvent('CicadaChooseHome', 'View', 'ComprehensiveList')
  },
  methods: {
    onClosePopup() {
      reportWxEvent('palletlistguidetoadjustpalletbubbles_click_adjustnow')
      trackEvent('PalletListGuidetoAdjustPalletBubbles', 'Click', 'AdjustNow')
      this.showPopupMore = false
    },
    onClickAdd(url) {
      reportWxEvent('palletlistguidetoadjustpalletbubbles_click_nexttime')
      trackEvent('PalletListGuidetoAdjustPalletBubbles', 'Click', 'Nexttime')
      this.showPopupMore = false
      if (!this.token) {
        uni.navigateTo({
          url: '/pagesA/common/login/index'
        })
        return
      }
      uni.navigateTo({
        url
      })
    },
    onClickRankTypeList(item, index) {
      console.log(item, 'item')
      this.rankType = item.rank_type
      this.$emit('getGoods', {
        rank_type: item.rank_type,
        need_recommend_reason: 1,
        need_tag_list: 1,
        is_rank: true
      })
    },
    onClickTypeList(item, index) {
      item.select = !item.select
      if (index === 2) {
        this.queryTypeList[3].select = false
      }
      if (index === 3) {
        this.queryTypeList[2].select = false
      }
      this.$emit('getGoods', {
        jx_material_status: this.queryTypeList[0].select ? 2 : 0,
        author_count_filter: this.queryTypeList[1].select ? 2 : 0,
        sort_column: this.queryTypeList[2].select
          ? 'activity_cos_ratio'
          : this.queryTypeList[3].select
          ? 'order_count'
          : ''
      })
    },
    // 获取近1小时的数据
    async getCategoryList() {
      try {
        const {
          data: { data, errCode }
        } = await getHomeCategoryList()
        if (errCode != 0) {
          return
        }
        this.currentIndex = 1
        this.scrollLeft = 0
        const tempArr = [{ pallet_name: '综合', pallet_type: 1 }]
        this.categoryList = [...tempArr, ...(data ?? [])] || []
      } catch (e) {
        console.log(e)
      }
    },
    changeIndex: throttle(async function (index) {
      if (this.currentIndex === index) return
      if (index === 0) {
        reportWxEvent('cicadachoosehome_view_comprehensivelist')
        trackEvent('CicadaChooseHome', 'View', 'ComprehensiveList')
      } else {
        reportWxEvent('cicadachoosehome_view_listofpallets')
        trackEvent('CicadaChooseHome', 'View', 'Listofpallets')
      }
      const lastIndex = this.currentIndex
      this.currentIndex = index
      if (index + 1 > this.categoryList.length - 2 && index > 3 && lastIndex === 0) {
        await timeout(350)
        this.scrollLeft = 98 * this.categoryList.length
      } else {
        this.scrollLeft = 98 * index + 45 - 195 //98: 每个块的宽度+右边距 45: 展开大块一半的宽度 160: 屏幕的一半
      }
      if (!this.isHotRankCategory) {
        this.$emit(
          'getGoods',
          {
            pallet_type: this.categoryList[index]?.pallet_type ?? 0,
            preference_category_id: this.categoryList[index]?.id ?? 0
          },
          this.currentIndex,
          this.categoryList[index]?.pallet_name ?? ''
        )
      } else {
        this.$emit(
          'getGoods',
          {
            rank_type: this.rankType,
            need_recommend_reason: 1,
            need_tag_list: 1,
            is_rank: true
          },
          this.currentIndex,
          this.categoryList[index]?.pallet_name ?? ''
        )
      }
    }, 500),
    categoryText(item) {
      return item?.pallet_name
      // const txt = item?.preference_key ? item?.preference_key : item?.category_name
      // const tempArr = txt.split('-')
      // if (tempArr[tempArr.length - 1]) {
      //   if (tempArr[tempArr.length - 1] === '其他') {
      //     return txt
      //   } else {
      //     return tempArr[tempArr.length - 1]
      //   }
      // } else {
      //   return tempArr[0]
      // }
    },
    onJumpLike() {
      reportWxEvent('cicadachoosehome_click_addpallet')
      trackEvent('CicadaChooseHome', 'Click', 'Addpallet')
      if (!this.token) {
        uni.navigateTo({
          url: '/pagesA/common/login/index'
        })
        return
      }
      cmmRoutes.nav2_myDirection()
      // if (this.result[0]?.existPreferenceCategory) {
      //   cmmRoutes.nav2_myDirection()
      // } else {
      //   this.$emit('isHasDou')
      // }
    },
    onScroll(top) {
      let bgColor = 0
      bgColor += top.scrollTop / 340
      // this.topStyleBg = `rgba(248, 249, 280, ${bgColor})`
      let colorNum = Math.floor(top.scrollTop / 42.5)
      let color = (colorNum >= 8 ? 8 : colorNum) + 247
      this.topStyleBg = `rgb(${color}, ${color}, ${color})`
      let borderColorNum = Math.floor(top.scrollTop / 23)
      let borderColor = 255 - (borderColorNum >= 15 ? 15 : borderColorNum)
      this.topStyleBorder = `rgb(${borderColor}, ${borderColor}, ${borderColor})`
      this.isCeiling = top.scrollTop >= 450
    }
  }
}
</script>

<style lang="scss" scoped>
.c727a8f {
  color: #727a8f;
}

.shadow {
  box-shadow: 0 12rpx 22rpx rgb(147 147 147 / 15%);
}

.category-box {
  position: relative;
  display: flex;
  height: 48rpx;
  min-width: 180rpx;
  // min-width: 120rpx;
  // padding: 26rpx 20rpx;
  padding: 0 24rpx;
  margin-right: 16rpx;
  line-height: 48rpx;
  background: #fff;
  border-radius: 12rpx;
  box-sizing: border-box;
  transition: all 0.3s;
  justify-content: center;
  align-items: center;
}

.common-text {
  // position: absolute;
  // top: 0rpx;
  // right: 25rpx;
  // width: 76rpx;
  // height: 80rpx;
  // line-height: 34rpx;
  // transition: all 0.3s;
}

.textLong {
  right: 18rpx;
}

.selected-text {
  // width: 98rpx;
  // height: 80rpx;
  // font-weight: 600;
}

.selected {
  min-width: 180rpx;
  // padding: 0 24rpx 0 0;
  // justify-content: space-between;
  // padding: 0 0 0 0;
  background: #ff5628;
}

.img-bg {
  width: 60rpx;
  height: 60rpx;
  margin-right: 10rpx;
  overflow: hidden;
  background: no-repeat center top / 100% 100%;
  border-radius: 12rpx;
  box-sizing: border-box;
}

.textLen4 {
  right: 34rpx;
  width: 68rpx;
  text-align: center;
}

.textLen5 {
  right: 26rpx;
  width: 68rpx;
  text-align: center;
}

.right-text {
  right: 20rpx;
  width: 68rpx;
  text-align: center;
}

.category-item-0 {
  min-width: 136rpx;
  padding-right: 20rpx;
  padding-left: 20rpx;
}

.add-box {
  position: absolute;
  top: 16rpx;
  right: 0;
  width: 92rpx;
  height: 48rpx;
}

.textAnimation {
  transition: all 0.3s;
}

.opacity0 {
  opacity: 0;
}

.opacity1 {
  opacity: 1;
}
</style>
