<template>
  <view
    :class="[showNewIndex ? 'sort-bg' : 'sort-type', 'flex']"
    class="pl25 pr25 flex justify-content-space-between overflow-auto w-full box-border sort-content"
    :style="sortStyle"
  >
    <view
      v-for="(item, index) in typeList"
      :key="index"
      :class="[showEditFlag ? 'w-fit flex-shrink-0 mr-35' : '']"
      class="flex-center"
      @click="onClickType(item, index)"
    >
      <span class="fs24 c666" :class="[indexType === index ? 'cff7752' : '']">{{ item.title }}</span>
      <view v-if="item.need_sort" class="flex flex-direction-column ml8">
        <u-icon name="arrow-up-fill" :color="selectColor(index, 'up')" size="7"></u-icon>
        <u-icon name="arrow-down-fill" :color="selectColor(index, 'down')" size="7" class="mt2"></u-icon>
      </view>
    </view>
    <view v-if="showEditFlag" class="px-66"></view>
    <template v-if="showEditFlag">
      <image
        :src="require('@cdn?d22876a73b28')"
        style="position: absolute; right: 132rpx; width: 20rpx; height: 88rpx"
      ></image>
      <div class="bg-#fff flex-center pr-6 absolute right-0 w-132 h-88 z-1000">
        <div v-if="!editStatus" class="flex-center" @click="goEdit">
          <image :src="require('@cdn?e38ac209a370')" style="width: 28rpx; height: 28rpx"></image>
          <div class="text-24 c-#4E5969 ml-8">批量</div>
        </div>
        <div v-else class="flex-center text-24 c-primary" @click="quitEdit">退出批量</div>
      </div>
    </template>
  </view>
</template>
<script>
export default {
  name: 'Sort',
  inject: ['isEditStatus', 'showEdit', 'goEdit', 'quitEdit'],
  props: {
    typeList: {
      type: Array,
      default: () => []
    },
    indexType: {
      type: Number,
      default: 0
    },
    showNewIndex: {
      type: Boolean,
      default: () => false
    },
    sortStyle: {
      type: String,
      default: ''
    }
  },
  computed: {
    showEditFlag() {
      return this.showEdit ?? false
    },
    editStatus() {
      return this.isEditStatus?.() ?? false
    }
  },
  methods: {
    onClickType(item, index) {
      this.$emit('onClickType', item, index)
    },
    selectColor(index, type) {
      let color
      this.$emit('selectColor', index, type, (val) => {
        color = val
      })
      return color || '#D8D8D8'
    }
  }
}
</script>

<style scoped lang="scss">
.sort-type {
  height: 90rpx;
  background: #f5f5f5;
}

.sort-bg {
  height: 90rpx;
  background: #fff;
}
</style>
