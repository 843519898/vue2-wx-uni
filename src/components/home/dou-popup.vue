<template>
  <view>
    <u-popup :show="show" mode="bottom" :close-on-click-overlay="false" round="16rpx">
      <view class="picker-body pt24">
        <div class="flex justify-content-end pr24">
          <div style="width: 80rpx; height: 40rpx" class="flex justify-content-end" @click="onClose">
            <u-icon name="close" color="#333333" size="32"></u-icon>
          </div>
        </div>
        <div class="fs44 font-weight-600 c333 pl40">为你的抖音号推荐专属商品</div>
        <div v-if="show" class="pl40 pr40 mt48">
          <u-search
            ref="searchRef"
            v-model="keyword"
            :search-icon-size="16"
            search-icon="https://cdn-static.chanmama.com/sub-module/static-file/5/f/f26cb3aeec"
            placeholder="请输入您的抖音昵称或抖音号"
            :focus="focus"
            shape="round"
            border-color="rgba(151, 151, 151, 0.22)"
            bg-color="#fff"
            placeholder-color="#999999"
            :show-action="false"
            style="width: 100%; font-size: 28rpx"
            height="88rpx"
            :maxlength="20"
            @change="onSearch"
          ></u-search>
        </div>
        <u-radio-group v-model="value" style="width: 100%" @change="radioChange">
          <scroll-view :scroll-y="true" class="picker-main safe-area-inset-bottom">
            <!--            <no-data-com v-if="!loading && dataList.length === 0" title="暂无抖音号"></no-data-com>-->
            <view
              v-for="(item, index) in dataList"
              :key="index"
              class="item-box flex align-items-center"
              :class="[item.author_id === 0 || item.author_id === '' ? 'no-active' : '']"
              @click="onClickRadio(item)"
            >
              <view
                v-if="item.author_id === 0 || item.author_id === ''"
                style="min-width: 100rpx"
                class="text-align-right fs24"
                >{{ item.reason }}</view
              >
              <u-radio v-else :name="item.author_id" active-color="#FF5628" @change="radioChange"></u-radio>
              <view class="flex align-items-center ml40">
                <view class="avatar-image mr16">
                  <image :src="item.avatar" style="width: 100%; height: 72rpx; border-radius: 50%"></image>
                </view>
                <div>
                  <div class="fs28 c333">{{ item.nickname }}</div>
                  <div class="fs24 c999">抖音号:{{ item.yd_id }}</div>
                </div>
              </view>
            </view>
            <div v-if="!(!loading && dataList.length === 0)" class="fs24 c999 text-align-center mt40">
              如果没找到你的账号，请使用抖音号搜索
            </div>
          </scroll-view>
        </u-radio-group>
        <view class="bottom-button pt18 flex align-items-center pl24 pr24">
          <button :loading="loadingButton" class="bottom-button-2 mb18" @click="onSave">下一步</button>
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script>
import { find, propEq } from 'ramda'
import { getSearchAuthor, temporarySave } from '../../services/module/dou'
import { trackEvent } from '../../common/event'
import { debounce } from '@/utils/tools'

export default {
  name: 'DouPopup',
  props: {
    title: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      show: false,
      keyword: '',
      dataList: [],
      loading: false,
      value: -1,
      loadingButton: false,
      focus: false
    }
  },
  methods: {
    onOpen() {
      console.log('hideTabBar')
      uni.hideTabBar({
        complete: (res) => {
          this.show = true
          setTimeout(() => {
            this.focus = true
          }, 400)
        }
      })
    },
    onClose() {
      uni.showTabBar()
      console.log('showTabBar')
      this.show = false
      this.focus = false
    },
    onSearch: debounce(async function () {
      try {
        this.loading = true
        const {
          data: { errCode, data, errMsg }
        } = await getSearchAuthor({
          keyword: this.keyword
        })
        this.dataList = data ?? []
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    }, 500),
    onClickRadio({ author_id }) {
      if (author_id === 0 || author_id === '') return
      this.value = author_id
    },
    radioChange() {},
    async onSave() {
      if (this.value === -1) {
        uni.showToast({
          title: '请选择抖音号',
          icon: 'none'
        })
        return
      }
      const query = this.dataList |> find(propEq('author_id', this.value))
      trackEvent('选品', '点击', '冷启动弹窗-提供抖音号', '', query)
      try {
        const {
          data: { data, errCode, errMsg }
        } = await temporarySave(query)
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.show = false
        this.focus = false
        this.$emit('ok', this.dataList |> find(propEq('author_id', this.value)))
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import 'style/conf';

.picker-body {
  z-index: 9999;
  width: 100%;

  .picker-main {
    height: 950rpx;
    padding-right: 40rpx;
    padding-left: 40rpx;
    margin-bottom: 70rpx;
    box-sizing: border-box;

    .item-box {
      height: 140rpx;
      background: rgb(255 255 255 / 90%);
      //box-shadow: 0rpx 6rpx 22rpx -10rpx rgba(147, 147, 147, 0.1);
      border-bottom: 2rpx solid rgb(151 151 151 / 10%);

      .avatar-image {
        height: 72rpx;
        max-width: 72rpx;
        min-width: 72rpx;
        overflow: hidden;
        border-radius: 50%;
      }
    }

    .no-active {
      opacity: 0.5;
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

  .bottom-button-2 {
    display: flex;
    width: 380rpx;
    height: 86rpx;
    font-size: 32rpx;
    color: #fff;
    background: #ff5628;
    border: none;
    border-radius: 44rpx;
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
