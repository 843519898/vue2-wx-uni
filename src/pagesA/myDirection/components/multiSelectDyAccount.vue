<template>
  <view>
    <u-popup
      :show="show"
      :duration="duration"
      mode="bottom"
      safe-area-inset-bottom
      :round="16"
      width="100%"
      z-index="10070"
      @close="onClose"
    >
      <view class="picker-body">
        <view class="picker-title mb50">
          <text class="c333 fs36 font-weight-600">{{ title }}</text>
        </view>
        <u-radio-group style="width: 100%">
          <scroll-view :scroll-y="true" class="picker-main safe-area-inset-bottom">
            <no-data-com v-if="authorList.length === 0" title="暂无抖音号"></no-data-com>
            <view
              v-for="(item, index) in authorList"
              :key="index"
              class="item-box mb24 flex align-items-center justify-content-space-between pl32 pr32"
              :class="[
                item.checked ? 'border-box' : '',
                item.access_id === 0 || item.access_id === '' ? 'no-active' : ''
              ]"
              @click="onClickRadio(item)"
            >
              <view class="flex align-items-center">
                <view class="avatar-image mr16">
                  <image :src="item.avatar" style="width: 100%; height: 72rpx"></image>
                </view>
                <text class="fs28 c333">{{ item.nickname }}</text>
              </view>
              <view v-if="item.type === 1" style="min-width: 100rpx" class="text-align-right"
                >未授权，<span class="cff5110" @click="addUser">立即授权</span></view
              >
              <template v-else>
                <div v-if="item.checked">
                  <img src="@cdn?aebec6fc9d54" style="width: 44rpx; height: 44rpx" />
                </div>
                <div v-else class="cx-border-4 br50p" style="width: 44rpx; height: 44rpx"></div>
              </template>
            </view>
          </scroll-view>
        </u-radio-group>
        <view class="bottom-button pt18 flex align-items-center pl24 pr24">
          <button class="bottom-button-1 mb18" @click="addUser">新增抖音号</button>
          <button class="bottom-button-2 mb18" @click="onSave">确认</button>
        </view>
      </view>
      <view class="image-close" style="z-index: 9999" @click="onClose"></view>
    </u-popup>
    <auth-dou-popup ref="authDouPopup" :parent-page="DIRETIONADDDOU" @success="onSuccess" />
  </view>
</template>

<script>
import { getUserAuthor } from '@/services/module/user'
import { find, map } from 'ramda'
import { it } from 'partial-application.macro'
import AuthDouPopup from '@/components/common/auth-dou-popup'
import { DIRETIONADDDOU } from '@/utils/const/parent-page'

export default {
  name: 'MultiSelectDyAccount',
  components: { AuthDouPopup },
  props: {
    title: {
      type: String,
      default: ''
    },
    duration: {
      type: Number,
      default: 250
    },
    checkedList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      DIRETIONADDDOU,
      show: false,
      authorList: []
    }
  },
  mounted() {},
  methods: {
    addUser() {
      this.$refs.authDouPopup.onOpen()
    },
    onSuccess() {
      this.getAuthor()
    },
    onClickRadio({ author_id }) {
      this.authorList
        |> map((item) => {
          if (item.author_id === author_id) {
            item.checked = !item.checked
          }
        })
      this.$nextTick(() => {
        this.$forceUpdate()
      })
    },
    checkboxChange(e) {
      console.log(e)
      const maxlength = 1
      let length = 0
      this.authorList |> map(it.checked ? length++ : null)
      if (length >= maxlength && e.value) {
        uni.showToast({
          title: `最多选择${maxlength}个抖音号`,
          icon: 'none'
        })
        return
      }
      const p = this.authorList |> find(it.author_id === e.name)
      p.checked = e.value
      this.$nextTick(() => {
        this.$forceUpdate()
      })
    },
    onOpen() {
      this.getAuthor()
      this.show = true
    },
    onClose() {
      console.log('onClose')
      this.show = false
    },
    async getAuthor() {
      const {
        data: { data, errCode }
      } = await getUserAuthor()
      this.authorList = (data ?? []).filter((it) => it.type !== 3)
      this.authorList
        |> map((item) => {
          item.checked = !!this.checkedList.find((itemy) => itemy.author_id === item.author_id)
        })
      console.log('getAuthor', this.authorList, this.checkedList)
    },
    onSave() {
      let checkedBox = []
      this.authorList
        |> map((item) => {
          if (item.checked) {
            checkedBox.push(item.author_id)
          }
        })

      if (checkedBox.length === 0) {
        uni.showToast({
          title: '请至少选择一个抖音号',
          icon: 'none'
        })
        return
      }
      this.$emit(
        'save',
        checkedBox,
        this.authorList.filter((item) => item.checked)
      )
      this.onClose()
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';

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

    .border-box {
      border: 1px solid #ff7752;
    }

    .no-active {
      opacity: 0.5;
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
  position: absolute;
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
