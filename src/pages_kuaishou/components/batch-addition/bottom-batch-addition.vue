<template>
  <div
    :style="{ zIndex: zIndex }"
    class="fixed bottom-0 safe-area-padding bg-#fff w-full h-100 flex-center"
    style="border-top: 1rpx #e3e4e5"
  >
    <div class="px-30 flex items-center justify-between w-full">
      <div class="flex items-center">
        <img
          v-if="checkAll && !isIndeterminate"
          class="w-36 h-36"
          src="@cdn?d096184e5e25"
          alt=""
          @click="selectAll(false)"
        />
        <img
          v-else-if="isIndeterminate"
          class="w-36 h-36"
          src="@cdn?cccd51e0b3fb"
          alt=""
          @click="selectAll(true)"
        />
        <img v-else class="w-36 h-36" src="@cdn?113b26cc9b7e" alt="" @click="selectAll(true)" />
        <div class="ml-16 text-28 c4E5969">全选({{ selectNum }}/{{ total }})</div>
        <div v-if="total === maxNum" class="relative">
          <div v-if="tooltipShow" class="absolute -top-70 left-50% translate-x-50% w-346 h-68 flex justify-center">
            <div class="c-#fff text-28 z-1 mt-8">每次最多可选{{ maxNum }}个商品</div>
            <img class="absolute top-0 left-0 w-346 h-68" src="@cdn?1c90ff561902" alt="" />
          </div>
          <img class="w-28 h-28 ml-8" src="@cdn?7fd1d5826a66" alt="" @click="poppverShow" />
        </div>
      </div>
      <div class="flex items-center">
        <!-- <div class="flex flex-col items-center" @click="copyLink">
          <img class="w-36 h-36" src="@cdn?9a324275731f" alt="" />
          <div class="text-20 c-#333 mt-5">复制链接</div>
        </div> -->
        <div class="ml-48">
          <div
            class="w-176 h-80 flex-center font-500 text-#FFF text-28 rounded-92 bg-primary"
            @click="addShowcase"
          >
            加入货架
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { MAX_LIMIT_EDIT_NUM } from '@/pages_kuaishou/const/enum'
export default {
  props: {
    total: {
      type: Number,
      default() {
        return 0
      }
    },
    selectNum: {
      type: Number,
      default() {
        return 0
      }
    },
    maxNum: {
      type: Number,
      default() {
        return MAX_LIMIT_EDIT_NUM
      }
    },
    zIndex: {
      type: Number,
      default() {
        return 2000
      }
    }
  },
  data() {
    return {
      checkAll: false,
      isIndeterminate: false,
      firstTotalMax: true,
      tooltipShow: false,
      timeOut: null
    }
  },
  computed: {
    dataChange() {
      const { total, selectNum } = this
      return { total, selectNum }
    }
  },
  watch: {
    dataChange: {
      handler(v) {
        this.checkAll = this.selectNum != 0 && this.selectNum == this.total
        this.isIndeterminate = this.selectNum != 0 && this.selectNum < this.total
        if (this.total === this.maxNum && this.firstTotalMax) {
          this.firstTotalMax = false
          this.poppverShow()
        }
      },
      deep: true
    }
  },
  methods: {
    selectAll(val) {
      this.checkAll = val
      this.$emit('selectAll', val)
    },
    copyLink() {
      this.$emit('copyLink')
    },
    addShowcase() {
      this.$emit('addShowcase')
    },
    poppverShow() {
      this.timeOut && clearTimeout(this.timeOut)
      this.tooltipShow = true
      this.timeOut = setTimeout(() => {
        this.tooltipShow = false
      }, 5000)
    }
  }
}
</script>
<style scoped lang="scss"></style>
