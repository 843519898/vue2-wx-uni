<template>
  <div class="categoryC absolute w100p flex">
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
            :src="require('@cdn?f981915ae4b9')"
            style="right: 0; bottom: 0; width: 30rpx; height: 30rpx"
            class="absolute"
          />
          <image
            v-show="active === index - 1"
            :src="require('@cdn?971706f41e9d')"
            style="top: 0; right: 0; width: 30rpx; height: 30rpx"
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
              background: white;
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
              background: white;
              border-radius: 16rpx;
            "
            class="absolute"
          ></view>
          <view :class="['nav-item-txt', { ac_txt: active === index }]">{{ item.cat_name }}</view>
        </view>
        <view style="width: 220rpx; height: 74rpx; background: #f5f5f5"></view>
      </scroll-view>
    </view>
    <view class="goodsBox overflow-hidden">
      <view class="goods h100p pl32 pt15">
        <view class="goods-itemC flex flex-flow-row-wrap">
          <view
            v-for="(item, index) in categoryList[active].sub_categories"
            :key="item.id"
            class="goods-item br4 mr16 mb24"
            :class="{ 'goods-item-ac': active_child === index }"
            @click="onConfirmCategory(index)"
          >
            <text>{{ item.cat_name }}</text>
          </view>
        </view>
      </view>
    </view>
  </div>
</template>

<script>
import { findIndex, map, propEq } from 'ramda'

export default {
  name: 'CategoryIndex',
  data() {
    return {
      scrollTop: 0,
      height: 0,
      active: 0, //二级类目选中的tab
      active_child: -1, //三级类目选中的tab
      categoryList: [],
      initScroll: '',
      c1: '',
      c2: '',
      c1Index: 0,
      c2Index: 0
    }
  },
  onLoad(e) {
    this.getCategoryList(e)
    //进入页面后跳转
    this.c1 = e.c1
    this.c2 = e.c2
    this.jumpToSelectCategory()
    // 获取导航'.nav-item'的高度，在点击导航触发changeNav时，使其向下滚动
    this.$nextTick(() => {
      let height = uni.createSelectorQuery().select('.nav-item')
      height
        .boundingClientRect((data) => {
          this.height = data.height
        })
        .exec()
    })
  },
  methods: {
    getCategoryList(e) {
      // try {
      //   const { data: { data, errCode } } = await getSubQcl({})
      //   const commonCategory = {
      //     id: '',
      //     cat_name: '全部',
      //     sub_categories: []
      //   }
      //   map(x => x.sub_categories.unshift(commonCategory))(data)
      //   this.categoryList = data
      // } catch (e) {
      //   console.log(e)
      // } finally {
      // }
      const commonCategory = {
        id: '',
        cat_name: '全部',
        sub_categories: []
      }
      const categoryList = JSON.parse(e.categoryList)
      //去掉全部
      categoryList.shift()
      categoryList |> map((x) => x.sub_categories.unshift(commonCategory))
      this.categoryList = categoryList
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
      uni.$emit('handleQueryBySubCategory', { c1, c2: c1.sub_categories[k] })
      uni.navigateBack({ delta: 1 }) //返回首页
    }
  }
}
</script>

<style scoped lang="scss">
@import '@/style/conf.scss';

/* 隐藏滚动条样式 */
.categoryC {
  height: 100%;
  background: #f5f5f5;
  box-sizing: content-box;

  .bg {
    background: #f5f5f5;
  }

  ::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  .nav {
    width: 750rpx;
    height: calc(100vh - 24rpx);
    margin-top: 24rpx;
    overflow: visible;

    .nav-item {
      width: 230rpx;
      height: 90rpx;
      background: #f5f5f5;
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
      background: #fff;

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
    height: calc(100vh - 24rpx);
    margin-top: 24rpx;
    margin-left: 220rpx;
    background: #f5f5f5;

    .goods {
      background: #fff;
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
