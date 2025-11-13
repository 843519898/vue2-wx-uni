<template>
  <div>
    <view class="pl25 pr25 flex justify-content-space-between h-90 flex bg-#F5F5F5">
      <view
        v-for="(item, index) in typeList"
        :key="index"
        class="flex justify-content-center align-items-center"
        @click="onClickType(item, index)"
      >
        <span class="fs24 c666" :class="[indexType === index ? 'cff7752' : '']">{{ item.title }}</span>
        <view v-if="item.need_sort" class="flex flex-direction-column ml8">
          <u-icon name="arrow-up-fill" :color="selectColor(index, 'up')" size="7"></u-icon>
          <u-icon name="arrow-down-fill" :color="selectColor(index, 'down')" size="7" class="mt2"></u-icon>
        </view>
      </view>
      <view class="flex justify-content-center align-items-center" @click="onCategory">
        <span class="fs24 c666" :class="[selectCategory.length > 0 ? 'cff7752' : '']">类目</span>
        <view class="flex items-center ml-8">
          <u-icon
            name="arrow-down-fill"
            :color="selectCategory.length > 0 ? '#ff7752' : '#D8D8D8'"
            size="7"
            class="mt2"
          ></u-icon>
        </view>
      </view>
    </view>
    <cx-five-category ref="cxFiveCategoryRef" @ok="onSelectSearch"></cx-five-category>
  </div>
</template>
<script>
import CxFiveCategory from '../../components/cx-fiveCategory.vue'
import { getFiveCategoryList } from '../../../services/module/column'
import { clone, concat, join, pluck } from 'ramda'

export default {
  name: 'Sort',
  components: { CxFiveCategory },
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
    }
  },
  data() {
    return {
      selectCategory: [],
      fiveCategorylist: []
    }
  },
  mounted() {
    this.getType5()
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
    },
    onCategory() {
      console.log(this.selectCategory)
      this.$refs.cxFiveCategoryRef.onOpen(this.fiveCategorylist, this.selectCategory)
    },
    onSelectSearch(category) {
      this.selectCategory = clone(category)
      const categoryFatherId = `${this.selectCategory[0]?.categoryFatherId?.join('-') ?? ''}${
        this.selectCategory[0]?.categoryFatherId?.join('-') ? '-' : ''
      }${(this.selectCategory |> pluck('id') |> join('、')) ?? ''}`
      const categoryFatherName = `${this.selectCategory[0]?.categoryFather?.join('-') ?? ''}${
        this.selectCategory[0]?.categoryFather?.join('-') ? '-' : ''
      }${(this.selectCategory |> pluck('cat_name') |> join('、')) ?? ''}`
      this.$emit('onSelectCategory', {
        category_id: categoryFatherId,
        category_name: categoryFatherName
      })
    },
    // 获取类目数据
    async getType5(label = '') {
      try {
        const {
          data: { data, errCode }
        } = await getFiveCategoryList({
          deep: 4
        })
        this.fiveCategorylist = data
      } catch (e) {
        console.log(e)
      }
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
