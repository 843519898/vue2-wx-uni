<template>
  <div class="rounded-24" style="background: linear-gradient(161deg, #fff6f0 3.34%, #fff 42.09%)">
    <div class="pt-32 px-24 pb-16">
      <div class="flex justify-content-space-between align-items-center my-title">
        <div class="flex align-items-center justify-content-space-between" @click="declaOpen">
          <div class="text-#333 text-28 font-600">{{ isDateText }}概览</div>
          <img src="@cdn?e8eced87bf34" class="w-28 h-28 ml-10" alt="" />
          <!-- <div class="flex-center" @click="declaOpen">
            <div class="text-#86909C text-22 leading-24">数据说明</div>
            <img src="@cdn?113d2ff892cc" class="w-28 h-28 ml-4" alt="" />
          </div> -->
        </div>
        <div v-if="['order', 'goods', 'account'].includes(detailType)">
          <ShareBtn @click="onShare" />
        </div>
      </div>
      <div class="mt-32 relative overflow-hidden" :style="{ width: silderWidth + 'px' }">
        <div
          class="slides flex-nowrap"
          :style="{ transform: 'translateX(' + (offset + translateX) + 'px)' }"
          @touchstart="onTouchStart"
          @touchmove="onTouchMove"
          @touchend="onTouchEnd"
        >
          <div
            v-for="(item, index) in list"
            :key="index"
            class="grid grid-cols-3 gap-32 shrink-0"
            :style="{ width: silderWidth + 'px' }"
          >
            <div
              v-for="(subItem, subIndex) in item"
              :key="subItem.field"
              :class="{
                'flex justify-content-center': subIndex % 3 === 1,
                'flex justify-content-end': subIndex % 3 === 2
              }"
              @click="handleToggleShow(index, subIndex)"
            >
              <div class="w-150">
                <div class="text-#999 text-24 text-nowrap whitespace-nowrap">{{ subItem.title }}</div>
                <div class="num-font text-28 font-500">
                  {{ subItem.show ? formatField(subItem.formatType, overviewInfo[subItem.field]) : '****' }}
                </div>
                <div
                  class="mt-4 text-22 leading-24"
                  :style="{ color: saleChainRatio(chainRatioInfo[subItem.chainField]).color }"
                >
                  {{ subItem.show ? saleChainRatio(chainRatioInfo[subItem.chainField]).text : '****' }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 轮播标识点 -->
        <div class="flex justify-content-center px-8 mt-24 mb-8">
          <div class="rounded-4 h-8 bg-#F2F3F5 relative" :style="{ width: 20 * silderCount * 0.7 + 'rpx' }">
            <div
              class="h-full w-20 rounded-4 bg-#FF5628 duration-300"
              :style="{
                transform:
                  'translateX(' + (offsetIndex * (20 * 0.7 * silderCount - 20)) / (silderCount - 1) + 'rpx)'
              }"
            ></div>
          </div>
        </div>
        <!-- 水印 -->
        <img src="@cdn?9dd4541a30ff" class="absolute right-1/10 bottom-0 w-214 h-84 opacity-5" alt="" />
      </div>
    </div>
    <data-declaration-popup ref="dataDeclarationPopupRef" />
  </div>
</template>

<script>
import { commonCardColumnList, saleChainRatio, formatTypeMet, getIsShowRealPay } from '../enum'
import DataDeclarationPopup from './data-declaration-popup.vue'
import { clone } from 'ramda'
import { dateList } from '@/pagesB/earnings/enum.js'
const showColumnList = commonCardColumnList
  .filter((item) => !item.canNotEdit)
  .filter((item) => !item.notDetail)
  .filter((item) => {
    if (item.field === 'pay_goods_amount' && !getIsShowRealPay()) {
      return false
    }
    return true
  })
import ShareBtn from '../common/share-btn.vue'
export default {
  components: { DataDeclarationPopup, ShareBtn },
  props: {
    overviewInfo: {
      default: () => {},
      type: Object
    },
    chainRatioInfo: {
      default: () => {},
      type: Object
    },
    currentDateIndex: {
      default: 0,
      tyoe: Number
    },
    detailType: {
      default: () => '',
      type: String
    }
  },
  data() {
    return {
      // 将数组每6个元素分组
      list: Array.from({ length: Math.ceil(showColumnList.length / 6) }, (_, index) =>
        showColumnList.slice(index * 6, (index + 1) * 6).map((item) => ({ ...item, show: true }))
      ),
      showMore: false,
      silderWidth: 300,
      silderCount: Math.ceil(showColumnList.length / 6), //轮播数量
      offset: 0,
      offsetIndex: 0, // 轮播图下标
      startX: 0,
      endX: 0,
      translateX: 0
    }
  },
  computed: {
    isDateText() {
      let name = ''
      if (this.currentDateIndex >= 0) {
        name = dateList[this.currentDateIndex].name
      } else {
        name = '自定义周期'
      }
      return `${name}数据`
    },
    formatField() {
      return function (type, val) {
        return this.formatTypeMet(type)(val)
      }
    }
  },
  watch: {
    isDateText: {
      handler(newVal) {
        this.$emit('updateDateText', newVal)
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.$nextTick(() => {
      uni
        .createSelectorQuery()
        .in(this)
        .select('.my-title')
        .fields({ size: true }, (res) => {
          this.silderWidth = res.width
          // console.log('元素宽度：', res.width)
        })
        .exec()
    })
  },
  methods: {
    saleChainRatio,
    formatTypeMet,
    declaOpen() {
      this.$refs.dataDeclarationPopupRef.open()
    },
    onTouchStart(event) {
      this.translateX = 0
      this.startX = event.touches[0].clientX
    },
    onTouchMove(event) {
      // 跟随手滑动轮播界面
      this.endX = event.touches[0].clientX
      this.translateX = this.endX - this.startX
    },
    onTouchEnd() {
      if (Math.abs(this.translateX) > this.silderWidth / 5) {
        let sideEndNum = 0
        if (this.translateX < 0) {
          // 如果还有下一个
          if (this.offsetIndex + 1 < this.silderCount) {
            this.translateX = clone(-this.silderWidth)
            sideEndNum = clone(-this.silderWidth)
            this.offsetIndex++
          }
          // 触发切换到上一个轮播的操作
        } else {
          // 如果还有下一个
          if (this.offsetIndex - 1 >= 0) {
            this.translateX = clone(this.silderWidth)
            sideEndNum = clone(this.silderWidth)
            this.offsetIndex--
          }
          // 触发切换到下一个轮播的操作
        }
        setTimeout(() => {
          this.translateX = 0 // 重置 translateX
          this.offset = this.offset + sideEndNum
        }, 300)
      } else {
        this.translateX = 0 // 重置 translateX
      }
    },
    onShare() {
      this.$emit('onShare')
    },
    handleToggleShow(index, subIndex) {
      this.list[index][subIndex].show = !this.list[index][subIndex].show
      this.$forceUpdate()
    }
  }
}
</script>

<style lang="scss" scoped>
.-rotate-180 {
  transform: rotate(-180deg);
}

.slides {
  display: flex;
  transition: transform 0.3s ease;
}
</style>
