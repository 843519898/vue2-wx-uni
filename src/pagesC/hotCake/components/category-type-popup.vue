<template>
  <u-popup :show="show" mode="top" round="24rpx" @open="onClickOpen" @close="onClickClose">
    <div>
      <!-- #ifdef H5 -->
      <div :style="{ height: top + 90 + 'rpx' }"></div>
      <!-- #endif -->
      <!-- #ifdef MP -->
      <div :style="{ height: top + 'rpx' }"></div>
      <!-- #endif -->
      <view class="categoryC w100p flex">
        <view class="nav absolute">
          <scroll-view
            class="bg h100p"
            :scroll-y="true"
            :scroll-top="scrollTop"
            :scroll-into-view="initScroll"
            :scroll-with-animation="true"
          >
            <view
              v-for="(item, index) in categoryList"
              :id="'id' + index"
              :key="item.id"
              :class="[
                'nav-item',
                'relative',
                { ac: active === index, beforeAc: active === index - 1, afterAc: active === index + 1 }
              ]"
              @click="changeNav(index)"
            >
              <image
                v-show="active === index + 1"
                :src="require('@cdn?f2d323cf3c1f')"
                style="right: 12rpx; bottom: 0; width: 30rpx; height: 30rpx; transform: rotate(90deg)"
                class="absolute"
              />
              <image
                v-show="active === index - 1"
                :src="require('@cdn?f2d323cf3c1f')"
                style="top: 0; right: 12rpx; width: 30rpx; height: 30rpx"
                class="absolute"
              />
              <view v-show="active === index" class="absolute acSign"></view>
              <!--     处理UI滚动到上方时的切图缺陷       -->
              <view
                v-show="active === index + 1"
                style="
                  right: 0;
                  bottom: 0;
                  z-index: 999;
                  width: 12rpx;
                  height: 30rpx;
                  background: #f8f8f8;
                  border-radius: 16rpx;
                "
                class="absolute"
              ></view>
              <view
                v-show="active === index - 1"
                style="
                  top: 0;
                  right: 0;
                  z-index: 999;
                  width: 12rpx;
                  height: 30rpx;
                  background: #f8f8f8;
                  border-radius: 16rpx;
                "
                class="absolute"
              ></view>
              <view :class="['nav-item-txt', { ac_txt: active === index }]">{{ item.cat_name }}</view>
            </view>
            <!-- g-->
            <view style="width: 220rpx; height: 74rpx; background: #fff"></view>
          </scroll-view>
        </view>
        <scroll-view class="goodsBox overflow-hidden" :scroll-y="true">
          <view class="goods h100p pl32 pt15">
            <view class="goods-itemC flex flex-flow-row-wrap">
              <view
                v-for="(item, index) in hasPath(['sub_categories'], categoryList[active])
                  ? categoryList[active].sub_categories
                  : []"
                :key="item.id"
                class="goods-item br4 mr16 mb24"
                :class="{ 'goods-item-ac': active_child === index }"
                @click="onConfirmCategory(index)"
              >
                <text>{{ item.cat_name }}</text>
              </view>
            </view>
          </view>
        </scroll-view>
      </view>
    </div>
  </u-popup>
</template>

<script>
import { findIndex, hasPath, propEq } from 'ramda'

