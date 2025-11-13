<template>
  <u-popup :show="show" mode="bottom" :safe-area-inset-bottom="true" round="16rpx" @close="onClose">
    <view class="picker-body">
      <view class="picker-title mb50">
        <text class="c333 fs36 font-weight-600">{{ title }}</text>
      </view>
      <u-radio-group v-model="value" @change="radioChange">
        <scroll-view :scroll-y="true" class="picker-main">
          <no-data-com v-if="!loading && dataList.length === 0" title="暂无地址信息"></no-data-com>
          <view
            v-for="(item, index) in dataList"
            :key="index"
            class="item-box mb24 flex flex-direction-column justify-content-center pl32"
            :class="[item.id === value ? 'border-box' : '']"
            @click="onClickRadio(item)"
          >
            <view class="flex align-items-center justify-content-space-between">
              <text class="fs36 c333 font-weight-500"
                >{{ item.name }}<text class="ml24">{{ item.phone }}</text></text
              >
              <view v-if="item.default_flag === 1" class="title-right fs22 cff7752">默认</view>
            </view>
            <view class="fs26 c333 mt16 mb16">{{ formatAddress(item) }}</view>
            <view class="flex justify-content-space-between align-items-center">
              <view class="flex align-items-center" @click.stop="onEdit(item)">
                <image :src="require('@cdn?022bffd6d827')" style="width: 30rpx; height: 30rpx"></image>
                <text class="ml8 fs24 c999">编辑</text>
              </view>
              <u-radio :name="item.id" active-color="#FF5628" @change="radioChange"></u-radio>
            </view>
          </view>
        </scroll-view>
      </u-radio-group>
    </view>
    <view
      class="bottom-button flex align-items-center pl24 pr24 pt18 pb18 safe-area-inset-bottom"
      style="z-index: 10000"
    >
      <button class="bottom-button-1 mb18" @click="addUser">新增收货地址</button>
      <button :loading="loadingButton" class="bottom-button-2 mb18" @click="onSave">确认</button>
    </view>
    <view class="image-close" style="z-index: 10090" @click="onClose"></view>
  </u-popup>
</template>

<script>
import NoDataCom from '@/components/common/no-data-com.vue'
import { getUserAddress } from '@/services/module/takeSample'
import { cmmRoutes } from '@/routes'

export default {
  name: 'AddressSelectPopup',
  components: { NoDataCom },
  props: {
    title: {
      type: String,
      default: ''
    },
    addressList: {
      type: Array,
      default: () => {
        return []
      }
    }
  },
  data() {
    return {
      show: false,
      dataList: [],
      loading: false,
      value: '',
      loadingButton: false
    }
  },
  watch: {
    addressList(newVal, oldVal) {
      this.dataList = newVal?.map((item) => {
        if (item.default_flag === 1 && !this.value) {
          this.value = item.id
        }
        item.show = false
        return item
      })
    }
  },
  methods: {
    onOpen({ id }) {
      this.value = id
      //this.getData()
      this.show = true
    },
    onClose() {
      this.show = false
    },
    onClickRadio({ id }) {
      this.value = id
    },
    addUser() {
      cmmRoutes.nav2_addressEdit()
    },
    onEdit(addressInfo) {
      cmmRoutes.nav2_addressEdit({ addressInfo: addressInfo })
    },
    onSuccess() {
      this.getData()
    },
    radioChange() {},
    onSave() {
      let obj = {}
      this.dataList.forEach((item) => {
        if (item.id === this.value) {
          obj = item
        }
      })
      this.$emit('selectAddress', obj)
      this.onClose()
    },
    async getData() {
      this.loading = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getUserAddress()
        if (errCode != 0) {
          return
        }
        this.dataList = data?.map((item) => {
          if (item.default_flag === 1 && !this.value) {
            this.value = item.id
          }
          item.show = false
          return item
        })
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    formatAddress({ address_info, address_detail }) {
      if (!address_info) return ''
      return address_info.replace(new RegExp('/', 'g'), '') + address_detail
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
      padding: 24rpx;
      border: 1px solid #d1d1d1;
      border-radius: 8px;
      box-shadow: 0 6px 22px -10px rgb(147 147 147 / 10%);

      .title-right {
        padding: 5rpx 8rpx;
        background: #ffefe8;
        border-radius: 4rpx;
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
