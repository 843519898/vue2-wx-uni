<template>
  <view>
    <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" :round="16" @close="onClose">
      <view class="picker-body">
        <view class="picker-title mb50">
          <text class="c333 fs36 font-weight-600">{{ title }}</text>
        </view>
        <u-radio-group v-model="value" style="width: 100%" @change="radioChange">
          <scroll-view :scroll-y="true" class="picker-main">
            <no-data-com v-if="!loading && dataList.length === 0" title="暂无抖音号"></no-data-com>
            <view
              v-for="(item, index) in dataList"
              :key="index"
              class="item-box mb24 flex align-items-center justify-content-space-between pl32 pr32"
              :class="[item.access_id === value ? 'border-box' : '']"
              @click="onClickRadio(item)"
            >
              <view class="flex align-items-center">
                <view class="avatar-image mr16">
                  <image :src="item.info.avatar_medium" style="width: 100%; height: 72rpx"></image>
                </view>
                <text class="fs28 c333">{{ item.info.nickname }}</text>
              </view>
              <u-radio active-color="#FF5628" :name="item.access_id" @change="radioChange"></u-radio>
            </view>
          </scroll-view>
        </u-radio-group>
      </view>
      <view class="bottom-button flex align-items-center pl24 pr24 pt18 pb18 safe-area-inset-bottom">
        <button class="bottom-button-2 mb18" @click="onSave">确认切换</button>
      </view>
      <view class="image-close" style="z-index: 10090" @click="onClose"></view>
    </u-popup>
  </view>
</template>

<script>
import { getTalentList } from '@/services/module/takeSample'
import NoDataCom from '@/components/common/no-data-com'
import { filter, map } from 'ramda'

export default {
  name: 'DouSelectPopup',
  components: { NoDataCom },
  props: {
    title: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      show: false,
      dataList: [],
      loading: false,
      value: '',
      product_id: '',
      loadingButton: false,
      customStyle: {
        flex: 1
      }
    }
  },
  methods: {
    onOpen(list, access_id) {
      this.dataList = list
      console.log(list)
      this.show = true
      this.value = access_id
      this.$emit('open')
    },
    onClose() {
      this.show = false
      this.$emit('close')
    },
    onClickRadio({ access_id }) {
      this.value = access_id
    },
    onSuccess() {
      this.getData()
    },
    radioChange() {},
    onSave() {
      if (!this.value) {
        uni.showToast({
          title: '请选择抖音号',
          icon: 'none'
        })
        return
      }
      this.$emit('selectDou', this.value)
      this.onClose()
    },
    async getData() {
      this.loading = true
      try {
        const product_id = this.product_id
        const {
          data: { data, errCode, errMsg }
        } = await getTalentList({ product_id })
        if (errCode != 0) {
          return
        }
        this.dataList =
          data
          |> map((item) => {
            item.show = false
            return item
          })
          |> filter((n) => n.author_id !== '')
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';

.picker-body {
  width: 100%;
  padding-top: 32rpx;

  .picker-title {
    padding-left: 32rpx;
  }

  .picker-main {
    height: 800rpx;
    padding-right: 24rpx;
    padding-left: 24rpx;
    margin-bottom: 150rpx;
    box-sizing: border-box;

    .item-box {
      height: 140rpx;
      background: rgb(255 255 255 / 90%);
      border: 1rpx solid #d1d1d1;
      border-radius: 8rpx;
      box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

      .avatar-image {
        height: 72rpx;
        max-width: 72rpx;
        min-width: 72rpx;
        overflow: hidden;
        border-radius: 50%;
      }
    }

    .is-disable {
      opacity: 0.4;
    }

    .border-box {
      border: 1px solid #ff7752;
    }
  }
}

.image-close {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?a7cb8e752b90') no-repeat;
  background-size: cover;
}

.bottom-button {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);

  .bottom-button-1 {
    display: flex;
    height: 85rpx;
    font-size: 28rpx;
    color: #ff7752;
    background: rgb(255 135 85 / 24%);
    border: none;
    border-radius: 50rpx 0 0 50rpx;
    flex: 1;
    align-items: center;
    justify-content: center;

    &::after {
      display: none;
    }
  }

  .bottom-button-2 {
    display: flex;
    height: 85rpx;
    font-size: 28rpx;
    color: #fff;
    background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
    border: none;
    border-radius: 50rpx;
    flex: 1;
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
