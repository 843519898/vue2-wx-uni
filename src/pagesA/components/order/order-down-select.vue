<template>
  <div v-if="selectFlag" :style="{ position: !isFixed ? 'absolute' : 'fixed', top: top }" class="z-999">
    <div
      class="absolute top-0 z-2 max-h-500 h-fit w-100vw overflow-scroll rounded-b-20 bg-#fff pb-8 box-border z-9999"
      :class="{ 'pl-32': isPl, 'rounded-b-32': !isPl }"
    >
      <div
        v-for="(item, index) in selectList"
        :key="index"
        :class="{
          bbD8: selectList.length - 1 - index,
          'justify-center': isCenter,
          'justify-between': !isCenter,
          'pr-24': !isCenter
        }"
        class="box-border h-100 flex items-center text-24"
        @click="selectClick(index)"
      >
        <div
          :class="[selectIndex == index ? 'c-#ff5110' : '', isCenter ? 'text-center' : '']"
          class="flex-1 ellipsis-1 c-#333"
          :style="{ fontSize: fontSize }"
        >
          {{ item.name }}
        </div>
        <div v-if="selectIndex == index && !isCenter" class="h-24 w-24 flex-center">
          <img src="@cdn?2258fecbadd0" style="width: 24rpx; height: 24rpx" />
        </div>
      </div>
    </div>
    <div
      class="absolute top-0 z-1 h-100vh w-100vw z-1000"
      style="background-color: rgb(0 0 0 / 50%)"
      @click="close"
    ></div>
  </div>
</template>

<script>
export default {
  props: {
    selectList: {
      type: Array,
      default: () => []
    },
    isFixed: {
      type: Boolean,
      default: () => {
        return false
      }
    },
    top: {
      type: String,
      default: () => {
        return '0px'
      }
    },
    isPl: {
      type: Boolean,
      default: true
    },
    isCenter: {
      type: Boolean,
      default: false
    },
    fontSize: {
      type: String,
      default: () => {
        return '24rpx'
      }
    }
  },
  data() {
    return {
      selectFlag: false,
      selectIndex: -1
    }
  },
  watch: {
    selectFlag: {
      handler(v) {
        this.$emit('change', v)
      }
    }
  },
  methods: {
    selectClick(index) {
      this.selectIndex = index
      this.$emit('onSelect', this.selectList[index])
      this.close()
    },
    open() {
      this.selectFlag = true
      this.$emit('open')
    },
    close() {
      this.selectFlag = false
      this.$emit('close', this.selectIndex)
    },
    reset() {
      this.selectIndex = -1
    },
    selectOneByValue(id) {
      console.log(this.selectList, id, '重生')
      for (let i = 0; i < this.selectList.length; i++) {
        if (this.selectList[i].id == id) {
          this.selectIndex = i
        }
      }
    }
  }
}
</script>

<style scoped>
.bbD8 {
  border-bottom: 1rpx solid #d8d8d8;
}
</style>
