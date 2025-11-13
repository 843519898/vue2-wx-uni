<template>
  <div class="page-goods pt24 pl24 pr24 safe-area-inset-bottom">
    <view class="douyin-view flex align-items-center justify-content-space-between pl24 pr24" @click="onClickDou">
      <text class="fs28 c333">当前抖音号</text>
      <view class="flex align-items-center">
        <text class="fs28 c333">{{ hasPath(['author_name'], current) ? current.author_name : '' }}</text>
        <u--image
          :src="hasPath(['avatar'], current) ? current.avatar : ''"
          width="48rpx"
          height="48rpx"
          radius="50%"
          class="mr24 ml16"
        >
          <view slot="error"></view>
        </u--image>
        <u-icon name="arrow-right" style="color: #d1d1d1"></u-icon>
      </view>
    </view>
    <view v-if="loading" class="w100p flex align-items-center justify-content-center mt24 mb24">
      <u-loading-icon color="#FF7752"></u-loading-icon><text style="color: #606266">正加载中...</text>
    </view>
    <no-data-com v-else-if="dataList.length === 0"></no-data-com>
    <template v-else>
      <view v-for="item in dataList" :key="item.product_id" class="box relative">
        <view class="flex">
          <u--image
            width="160rpx"
            height="160rpx"
            :src="item.cover"
            radius="12rpx"
            class="flex-shrink-0"
          ></u--image>
          <view class="pl24 pr24 flex flex-direction-column justify-content-space-between">
            <text class="fs28 c333 font-weight-500 ellipsis-2">{{ item.title }}</text>
            <text
              ><text class="num-font cf03924 fs26 font-weight-bold"
                >¥<text class="num-font fs36">{{ isShowSensitivePrice ? item.price : '??.?' }}</text></text
              ><text v-if="!item.has_replace" class="fs24 c999 text-decoration-line-through ml4"
                >当前佣金{{ item.cos_ratio }}</text
              ></text
            >
          </view>
        </view>
        <view v-if="isRelease" class="flex mt24">
          <view class="ratio-button-1 fs22 cfff">蝉选专属高佣{{ item.jx_cos_ratio }}%</view>
          <view class="ratio-button-2 fs22 cff7752">¥{{ item.add_cos_fee }}/单</view>
        </view>
        <button v-if="!item.has_replace" :loading="item.loading" class="add-button mb18" @click="onSave(item)">
          添加高佣
        </button>
        <view v-else class="success-button">
          <image :src="require('@cdn?21481c375c9c')" style="width: 122rpx; height: 122rpx"></image>
        </view>
      </view>
    </template>
    <template v-if="showAddButton">
      <view style="height: 144rpx"></view>
      <view class="bottom-view pt18 pb18 pl24 pr24 safe-area-inset-bottom">
        <button :loading="loadingButton" class="bottom-button pt22 pb22 mb18 fs28" @click="addAllUser">
          全部添加
        </button>
      </view>
    </template>
    <dou-select-popup ref="douSelectPopup" title="选择抖音号" @selectDou="selectDou"></dou-select-popup>
    <back-app></back-app>
  </div>
</template>

<script>
import { addRecStoreGoods, recStoreGoods } from '@/services/module/store'
import { sls } from '@/utils/storage'
import {
  evolve,
  filter,
  forEach,
  hasPath,
  head,
  identity,
  ifElse,
  includes,
  map,
  prop,
  propEq,
  reduce
} from 'ramda'
import { it } from 'partial-application.macro'
import DouSelectPopup from './components/dou-select-popup'
import NoDataCom from '@/components/common/no-data-com'
import { SOURCE_MINIPROGRAM_SHOWCASE_REPLACE } from '@/utils/const/add-source'
import { isRelease } from '@/utils/env'
import { mapGetters } from 'vuex'

