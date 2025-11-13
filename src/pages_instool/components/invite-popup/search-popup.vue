<template>
  <view>
    <u-popup :show="show" mode="bottom" round="16rpx" @close="onClose">
      <view class="picker-body pt24">
        <div class="flex justify-content-end pr24">
          <u-icon name="close" color="#333333" size="32rpx" @click="onClose"></u-icon>
        </div>
        <div class="fs44 font-weight-600 c333 pl40">请选择达人</div>
        <div v-if="show" class="pl40 pr40 mt48">
          <u-search
            ref="searchRef"
            v-model="keyword"
            placeholder="请输入您想邀请的抖音号/昵称"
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
              v-for="item in dataList"
              :key="item.author_id"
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
                  <image :src="item.avatar" style="width: 100%; height: 76rpx; border-radius: 50%"></image>
                </view>
                <div>
                  <div class="fs28 c333">{{ item.nickname }}</div>
                  <div class="fs24 c999 flex ellipsis">
                    <div class="mr32">带货等级：L{{ item.jx_level }}</div>
                    <div>粉丝数:{{ getNumberShow(item.follower_count) }}</div>
                  </div>
                </div>
              </view>
            </view>
            <div v-if="!(!loading && dataList.length === 0)" class="fs24 c999 text-align-center mt40">
              如果没找到你的账号，请使用抖音号搜索
            </div>
          </scroll-view>
        </u-radio-group>
        <view class="bottom-button pt18 flex align-items-center pl24 pr24">
          <button :loading="loadingButton" class="bottom-button-2 mb18" @click="onSave">确认</button>
        </view>
      </view>
    </u-popup>
  </view>
</template>

<script>
import { find, prop, propEq } from 'ramda'
import { getSearchAuthor } from '@/services/module/dou'
import { officerNameByAuthorId } from '@/services/module/instool/invite'
import { getNumberShow } from '@/utils/tools'

export default {
  name: 'SearchPopup',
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
  watch: {
    keyword(n) {
      this.value = -1
    }
  },
  methods: {
    getNumberShow,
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
      console.log('showTabBar')
      uni.showTabBar()
      this.show = false
      this.focus = false
    },
    async onSearch() {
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
    },
    onClickRadio(item) {
      console.log('onClickRadio', item)
      const { author_id } = item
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
      const author_id = this.dataList |> find(propEq('author_id', this.value)) |> prop('author_id')
      console.log('author_id', author_id)
      try {
        const {
          data: { data, errCode, errMsg }
        } = await officerNameByAuthorId({ authorId: author_id })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.show = false
        this.focus = false
        this.$emit('ok', this.dataList |> find(propEq('author_id', this.value)), data)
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
        height: 76rpx;
        max-width: 76rpx;
        min-width: 76rpx;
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
