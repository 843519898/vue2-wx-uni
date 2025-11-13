<template>
  <u-popup
    :show="show"
    :round="16"
    mode="bottom"
    safe-area-inset-bottom
    :overlay-style="{
      zIndex: 12000
    }"
    :z-index="12001"
    @close="onClose"
  >
    <div class="filtrate-box">
      <div class="text-align-center pt26 fs32 c333 font-weight-500">筛选</div>
      <div class="mt30 pl30 pr30 overflow-y-scroll" style="max-height: 800rpx">
        <div class="pb40">
          <div class="item-title">商品类目</div>
          <div class="grid grid-gap-20 grid-template-columns-3">
            <div
              v-for="(item, index) in categoryList"
              :key="index"
              class="item-label-box"
              style="border: 2rpx solid transparent"
              :class="{ 'actived-box': currentCategory === index }"
              @click="changeService(index)"
            >
              {{ item.name }}
            </div>
          </div>
        </div>
        <div class="pb40">
          <div class="item-title">素材类型</div>
          <div class="grid grid-gap-20 grid-template-columns-3">
            <div
              v-for="(item, index) in typeList"
              :key="index"
              class="item-label-box"
              style="border: 2rpx solid transparent"
              :class="{ 'actived-box': currentType === index }"
              @click="changeMaterial(index)"
            >
              {{ item.name }}
            </div>
          </div>
        </div>
        <div class="pb40">
          <div class="item-title">排序</div>
          <div class="grid grid-gap-20 grid-template-columns-3">
            <div
              v-for="(item, index) in sortList"
              :key="index"
              class="item-label-box"
              style="border: 2rpx solid transparent"
              :class="{ 'actived-box': currentSort === index }"
              @click="changeSort(item, index)"
            >
              {{ item.name }}
            </div>
          </div>
        </div>
      </div>
      <div class="bottom-button pt18 flex align-items-center pl24 pr24 safe-area-padding">
        <button class="bottom-button-1 mb18" @click="onReset">重置</button>
        <button class="bottom-button-2 mb18" @click="onConfirm">确定</button>
      </div>
    </div>
    <div class="image-close" style="z-index: 9999" @click="onClose"></div>
  </u-popup>
</template>

<script>
export default {
  name: 'CategoryPopup',
  props: {},
  data() {
    return {
      show: false,
      currentCategory: -1,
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
      ],
      currentType: -1,
      typeList: [
        {
          name: '视频',
          isSelected: false,
          material_type: 2
        },
        {
          name: '图片',
          isSelected: false,
          material_type: 3
        }
      ],
      currentSort: -1,
      sortList: [
        {
          name: '上架时间降序',
          isSelected: false,
          sort_field: 'download_start_time',
          sort_type: 'desc'
        },
        {
          name: '上架时间升序',
          isSelected: false,
          sort_field: 'download_start_time',
          sort_type: 'asc'
        },
        {
          name: '下载人数降序',
          isSelected: false,
          sort_field: 'lingqu_author_count',
          sort_type: 'desc'
        },
        {
          name: '下载人数升序',
          isSelected: false,
          sort_field: 'lingqu_author_count',
          sort_type: 'asc'
        },
        {
          name: '佣金率降序',
          isSelected: false,
          sort_field: 'cos_ratio',
          sort_type: 'desc'
        },
        {
          name: '佣金率升序',
          isSelected: false,
          sort_field: 'cos_ratio',
          sort_type: 'asc'
        }
      ]
    }
  },
  methods: {
    changeService(index) {
      if (this.currentCategory === index) {
        this.currentCategory = -1
        return
      }
      this.currentCategory = index
    },
    changeMaterial(index) {
      if (this.currentType === index) {
        this.currentType = -1
        return
      }
      this.currentType = index
    },
    changeSort(item, index) {
      if (this.currentSort === index) {
        this.currentSort = -1
        return
      }
      this.currentSort = index
    },
    onReset() {
      // this.categoryList |> map((i) => (i.isSelected = false))
      // this.typeList |> map((i) => (i.isSelected = false))
      // this.sortList |> map((i) => (i.isSelected = false))
      this.currentCategory = -1
      this.currentType = -1
      this.currentSort = -1
    },
    onConfirm() {
      const category = this.categoryList[this.currentCategory]?.category ?? ''
      const obj = {
        ...this.sortList[this.currentSort],
        material_type: this.typeList[this.currentType]?.material_type ?? '',
        category
      }
      this.$emit('confirmParams', obj, true)
      this.onClose()
    },
    onOpen(currentType = -1, currentCategory = -1) {
      this.currentType = currentType
      this.currentCategory = currentCategory
      uni.hideTabBar()
      this.show = true
    },
    onClose() {
      uni.showTabBar()
      this.show = false
    }
  }
}
</script>

<style lang="scss" scoped>
@import '../../../style/conf';

.image-close {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?a7cb8e752b90') no-repeat;
  background-size: cover;
}

.filtrate-box {
  padding-bottom: 120rpx;

  .item-title {
    margin-bottom: 20rpx;
    font-size: 26rpx;
    font-weight: 500;
  }

  .item-label-box {
    display: flex;
    height: 64rpx;
    font-size: 28rpx;
    color: #333;
    background: #f6f6f6;
    border-radius: 50rpx;
    justify-content: center;
    align-items: center;
  }

  .actived-box {
    color: #ff5628;
    background: #fff6f3;
    border: 2rpx solid #ff5628;
  }

  .item-input-box {
    display: flex;
    width: 226rpx;
    height: 64rpx;
    padding: 0 20rpx;
    font-size: 28rpx;
    color: #333;
    background: #f6f6f6;
    border-radius: 50rpx;
    justify-content: center;
    align-items: center;

    input {
      // width: 160rpx;
      text-align: center;
    }
  }
}

.bottom-button {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .bottom-button-1 {
    display: flex;
    width: 340rpx;
    height: 80rpx;
    margin-right: 22rpx;
    font-size: 28rpx;
    color: #333;
    background: #fff;
    border: 2rpx solid #e3e4e5;
    border-radius: 50rpx;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }

  .bottom-button-2 {
    display: flex;
    width: 340rpx;
    height: 80rpx;
    font-size: 28rpx;
    color: #fff;
    background: #ff5628;
    border: none;
    border-radius: 50rpx;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }
}

::v-deep .u-btn {
  padding: 0;
  border-radius: 50rpx 0 0 50rpx !important;
}
</style>
