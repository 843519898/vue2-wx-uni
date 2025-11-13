<template>
  <u-popup :show="show" mode="top" round="24rpx" :safe-area-inset-bottom="false" @close="close">
    <div>
      <div :style="{ height }"></div>
      <div class="pl32 pt30">
        <div
          v-for="(item, index) in sortList"
          :key="index"
          class="sort-box c333 flex align-items-center fs28"
          :class="{
            bbD8: sortList.length - 1 - index,
            active: queryInfo.sort_column === item.sort_column && queryInfo.order_by === item.order_by
          }"
          @click="sort(item)"
        >
          {{ item.name }}
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
export default {
  name: 'InstoolGoodsSortPopup',
  props: {
    height: {
      type: String,
      default: '0px'
    },
    sortList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      show: false,
      queryInfo: {
        sort_column: 'base_score', //初始值综合
        order_by: 'desc',
        search_str: '',
        category: '',
        second_category: '',
        day_type: 3,
        min_cos_ratio: 0,
        max_cos_ratio: 100,
        min_activity_price: 0,
        max_activity_price: 100,
        min_service_ratio: 0,
        max_service_ratio: 100,
        is_free_sample: 0
      }
    }
  },
  methods: {
    open(queryInfo) {
      this.$emit('change', 'synthesis', true)
      this.queryInfo = queryInfo
      this.show = true
      this.$nextTick().then(() => {
        this.init()
      })
    },
    init() {},
    close() {
      this.show = false
      this.$emit('change', 'synthesis', false)
    },
    confirm() {
      this.$emit('confirm', this.queryInfo)
      this.close()
    },
    sort(item) {
      this.queryInfo.sort_column = item.sort_column
      this.queryInfo.order_by = item.order_by
      this.$emit('confirm', this.queryInfo)
      this.close()
    }
  }
}
</script>

<style scoped lang="scss">
.sort-box {
  height: 100rpx;
  background: #fff;

  &.active {
    font-weight: 600;
    color: #ff5110;
  }
}

.bbD8 {
  border-bottom: 1rpx solid #d8d8d8;
}
</style>
