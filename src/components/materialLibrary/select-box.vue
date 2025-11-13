<template>
  <div
    class="select-box h-108 flex align-items-center relative"
    style="background: linear-gradient(180deg, #fff 0%, #f5f5f5 100%)"
  >
    <scroll-view :scroll-x="true" class="flex-shrink-0 w-626">
      <div class="flex align-items-center">
        <div class="flex-shrink-0 h-64 br40 overflow-hidden ml24 flex">
          <div
            v-for="(item, index) in list"
            :key="index"
            :class="[
              'w-112 h-60 br35 c333 fs24 flex-center mr12 flex-shrink-0',
              currentType === index ? 'actived-box' : ''
            ]"
            style="border: 2rpx solid #d1d1d1"
            @click="change(index)"
          >
            {{ item.name }}
          </div>
        </div>
        <div class="w-2 h-40 bg-[#E9E9E9] flex-shrink-0 mr24 ml12"></div>
        <div
          v-for="(item, index) in categoryList"
          :key="index"
          :class="[
            'w-160 h-60 br35 c333 fs24 flex-center mr12 flex-shrink-0',
            currentCategory === index ? 'actived-box' : ''
          ]"
          style="border: 2rpx solid #d1d1d1"
          @click="onClickCategory(index)"
        >
          {{ item.name }}
        </div>
      </div>
    </scroll-view>
    <div
      class="w-124 flex-shrink-0 fs24 c333 flex-center"
      style="background: linear-gradient(180deg, #fdfdfd 0%, #f8f8f8 100%)"
      @click="onClickSelect"
    >
      <img src="@cdn?31b5f84f015e" class="w-32 h-32 mr8" />
      <span>筛选</span>
    </div>
    <div
      class="absolute right-124 top-0 bottom-0 w-20"
      style="background: linear-gradient(270deg, #000 15%, rgb(0 0 0 / 0%) 100%); opacity: 0.05"
    ></div>
  </div>
</template>

<script>
import { findIndex, propEq } from 'ramda'

export default {
  name: 'SelectBox',
  data() {
    return {
      currentType: 0,
      currentCategory: -1,
      list: [
        {
          name: '视频',
          isSelected: true,
          material_type: 2
        },
        {
          name: '图片',
          isSelected: false,
          material_type: 3
        }
      ],
      categoryList: [
        {
          name: '食品饮料',
          category: '食品饮料',
          isSelected: false
        },
        {
          name: '日用百货',
          category: '日用百货',
          isSelected: false
        },
        {
          name: '美妆护肤',
          category: '美妆护肤',
          isSelected: false
        },
        {
          name: '母婴用品',
          category: '母婴用品',
          isSelected: false
        },
        {
          name: '其他',
          category: '其他',
          isSelected: false
        }
      ]
    }
  },
  methods: {
    setSelect(obj) {
      console.log(obj)
      // if (!obj?.category) return
      this.currentCategory = (this.categoryList |> findIndex(propEq('category', obj?.category))) ?? -1
      this.currentType = (this.list |> findIndex(propEq('material_type', obj?.material_type))) ?? -1
      // arr.forEach((n) => {
      //   const i = this.categoryList |> findIndex(propEq('category', n))
      //   this.categoryList[i].isSelected = true
      // })
    },
    change(index) {
      if (this.currentType === index) {
        this.currentType = -1
      } else {
        this.currentType = index
      }
      this.$emit('onClickQuery', {
        material_type: this.list[this.currentType]?.material_type ?? ''
      })
    },
    onClickSelect() {
      this.$emit('onClickSelect', this.currentType, this.currentCategory)
    },
    onClickCategory(index) {
      if (this.currentCategory === index) {
        this.currentCategory = -1
      } else {
        this.currentCategory = index
      }
      const category = this.categoryList[this.currentCategory]?.category ?? ''
      this.$emit('onClickQuery', { category })
    }
  }
}
</script>

<style scoped lang="scss">
.select-box {
  .line {
    width: 2rpx;
    height: 20rpx;
    background: #d9d9d9;
  }
}

.actived-box {
  font-weight: 600;
  color: #ff5628;
  background: #fff6f3;
  border: 2rpx solid #ff5628 !important;
}
</style>
