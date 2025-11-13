<template>
  <view class="page-background-FFF pt40 pl24 pr24">
    <view class="fs40 font-weight-600 c333">编辑Ta的带货偏好</view>
    <view class="fs28 c999 mt8">填写的带货偏好会影响推荐商品</view>
    <view class="mt100">
      <view class="fs28 c666">带货方向</view>
      <u-cell-group :border="false">
        <u-cell :title="category" @click="onClickType"></u-cell>
        <u-cell :title="price" @click="onClickPrice"></u-cell>
      </u-cell-group>
      <view class="fs28 c666 mt50">带货喜好</view>
      <view class="flex flex-flow-row-wrap">
        <view v-for="item in likeList" :key="item" class="card relative mr20 fs32 font-weight-500 c333 mt16"
          >{{ item }}
          <image class="close-icon" :src="require('@cdn?a7cb8e752b90')" @click="onDelLike(item)"></image>
        </view>
        <view
          v-if="showLikeEdit"
          class="card relative mr20 fs32 font-weight-500 c333 mt16 flex align-items-center"
        >
          <u-input v-model="form.like" :clearable="false" :maxlength="10" @blur="onPoinblur" />
        </view>
        <view class="card relative mr20 fs32 font-weight-500 c333 mt16" @click="onEdit">
          <image :src="require('@cdn?97c6bb50e2fa')" style="width: 20rpx; height: 20rpx"></image>
          <text class="ml8">添加喜好</text>
        </view>
      </view>
      <view class="fs28 c666 mt50">带货禁忌</view>
      <view class="flex flex-flow-row-wrap">
        <view v-for="item in noLikeList" :key="item" class="card relative mr20 fs32 font-weight-500 c333 mt16"
          >{{ item }}
          <image class="close-icon" :src="require('@cdn?a7cb8e752b90')" @click="onDelNoLike(item)"></image>
        </view>
        <view
          v-if="showNoLikeEdit"
          class="card relative mr20 fs32 font-weight-500 c333 mt16 flex align-items-center"
        >
          <u-input v-model="form.NoLike" :clearable="false" :maxlength="10" @blur="onNoPoinblur" />
        </view>
        <view class="card relative mr20 fs32 font-weight-500 c333 mt16" @click="onNoEdit">
          <image :src="require('@cdn?97c6bb50e2fa')" style="width: 20rpx; height: 20rpx"></image>
          <text class="ml8">添加禁忌</text>
        </view>
      </view>
    </view>
    <view class="picker-footer safe-area-inset-bottom">
      <view class="cancel-btn" @click="onSubmit">确定</view>
    </view>
    <category-popup ref="categoryPopup" @onSelect="onSelectCategory" />
    <price-popup ref="pricePopup" @onSelect="onSelectPrice" />
  </view>
</template>

<script>
import { getInstoolType } from '@/services/module/instool/goods'
import CategoryPopup from '@/pages_instool/components/talent/category-popup'
import { clone, concat, indexOf, join } from 'ramda'
import { getCellGoodsPreferOpt } from '@/services/module/instool/talent'
import PricePopup from '@/pages_instool/components/talent/price-popup'

export default {
  name: 'Like',
  components: { PricePopup, CategoryPopup },
  data() {
    return {
      tabList: [],
      category: '',
      price: '',
      likeList: [],
      author_id: '',
      form: {
        like: '',
        NoLike: ''
      },
      showLikeEdit: false,
      noLikeList: [],
      showNoLikeEdit: false
    }
  },
  onLoad(option) {
    this.author_id = option?.author_id
    const eventChannel = this.getOpenerEventChannel()
    if (Reflect.ownKeys(eventChannel).length) {
      eventChannel.on('acceptDataFromOpenerPage', (data) => {
        this.category = data[1][0] |> join(',')
        this.price = data[1][1]
        this.likeList = data[2]
        this.noLikeList = data[3]
      })
    }
    this.getType()
  },
  methods: {
    // 获取类目数据
    async getType() {
      try {
        const {
          data: { data, errCode }
        } = await getInstoolType()
        this.tabList = data ?? []
      } catch (e) {
        console.log(e)
      }
    },
    onClickType() {
      this.$refs?.categoryPopup.onOpen(this.tabList, clone(this.category))
    },
    async setCategoryApi(category, category_id = 1, opt_type = 3) {
      try {
        const {
          data: { code, message }
        } = await getCellGoodsPreferOpt({
          opt_type: opt_type,
          opt_data: category,
          category_id: category_id,
          author_id: this.author_id
        })
        if (code !== 0) {
          uni.showToast({
            title: message,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '保存成功',
          icon: 'none'
        })
        if (opt_type === 1) {
          if (category_id === 2) {
            this.likeList = [category] |> concat(this.likeList)
          }
          if (category_id === 3) {
            this.noLikeList = [category] |> concat(this.noLikeList)
          }
        }
        if (opt_type === 2) {
          if (category_id === 2) {
            this.likeList.splice(this.likeList |> indexOf(category), 1)
          }
          if (category_id === 3) {
            this.noLikeList.splice(this.noLikeList |> indexOf(category), 1)
          }
        }
      } catch (e) {
        console.log(e)
      }
    },
    onSelectCategory(category) {
      this.category = category
      this.setCategoryApi(category)
    },
    onClickPrice() {
      this.$refs?.pricePopup.onOpen(clone(this.price))
    },
    onSelectPrice(form) {
      this.price = form.price_from + '-' + form.price_to
      this.setCategoryApi(this.price)
    },
    onEdit() {
      this.showLikeEdit = true
    },
    onPoinblur(val) {
      if (!this.form.like) {
        uni.showToast({
          title: '请输入正确的格式',
          icon: 'none'
        })
        return
      }
      this.setCategoryApi(this.form.like.replace(/\s/g, ''), 2, 1)
      this.form.like = ''
      this.showLikeEdit = false
    },
    onDelLike(item) {
      this.setCategoryApi(item, 2, 2)
    },
    onNoEdit() {
      this.showNoLikeEdit = true
    },
    onDelNoLike(item) {
      this.setCategoryApi(item, 3, 2)
    },
    onNoPoinblur(val) {
      if (!this.form.NoLike) {
        uni.showToast({
          title: '请输入正确的格式',
          icon: 'none'
        })
        return
      }
      this.setCategoryApi(this.form.NoLike.replace(/\s/g, ''), 3, 1)
      this.form.NoLike = ''
      this.showNoLikeEdit = false
    },
    onSubmit() {
      let pages = getCurrentPages()
      const prevPage = pages[pages.length - 2]
      // #ifdef MP-WEIXIN
      prevPage.setData({
        isRefresh: true
      })
      // #endif
      uni.navigateBack({
        delta: 1
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.card {
  height: 76rpx;
  padding: 16rpx 28rpx;
  background: #f9f9f9;
  border-radius: 16rpx;

  .close-icon {
    position: absolute;
    top: 8rpx;
    right: 8rpx;
    width: 20rpx;
    height: 20rpx;
  }
}

.picker-footer {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  padding-top: 18rpx;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .cancel-btn {
    width: 702rpx;
    height: 85rpx;
    margin: 0 auto;
    margin-bottom: 20rpx;
    line-height: 85rpx;
    color: #fff;
    text-align: center;
    background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
    border-radius: 43rpx;
  }
}

::v-deep .u-cell {
  padding: 13rpx 0;

  .u-cell_title {
    font-size: 32rpx;
    font-weight: 500;
    color: #333;
  }
}
</style>
