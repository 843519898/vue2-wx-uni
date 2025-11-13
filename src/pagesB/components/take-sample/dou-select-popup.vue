<template>
  <view>
    <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="16rpx" @close="onClose">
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
              :class="[
                item.user_open_info.open_id === value ? 'border-box' : '',
                needCheck && item.status === 0 ? 'is-disable' : ''
              ]"
              @click="onClickRadio(item)"
            >
              <view class="flex align-items-center">
                <view class="avatar-image mr16">
                  <image :src="item.user_open_info.avatar" style="width: 100%; height: 72rpx"></image>
                </view>
                <text class="fs28 c333">{{ item.user_open_info.nickname }}</text>
              </view>
              <view v-if="needCheck && item.status == 0" class="fs24 text-align-right ellipsis-1">{{
                item.error_str
              }}</view>
              <u-radio
                v-else
                :name="item.user_open_info.open_id"
                active-color="#FF5628"
                @change="radioChange"
              ></u-radio>
            </view>
          </scroll-view>
        </u-radio-group>
      </view>
      <view
        class="bottom-button flex align-items-center pl24 pr24 pt18 pb18 safe-area-inset-bottom"
        style="z-index: 10000"
      >
        <button class="bottom-button-1 mb18" @click="addUser">新增抖音号</button>
        <button :loading="loadingButton" class="bottom-button-2 mb18" @click="onSave">确认</button>
      </view>
      <view class="image-close" style="z-index: 10069" @click="onClose"></view>
      <auth-dou-popup ref="authDouPopup" @success="onSuccess"></auth-dou-popup>
    </u-popup>
  </view>
</template>

<script>
import { getTalentList } from '@/services/module/takeSample'
import NoDataCom from '@/components/common/no-data-com.vue'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import { filter, map } from 'ramda'

export default {
  name: 'DouSelectPopup',
  components: { AuthDouPopup, NoDataCom },
  props: {
    title: {
      type: String,
      default: ''
    },
    //是否需要判断橱窗情况
    needCheck: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      show: false,
      loading: false,
      value: '',
      product_id: '',
      loadingButton: false,
      dataList: []
    }
  },
  methods: {
    onOpen({ product_id }, list) {
      this.product_id = product_id
      // this.getData()
      this.dataList = list
      console.log(list)
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onClickRadio({ user_open_info, status }) {
      if (this.needCheck && status === 0) return
      this.value = user_open_info.open_id
    },
    addUser() {
      this.$refs.authDouPopup.onOpen()
    },
    onSuccess() {
      this.getData()
    },
    radioChange() {},
    onSave() {
      let obj = {}
      this.dataList.forEach((item) => {
        if (item.user_open_info.open_id === this.value) {
          obj = item
        }
      })
      if (!this.value) {
        uni.showToast({
          title: '请选择抖音号',
          icon: 'none'
        })
        return
      }
      this.$emit('selectDou', obj)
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
@import '../../../style/conf';

.picker-body {
  z-index: 9999;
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
    border-radius: 0 50rpx 50rpx 0;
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
