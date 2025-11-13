<!-- 出单构成 -->
<template>
  <div class="bg-f rounded-24">
    <div class="pt-32 px-24 pb-30 relative">
      <div class="flex justify-content-space-between align-items-center">
        <div class="text-#1D2129 text-28 font-600">出单构成</div>
        <div v-if="onlyOne" class="h-60 w-144 rounded-30 bg-#f5f5f5 text-#666 text-25 leading-60 text-center">
          渠道分布
        </div>
        <div v-else class="w-300 rounded-94 bg-#f5f5f5 relative">
          <div class="m-6 relative">
            <div
              class="bg-#fff w-144 h-48 rounded-40 absolute top-0 left-0 transition-[left] duration-300"
              :class="{ 'left-144': currentIndex === 1 }"
            ></div>
            <div class="grid grid-cols-2 relative">
              <div
                v-for="(item, index) in tagsList"
                :key="index"
                class="flex-center text-24 text-#4E5969 h-48"
                :class="{ 'text-#FF5628': index === currentIndex }"
                @click="chooseType(index)"
              >
                {{ item }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="pie-box flex justify-content-space-between relative">
          <div class="w-4/10 relative h-full">
            <uni-ec-canvas
              ref="uni-ec-canvas"
              :force-use-old-canvas="forceUseOldCanvas"
              class="in-block uni-ec-canvas"
              :canvas-id="'uni-ec-canvas'"
              :ec="setData()"
              @inited="initedChart"
            ></uni-ec-canvas>
          </div>

          <div class="flex-1 h-full flex align-items-center ml-34 relative">
            <div class="w-full mt-40">
              <div
                v-for="(item, index) in take(3)(categoryList)"
                :key="index"
                class="flex align-items-center mb16 justify-content-space-between text-24 flex-1"
              >
                <div class="flex align-items-center">
                  <div :style="{ background: item.color }" class="rounded-4 w-16 h-16 mr10 shrink-0"></div>
                  <text class="fs24 text-#86909C">{{ item.name }}</text>
                </div>
                <div class="text-#1D2129 text-24 num-font font-500 whitespace-nowrap">
                  {{ item.money }}<span class="font-400">元（{{ item.rate }}%）</span>
                </div>
              </div>
            </div>
          </div>
          <img src="@cdn?9dd4541a30ff" class="absolute right-1/10 bottom-0 w-214 h-84 opacity-10" alt="" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import echartOption from '../pie-chart-option'
import { descend, forEach, join, map, prop, slice, sort, split, take } from 'ramda'
import Vue from 'vue'
import { getNumberShow, formatPenny } from '@/utils/tools.js'
/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas'

export default {
  components: {
    uniEcCanvas
  },
  props: {
    onlyOne: {
      default: false,
      type: Boolean
    },
    tagsList: {
      default: () => {
        return ['渠道分布', '类目分布']
      },
      type: Array
    },
    channelData: {
      default: () => [],
      type: Array
    },
    categoryData: {
      default: () => [],
      type: Array
    }
  },
  data() {
    return {
      currentIndex: 0
    }
  },
  computed: {
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
    },
    categoryList() {
      let list = []
      let dataList = this.currentIndex === 0 ? this.channelData : this.categoryData
      dataList = dataList |> sort(descend(prop('value2')))
      const keyColorList = ['#FF7853', '#FFA071', '#FFBC9B', '#F5F5F5']
      const othorsColor = keyColorList[keyColorList.length - 1]
      dataList.forEach((item, index) => {
        const objItem = {
          name: item.name,
          color: item.name === '其他' ? othorsColor : keyColorList[index],
          rate: item.value2,
          money: getNumberShow(formatPenny(item.value1, false))
        }
        list.push(objItem)
      })
      return list
    }
  },
  watch: {
    categoryList: {
      deep: true,
      handler() {
        this.$nextTick(() => {
          this.$refs['uni-ec-canvas'].init()
        })
      }
    }
  },
  methods: {
    take,
    formatPenny,
    getNumberShow,
    setData() {
      return echartOption(this.categoryList |> slice(0, 3) |> sort(descend(prop('rate'))))
    },
    initedChart() {},
    chooseType(index) {
      this.currentIndex = index
    }
  }
}
</script>

<style lang="scss" scoped>
.pie-box {
  width: 100%;
  min-height: 276rpx;

  .uni-ec-canvas {
    width: 276rpx;
    height: 276rpx;
  }
}
</style>
