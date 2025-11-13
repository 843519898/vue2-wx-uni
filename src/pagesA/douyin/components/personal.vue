<template>
  <div class="pages fs28 c333" :style="{ height: 'calc(100vh - 44px)' }">
    <view class="don-box don-box-personal">
      <u-swipe-action>
        <!--        <view v-for="(item, index) of dataList" :key="index" class="don-box-item mb24">-->
        <!--        </view>-->
        <u-swipe-action-item
          v-for="(item, index) of dataList"
          :key="item.author_id"
          :options="options"
          :index="index"
          :show="item.show"
          @click="onClick(index)"
          @open="onOpen"
        >
          <view class="don-box-item-main flex flex-direction-row align-items-center justify-content-space-between">
            <view class="flex align-items-center justify-content-space-between">
              <view class="flex align-items-center">
                <u-image lazy-load shape="circle" :src="item.avatar_medium" width="72rpx" height="72rpx" />
                <text class="ml10 fs28">
                  {{ item.nickname }}
                </text>
              </view>
            </view>
            <view v-if="item.type === 1 || item.type === 3" class="c333 fs24">
              {{ item.type === 1 ? '未授权' : '已过期' }}，
              <span class="cff5110" @click="onDonPopup">前往授权</span>
            </view>
          </view>
        </u-swipe-action-item>
      </u-swipe-action>
      <NoDataCom v-if="isShow && !loading" title="暂无数据" />
      <view v-if="loading" class="w100p flex align-items-center justify-content-center pt10">
        <u-loading-icon text="正加载中..." text-size="18" color="#FF7752" text-color="#606266" />
      </view>
      <u-toast ref="uToast" />
    </view>
    <view v-if="isRelease" class="pages-foot pt18 safe-area-padding flex justify-content-center">
      <view class="add-btn mb18" @click="onDonPopup"> 新增账号 </view>
    </view>

    <u-modal
      :show="douPopup"
      :async-close="true"
      :show-cancel-button="true"
      confirm-color="#FF7752"
      @confirm="onDelDou"
      @cancel="douPopup = false"
    >
      <div slot="default" class="text-align-center fs30 c666">是否删除帐号授权?</div>
    </u-modal>
    <AuthDouPopup ref="authDouPopup" :parent-page="MINEADDDOU" @success="onSuccess" />
    <cash-remind-popup ref="cashRemindPopup" />
    <back-app></back-app>
  </div>
</template>

<script>
import { authDelete, temporaryDelete } from '@/services/module/dou'
import { hasPath } from 'ramda'
import AuthDouPopup from '@/components/common/auth-dou-popup'
import NoDataCom from '@/components/common/no-data-com'
import { MINEADDDOU } from '@/utils/const/parent-page'
import { isRelease } from '@/utils/env'

export default {
  components: {
    AuthDouPopup,
    NoDataCom
  },
  props: {
    loading: {
      type: Boolean,
      default: false
    },
    list: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      MINEADDDOU,
      selectIndex: 0,
      isLoading: false,
      douPopup: false,
      dataList: [],
      options: [
        {
          text: '删除',
          style: {
            backgroundColor: '#F03924',
            color: '#ffffff',
            'font-size': '28rpx',
            'border-radius': '0 6rpx 6rpx 0'
          }
        }
      ],
      isRelease
    }
  },
  computed: {
    isShow() {
      return !(this.dataList && this.dataList.length > 0)
    }
  },
  watch: {
    list(value) {
      this.dataList = value
    }
  },
  methods: {
    onClick(index) {
      this.selectIndex = index
      this.douPopup = true
    },
    onOpen(index) {
      // 先将正在被操作的swipeAction标记为打开状态，否则由于props的特性限制，
      // 原本为'false'，再次设置为'false'会无效
      this.dataList[index].show = true
      this.dataList.map((val, idx) => {
        if (index != idx) this.dataList[idx].show = false
      })
    },
    onDonPopup() {
      this.$refs.authDouPopup.onOpen()
    },
    async onDelDou() {
      try {
        this.isLoading = true
        const { access_id, type, author_id } = this.dataList[this.selectIndex]
        const fn = [2, 3].includes(type) ? authDelete : temporaryDelete
        const {
          data: { errCode, errMsg }
        } = await fn({ dy_uid: '', access_id, author_id })
        if (errCode != 0) {
          uni.showToast({
            title: errMsg,
            icon: 'error'
          })
          return
        }
        uni.showToast({
          title: '操作成功',
          icon: 'success'
        })
        this.dataList[this.selectIndex].show = false
        this.$emit('refresh')
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'error'
        })
      } finally {
        this.isLoading = false
        this.douPopup = false
      }
    },
    onSuccess(author_id) {
      this.$emit('auth-success')
    },
    hasPath
  }
}
</script>

<style lang="scss" scoped>
.pages {
  width: 100vw;
  background-color: #f5f5f5;
}

.don-box {
  height: calc(100vh - 188rpx);
  padding: 24rpx;
  overflow-y: auto;

  ::v-deep {
    .u-swipe-action-item {
      overflow: hidden;
      border: 1rpx solid #d1d1d1;
      border-radius: 8rpx;
    }

    .u-swipe-action-item + .u-swipe-action-item {
      margin-top: 24rpx;
    }
  }

  .don-box-item {
    overflow: hidden;
    border: 1rpx solid #d1d1d1;
    border-radius: 8rpx;
  }

  .don-box-item-main {
    height: 110rpx;
    padding: 34rpx 32rpx;
    background-image: url('~@cdn?91dc754fc42b');
    background-repeat: no-repeat;
    background-size: cover;
    border-radius: 8rpx;
    box-shadow: 0rpx 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);
  }
}

.pages-foot {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  padding-top: 18rpx;
  background-color: #fff;

  .add-btn {
    width: 702rpx;
    height: 85rpx;
    line-height: 85rpx;
    color: #fff;
    text-align: center;
    background: linear-gradient(90deg, #ff855a 0%, #ff7344 100%);
    border-radius: 43rpx;
  }
}
</style>