export default {
  name: 'Goods',
  components: { NoDataCom, DouSelectPopup },
  data() {
    return {
      loading: false,
      loadingButton: false,
      access_id: '',
      current: {},
      dataList: [],
      list: [],
      isRelease
    }
  },
  onLoad(option) {
    this.getData(option?.access_id || '')
  },
  computed: {
    ...mapGetters('user', ['isShowSensitivePrice']),
    showAddButton: function () {
      const r = this.dataList |> filter((v) => v.has_replace === true)
      if (r?.length !== this.dataList.length) {
        return true
      } else {
        return false
      }
    }
  },
  methods: {
    hasPath,
    async getData(access_id) {
      try {
        this.loading = true
        const {
          data: { data, errMsg, errCode }
        } = await recStoreGoods()
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.list = data
        if (data.length === 0) return
        const v = data |> filter((n) => n.access_id == access_id)
        if (v.length !== 0) {
          this.access_id = v[0].access_id
          this.dataList = v[0].rec_list
          this.current = v[0]
        } else {
          this.access_id = data |> head |> prop('access_id')
          this.dataList = data |> head |> prop('rec_list')
          this.current = data |> head
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    onClickDou() {
      this.$refs.douSelectPopup?.onOpen(this.list)
    },
    selectDou(access_id) {
      this.access_id = access_id
      this.list
        |> forEach((i) => {
          if (access_id === i.access_id) {
            this.current = i
            this.dataList = i.rec_list
          }
        })
    },
    async onSave(item) {
      try {
        this.$set(item, 'loading', true)
        const {
          data: { data, errMsg, errCode }
        } = await addRecStoreGoods({
          access_id: this.access_id,
          add_source: SOURCE_MINIPROGRAM_SHOWCASE_REPLACE,
          products: [{ product_id: item.product_id, activity_url: item.activity_url }]
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        if (data?.results?.length === 0) {
          item.has_replace = true
          this.replaceData(2)
        } else {
          uni.showToast({
            title: '橱窗商品添加失败',
            icon: 'none'
          })
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.$set(item, 'loading', false)
      }
    },
    replaceData(type, num = 0) {
      this.list =
        this.list
        |> map(
          ifElse(
            propEq('access_id', this.access_id),
            evolve({ rec_list: () => this.dataList, total: (it) => (type == 1 ? num : it - 1) }),
            identity
          )
        )
      const l =
        this.list
        |> map(it.total)
        |> reduce(function (a, b) {
          return a + b
        }, 0)
      sls('smartGoods', l)
    },
    async addAllUser() {
      try {
        this.loadingButton = true
        const {
          data: { data, errMsg, errCode }
        } = await addRecStoreGoods({
          add_source: SOURCE_MINIPROGRAM_SHOWCASE_REPLACE,
          access_id: this.access_id,
          products: this.dataList |> map({ product_id: it.product_id, activity_url: it.activity_url })
        })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        const results = data?.results
        if (results?.length > 0) {
          uni.showToast({
            title: `有${results.length}橱窗商品添加失败`,
            icon: 'none'
          })
        }
        const f = (item) => {
          return results |> map(it.product_id) |> includes(item.product_id)
        }
        this.dataList = this.dataList |> map(ifElse((a) => f(a), identity, evolve({ has_replace: () => true })))
        this.replaceData(1, results.length)
      } catch (e) {
        console.log(e)
      } finally {
        this.loadingButton = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.page-goods {
  min-height: 100vh;
  background: #f5f5f5;

  .douyin-view {
    height: 100rpx;
    background-color: #fff;
    background-image: url('~@cdn?4ce98ecaf2e5');
    background-repeat: no-repeat;
    background-size: 144rpx 124rpx;
    border-radius: 16rpx;
    background-position-x: 156rpx;
  }

  .box {
    padding: 24rpx;
    margin-top: 24rpx;
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

    .ratio-button-1 {
      padding: 5rpx 8rpx;
      background: #ff7752;
      border-radius: 4rpx 0 0 4rpx;
    }

    .ratio-button-2 {
      padding: 5rpx 8rpx;
      background: #fff;
      border: 1rpx solid #ff7752;
      border-radius: 0 4rpx 4rpx 0;
    }

    .add-button {
      position: absolute;
      right: 24rpx;
      bottom: 24rpx;
      display: flex;
      width: 180rpx;
      height: 60rpx;
      font-size: 24rpx;
      color: #fff;
      background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
      border: none;
      border-radius: 43rpx;
      align-items: center;
      justify-content: center;

      &::after {
        display: none;
      }

      &::before {
        width: 11px;
        height: 11px;
      }
    }

    .success-button {
      position: absolute;
      right: 24rpx;
      bottom: 28rpx;
    }
  }

  .bottom-view {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 999;
    background: #fff;
    box-shadow: 0 -6rpx 22rpx -10rpx rgb(147 147 147 / 15%);

    .bottom-button {
      display: flex;
      height: 85rpx;
      font-size: 28rpx;
      color: #fff;
      background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
      border: none;
      border-radius: 43rpx;
      align-items: center;
      justify-content: center;

      &::after {
        display: none;
      }
    }
  }
}
</style>
