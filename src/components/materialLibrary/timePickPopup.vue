<template>
  <u-popup :show="show" mode="top" round="24rpx" :safe-area-inset-bottom="false" @close="onClose" @open="onOpen">
    <div>
      <!-- #ifdef H5 -->
      <div :style="{ height: 90 + 'rpx' }"></div>
      <!-- #endif -->
      <div :style="{ height: top }"></div>
      <scroll-view :scroll-y="true" style="max-height: 830rpx">
        <div class="pl32 pb8">
          <div
            v-for="(item, index) in timeList"
            :key="item.id"
            class="sort-box w100p flex align-items-center"
            :class="{
              bbD8: timeList.length - 1 - index
            }"
            @click="changeTime(item.id)"
          >
            <div class="fs24 mr32" :class="time === item.id ? 'cff5110' : 'c333'">{{ item.name }}</div>
            <div class="c999 fs24 flex-1" style="width: 0">{{ item.desc }}</div>
            <div v-show="time === item.id" class="mr22">
              <img src="@cdn?2258fecbadd0" style="width: 24rpx; height: 24rpx" />
            </div>
          </div>
        </div>
      </scroll-view>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'TimePickPopup',
  props: {
    timeList: {
      type: Array,
      default: () => []
    },
    time: {
      type: String,
      default: '7d'
    },
    top: {
      type: String,
      default: () => '258rpx'
    },
    isReverseSelection: {
      type: Boolean,
      default: () => false
    }
  },
  data() {
    return {
      show: false
    }
  },
  methods: {
    changeTime(id) {
      if (id === this.time) {
        if (this.isReverseSelection) {
          this.$emit('changeTime', 0)
        }
        return
      }
      this.$emit('changeTime', id)
    },
    onOpen() {
      this.$emit('change', 'time', true)
      this.show = true
    },
    onClose() {
      this.$emit('change', 'time', false)
      this.show = false
    }
  }
}
</script>

<style scoped lang="scss">
.sort-box {
  height: 100rpx;
}

.bbD8 {
  border-bottom: 1rpx solid #d8d8d8;
}
</style>
