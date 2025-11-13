<template>
  <div
    v-if="modelShow"
    class="fixed left-0 top-0 right-0 bootom-0 w-screen"
    :class="[show ? 'h-screen' : 'h-0']"
    @click="onClose"
  >
    <div class="fixed left-0 right-0 bg-f box" :style="{ top: top + 'px' }">
      <div class="px-24 overflow-y-auto" :style="{ 'max-height': scrollAreaHeightPx + 'px' }">
        <div
          v-for="(item, index) in list"
          :key="index"
          class="flex align-items-center h-100 justify-content-space-between select-item"
          @click.stop="itemClick(item)"
        >
          <div class="text-#333 text-24 leading-32" :class="{ 'text-#FF5628': item.check }">
            {{ item.text + item.descAscText }}
          </div>
          <div>
            <img v-if="item.check" src="@cdn?2f46221d1151" class="w-24 h-24" alt="" />
            <div v-else class="w-2 h-2"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    scrollAreaHeightPx: {
      default: 250,
      type: [Number, String]
    }
  },
  data() {
    return {
      list: [],
      show: false,
      modelShow: false,
      top: 0
    }
  },
  methods: {
    itemClick(obj) {
      this.list = this.list.map((item) => {
        return {
          ...item,
          check: item.key === obj.key
        }
      })
      this.$emit('ok', obj)
      this.onClose()
    },
    async getDomTop(whichIn, select) {
      return new Promise((resolve) => {
        uni
          .createSelectorQuery()
          .in(whichIn)
          .select(select)
          .boundingClientRect(function (rect) {
            if (rect) {
              resolve(rect.top)
            } else {
              resolve(null)
            }
          })
          .exec()
      })
    },
    open(className, list) {
      this.list = list
      this.modelShow = true
      this.show = true

      this.$nextTick(() => {
        uni
          .createSelectorQuery()
          .in(this)
          .select(className)
          .boundingClientRect(function (rect) {
            console.log({ rect })
            if (rect) {
              // resolve(rect.top)
            } else {
              // resolve(null)
            }
          })
          .exec()
      })

      // const { y, height } = parentRef.getBoundingClientRect()
      // this.top = Math.floor(y + height)
    },
    onClose() {
      this.show = false
      setTimeout(() => {
        this.modelShow = false
      }, 310)
    }
  }
}
</script>

<style lang="scss" scoped>
.box {
  padding-bottom: 10px;
  border-radius: 0 0 8px 8px;
  transition: height ease-in-out 0.3s;
}

.select-item {
  &:not(:last-child) {
    box-shadow: 0 1px 0 0 #ebebeb;
  }
}
</style>