export default {
  name: 'CategoryTypePopup',
  model: {
    prop: 'value',
    event: 'input'
  },
  props: {
    value: {
      type: String,
      default: ''
    },
    categoryList: {
      type: Array,
      default: () => []
    },
    top: {
      type: Number,
      default: () => 289
    }
  },
  data() {
    return {
      show: false,
      scrollTop: 0,
      height: 51,
      active: 0, //二级类目选中的tab
      active_child: 0, //三级类目选中的tab
      initScroll: '',
      c1: '',
      c2: '',
      c1Index: 0,
      c2Index: 0
    }
  },
  methods: {
    hasPath,
    reset() {
      this.changeNav(0)
    },
    changeCategory() {
      this.$emit('changeCategory')
    },
    open(e) {
      //进入页面后跳转
      this.initScroll = ''
      // this.c1 = e.c1
      // this.c2 = e.c2
      // 获取导航'.nav-item'的高度，在点击导航触发changeNav时，使其向下滚动
      // this.$emit('change', 'category', true)
      this.show = true
      // this.$nextTick(() => {
      //   let height = uni.createSelectorQuery().in(this).select('.nav-item')
      //   height.boundingClientRect((data) => {
      //     this.height = data.height
      //     this.jumpToSelectCategory()
      //   }).exec()
      // })
    },
    onClose() {
      // this.$emit('change', 'category', false)
      this.show = false
    },
    jumpToSelectCategory() {
      const c1 = this.c1
      const c2 = this.c2
      if (!c1.length) return
      const c1Index = this.categoryList |> findIndex(propEq('id', c1))
      const c2Index = this.categoryList[c1Index].sub_categories |> findIndex(propEq('id', c2))
      this.c1Index = c1Index
      this.c2Index = c2Index
      this.changeNav(c1Index)
      this.active_child = c2Index
      this.initScroll = `id${c1Index > 2 ? c1Index - 2 : 0}`
    },
    changeNav(index) {
      if (this.categoryList[index].id !== this.c1) {
        this.active_child = -1
      } else {
        this.active_child = this.c2Index
      }
      this.active = index
      this.$nextTick(() => {
        this.scrollTop = this.height * (index - 2)
      })
    },
    onConfirmCategory(k) {
      this.active_child = k
      const c1 = this.categoryList[this.active]
      this.$emit('input', c1.cat_name === '全部' ? '商品类目' : c1.cat_name + '/' + c1.sub_categories[k].cat_name)
      this.$emit('changeCategory', { c1, c2: c1.sub_categories[k] })
      this.onClose()
    },
    onClickOpen() {
      this.$emit('open', this.value)
    },
    onClickClose() {
      this.show = false
      this.$emit('close', this.value)
    }
  }
}
</script>

<style scoped lang="scss">
@import '@/style/conf.scss';

/* 隐藏滚动条样式 */
.categoryC {
  background: #fff; //g
  box-sizing: content-box;

  .bg {
    background: #fff; //g
  }

  ::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  .nav {
    width: 750rpx;
    height: 800rpx;
    overflow: visible;

    .nav-item {
      width: 232rpx;
      height: 90rpx;
      background: #fff; //g
    }

    .nav-item-txt {
      width: 220rpx;
      height: 90rpx;
      font-family: PingFangSC-Regular, 'PingFang SC';
      font-size: 24rpx;
      line-height: 90rpx;
      color: #333;
      text-align: center;
    }

    .acSign {
      top: 29rpx;
      left: 8rpx;
      width: 6rpx;
      height: 32rpx;
      background: $primary-color;
      border-radius: 3rpx;
    }

    .ac {
      z-index: 99;
      width: 230rpx;
      font-weight: 600;
      background: #f8f8f8;

      .ac_txt {
        font-size: 28rpx !important;
      }
    }

    .beforeAc {
      border-radius: 0 16rpx 0 0 !important;
    }

    .afterAc {
      border-radius: 0 0 16rpx !important;
    }
  }

  .goodsBox {
    z-index: 10;
    width: 530rpx;
    height: 800rpx;
    margin-left: 220rpx;
    background: #f8f8f8;
    border-radius: 16rpx 0rpx 0rpx 16rpx;

    .goods {
      background: #f8f8f8;
      border-radius: 16rpx 0rpx 0rpx 16rpx;

      .goods-item {
        width: 482rpx;
        height: 60rpx;
        padding: 0 24rpx;
        font-family: PingFangSC-Regular, 'PingFang SC';
        font-size: 24rpx;
        font-weight: 400;
        line-height: 60rpx;
        color: #333;
        background: #fff;
        border: 1rpx solid #d1d1d1;
      }

      .goods-item-ac {
        color: $primary-color !important;
        background: #fff6f3 !important;
        border: 1rpx solid $primary-color !important;
      }
    }
  }
}
</style>
