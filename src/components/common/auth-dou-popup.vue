<template>
  <view>
    <u-popup
      :show="show"
      round="24rpx"
      mode="center"
      :overlay-style="{
        zIndex: zIndex
      }"
      :z-index="zIndex"
      :safe-area-inset-bottom="false"
      @close="onClose"
    >
      <view class="pl30 pr30 pt46 pb40 flex flex-direction-column justify-content-center align-items-center c333">
        <text class="fs36 font-weight-500 mb16">{{ platformTitle }}</text>
        <view class="flex align-items-center justify-content-center flex-direction-column">
          <view class="c999 fs24 text-align-center" v-html="platformDesc"></view>
          <view v-if="!loading || isError" class="relative mt10">
            <image :src="`data:image/png;base64,${code_base_64}`" class="img-code"></image>
            <view
              v-if="authorizationExpirationTime <= 0 || isError"
              class="cover flex align-items-center justify-content-center"
            >
              <view>
                <u--image
                  :src="require('@cdn?45d269a3220f')"
                  width="90rpx"
                  height="90rpx"
                  @click="initTime"
                ></u--image>
              </view>
            </view>
          </view>
          <view v-else class="loading-box flex align-items-center justify-content-center">
            <u-loading-icon color="#FF7752" />
          </view>
        </view>
        <template v-if="!loading && !isError">
          <view v-if="authorizationExpirationTime > 0" class="c86909C fs24"
            >{{ authorizationExpirationTime }}s后过期</view
          >
          <view v-else class="c86909C fs24">二维码已过期</view>
        </template>

        <view
          v-if="!isPlatformDou"
          class="fs28 c4E5969 mt30 pt-30 w-full text-center"
          style="border-top: 2rpx solid #ebedf0"
        >
          授权后您可以
        </view>
        <view class="bottom-box" style="margin-right: auto; margin-left: auto">
          <view v-if="isPlatformDou" class="fs28 c4E5969 w-full text-center font-500 mb-20">
            授权≠签约，定向商品不会替换链接
          </view>
          <view class="ml-20 flex flex-col">
            <view
              v-for="(item, index) in authPermissions"
              :key="index"
              :class="['flex', 'align-items-center justify-content-start', index > 0 ? 'mt24' : '']"
            >
              <image
                :src="item.icon"
                :style="
                  isPlatformDou
                    ? 'height: 32rpx; max-width: 32rpx; min-width: 32rpx'
                    : 'height: 32rpx; max-width: 32rpx; min-width: 32rpx'
                "
              ></image>
              <view :class="[isPlatformDou ? 'c86909C fs24 ml12' : 'c86909C fs20 ml16']">{{ item.text }}</view>
            </view>
          </view>
        </view>
        <!-- #ifdef MP-WEIXIN -->
        <div
          style="width: 100%; height: 88rpx; background: #ff5628"
          class="flex align-items-center justify-content-center br96 fs28 cfff mt32 font-500"
          @click="onSave"
        >
          保存二维码
        </div>
        <!-- #endif -->
        <!-- #ifdef H5 -->
        <div class="flex align-items-center justify-content-center br42 fs30 mt-20">
          请截图或长按二维码保存图片
        </div>
        <!-- #endif -->
        <view class="image-close" @click="onClose"></view>
      </view>
    </u-popup>
    <new-customer-service-popup ref="customerServicePopup"></new-customer-service-popup>
    <task-finish-popup v-if="isPlatformDou" ref="taskFinishPopup" />
    <u-modal
      class="xhs-err-modal"
      :show="showXhsAuth"
      title="提示"
      content="未开通买手合作无法授权，请先到小红书平台开通买手权益"
      @confirm="showXhsAuth = false"
    ></u-modal>
    <auth-dou-success-popup ref="authDouSuccessPopup" :parent-page="parentPage"></auth-dou-success-popup>
  </view>
</template>

<script>
import { mapState } from 'vuex'
import timeout from '@/utils/timeout'
import { gls, rls } from '@/utils/storage'
import { onSaveImage, showToast, getAppInlineH5Url } from '@/utils/tools'
import { reportWxEvent, trackEvent } from '../../common/event'
import TaskFinishPopup from '@/components/lottery/task-finish-popup.vue'
import showMixin from '@/mixins/show-status'
import NewCustomerServicePopup from '@/components/common/new-customer-service-popup'
import AuthDouSuccessPopup from '@/components/common/auth-dou-success-popup'
import { isRelease } from '@/utils/env'
import { queueManagement } from '@/utils/queue-management'

// 动态导入各平台相关服务
import { bindTutor, douOpenCheck as douOpenCheckDou, openConnect as openConnectDou } from '@/services/module/dou'
import { douOpenCheck as douOpenCheckXhs, openConnect as openConnectXhs } from '@/services/module/xhs'
import { douOpenCheck as douOpenCheckKs, openConnect as openConnectKs } from '@/services/module/kuaishou'

// 不同平台的过期时间
const expirationTimes = {
  douyin: 250,
  xiaohongshu: 120,
  kuaishou: 250
}

export default {
  name: 'AuthDouPopup',
  components: { TaskFinishPopup, NewCustomerServicePopup, AuthDouSuccessPopup },
  mixins: [showMixin],
  props: {
    parentPage: {
      type: Number,
      required: false
    },
    zIndex: {
      type: Number,
      required: false,
      default: 10075
    }
  },
  data() {
    return {
      show: false,
      showXhsAuth: false,
      code_base_64: '',
      state: '',
      loading: false,
      codeTs: null,
      promiseCb: null,
      errCode: 0,
      authorizationExpirationTime: 250, // 默认值，将在 mounted 中根据平台更新
      intervalTime: null,
      workAwaitPromise: null,
      promiseState: null,
      // 各平台授权权限说明
      platformPermissions: {
        douyin: [
          { icon: require('@cdn?07b70e273f76'), text: '橱窗高佣保障，定向链接不会被替换' },
          { icon: require('@cdn?07b70e273f76'), text: '400w+高佣选品库，一键领样/加橱窗' },
          { icon: require('@cdn?07b70e273f76'), text: '同步账号基础信息及查看账号运营数据' },
          { icon: require('@cdn?07b70e273f76'), text: '管理账号橱窗，免费定制橱窗高佣' },
          { icon: require('@cdn?07b70e273f76'), text: '秒级订单监控，账号出单数据全掌握' },
          { icon: require('@cdn?07b70e273f76'), text: '海量免费原创素材下载，一键跟创热点视频' }
        ],
        xiaohongshu: [
          { icon: require('@cdn?8139ed31aefd'), text: '解锁海量专属高佣商品，轻松添加到您的选品' },
          { icon: require('@cdn?8139ed31aefd'), text: '轻松查看账号带货收益' },
          { icon: require('@cdn?8139ed31aefd'), text: '同步账号基础信息' }
        ],
        kuaishou: [
          {
            icon: require('@cdn?8139ed31aefd'),
            text: '同步快手账户的公开信息，包括头像、昵称、性别、地区、粉丝数、关注数'
          },
          { icon: require('@cdn?8139ed31aefd'), text: '获取和更新快手账户的商品信息' },
          { icon: require('@cdn?8139ed31aefd'), text: '获取快手账户的订单信息' }
        ]
      },
      // 各平台标题
      platformTitles: {
        douyin: 'Dou音扫码授权',
        xiaohongshu: `${isRelease ? '小红书APP' : ''}扫码授权`,
        kuaishou: `${isRelease ? '快手APP' : ''}扫码授权`
      },
      // 各平台描述
      platformDescs: {
        douyin: `保存二维码，打开${isRelease ? 'Dou音扫描；' : ''}<br>点击”同意授权“完成授权`,
        xiaohongshu: `请使用最新版本${isRelease ? '小红书APP' : ''}，扫码便于成功授权`,
        kuaishou: `请使用最新版本${isRelease ? '快手APP' : ''}，扫码便于成功授权`
      }
    }
  },
  computed: {
    ...mapState({
      currentPlatform: (state) => state.platform.currentPlatform || 'douyin'
    }),
    isPlatformDou() {
      return this.currentPlatform === 'douyin'
    },
    isPlatformXhs() {
      return this.currentPlatform === 'xiaohongshu'
    },
    isPlatformKs() {
      return this.currentPlatform === 'kuaishou'
    },
    platformTitle() {
      return this.platformTitles[this.currentPlatform] || this.platformTitles.douyin
    },
    platformDesc() {
      return this.platformDescs[this.currentPlatform] || this.platformDescs.doudouyindouyin
    },
    authPermissions() {
      return this.platformPermissions[this.currentPlatform] || this.platformPermissions.douyin
    },
    isError() {
      return this.errCode !== 0
    },
    // 根据平台获取对应的 API 方法
    openConnectApi() {
      if (this.isPlatformXhs) return openConnectXhs
      if (this.isPlatformKs) return openConnectKs
      return openConnectDou
    },
    douOpenCheckApi() {
      if (this.isPlatformXhs) return douOpenCheckXhs
      if (this.isPlatformKs) return douOpenCheckKs
      return douOpenCheckDou
    }
  },
  mounted() {
    // 根据平台设置过期时间
    this.authorizationExpirationTime = expirationTimes[this.currentPlatform] || expirationTimes.douyin
  },
  async onShow() {
    this.$forceUpdate()
    // 如果打开时定时器还开着，就继续请求接口
    await timeout(500)
    if (this.intervalTime) {
      this.workTime()
    }
  },
  beforeDestroy() {
    this.closeWorkTime()
  },
  methods: {
    async onOpen(immediate = true) {
      if (this.isPlatformDou) {
        trackEvent('AuthorizedTiktokNumber', 'View', '', '', {
          parentPage: this.parentPage
        })
      }
      // 使用队列管理，认证弹窗支持立即执行（主动触发时）
      // immediate=true 表示主动触发，应该立即显示；immediate=false 表示系统自动触发，走正常队列
      if (immediate) {
        this.realOpen()
        return new Promise((resolve) => {
          this.promiseCb = resolve
        })
      }
      queueManagement.pushQueue(['auth-dou-popup', this.realOpen, true, 2, immediate])
      return new Promise((resolve) => {
        this.promiseCb = resolve
      })
    },
    realOpen() {
      // 调用open会触发两次onOpen()
      this.openAuth()
      this.show = true
    },
    onClose({ isSuccess = false } = {}) {
      this.closeWorkTime()
      this.show = false
      // 从队列中移除当前弹窗
      queueManagement.shiftQueue('auth-dou-popup')
      // 触发认证弹窗关闭事件
      uni.$emit('authPopupClosed')
      this.promiseCb?.(isSuccess)
    },
    // 获取二维码
    async openAuth() {
      this.authorizationExpirationTime = expirationTimes[this.currentPlatform] || expirationTimes.douyin
      this.loading = true
      try {
        const {
          data: { data, errCode, errMsg }
        } = await this.openConnectApi({ authorized_tiktok_number: this.parentPage })
        this.errCode = errCode
        if (this.isError) {
          uni.showModal({
            title: '提示',
            content: errMsg,
            showCancel: false
          })
          return
        }
        this.code_base_64 = data.code_base_64 ?? ''
        this.state = data?.state
        this.setWorkTime()
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    // 轮询检查
    async getOpenDou() {
      try {
        const params = {
          state: this.state,
          authorized_tiktok_number: this.parentPage
        }

        if (this.isPlatformDou) {
          const { data } = await this.douOpenCheckApi(params, () => {
            if (this.$refs.taskFinishPopup) {
              this.$refs.taskFinishPopup.onOpen(() => {
                let routes = getCurrentPages()
                const lotteryRouteIndex = routes.findIndex((it) => it.route === 'pages_activity/lottery/index')
                console.log('lotteryRouteIndex', lotteryRouteIndex)
                if (lotteryRouteIndex !== -1) {
                  uni.navigateBack({
                    delta: routes.length - 1 - lotteryRouteIndex
                  })
                } else {
                  uni.navigateTo({
                    url: '/pages_activity/lottery/index'
                  })
                }
              })
            }
          })
          return data
        } else {
          const { data } = await this.douOpenCheckApi(params)
          return data
        }
      } catch (e) {
        console.log(e)
      }
    },
    // 设置轮训
    setWorkTime() {
      // 每次设置轮询前先判断是否有定时器执行 有则先清除
      this.closeWorkTime()

      this.authorizationExpirationTime = expirationTimes[this.currentPlatform] || expirationTimes.douyin
      this.intervalTime = setInterval(() => {
        if (this.authorizationExpirationTime > 0) {
          this.authorizationExpirationTime--
          this.workTime()
        } else {
          this.closeWorkTime()
        }
      }, 1000)
    },
    closeWorkTime() {
      if (this.intervalTime) {
        clearInterval(this.intervalTime)
        this.intervalTime = null
      }
    },
    // 轮询
    async workTime() {
      if (this._isDestroyed) {
        this.closeWorkTime()
        return false
      }
      if (this._show_status_promise_) {
        await this._show_status_promise_
      }
      if (this.promiseState === 'Pending') return false
      this.promiseState = 'Pending'
      this.$forceUpdate()
      const res = await this.getOpenDou()
      this.workAwaitPromise = new Promise((resolve) => {
        setTimeout(() => {
          resolve()
        }, 1500)
      })
      this.workAwaitPromise.then((result) => {
        this.promiseState = 'Fulfilled' // 更新状态为 Fulfilled
      })

      this.errCode = res.errCode
      if (this.isError) {
        if (this.isPlatformXhs && ['用户不存在买手身份', '用户未入驻小红书平台'].includes(res.errMsg)) {
          this.showXhsAuth = true
          this.closeWorkTime()
          return
        }
        const title = this.isPlatformXhs ? '蝉小红推品官' : '联系小蝉同学'
        const img = this.isPlatformXhs ? require('@cdn?603e09a15530') : require('@cdn?5c6b7cdc9abf')
        this.$refs.customerServicePopup.onOpen({
          title,
          img,
          desc: '长按二维码联系',
          errMsg: res.errMsg === '用户未入驻小红书平台' ? '未开通买手合作无法授权' : res.errMsg || ''
        })
        // 轮询结果服务报异常则停止轮询 让用户主动重新获取
        this.closeWorkTime()
        return
      }

      // 处理不同平台的成功响应
      if (this.isPlatformDou) {
        if (res.data == 'true') {
          this.postBindTutor(res.extraData.author_id)
          this.$emit('success', res.extraData.author_id)
          this.onClose({ isSuccess: true })
          this.$refs.authDouSuccessPopup.open(res.extraData)
        }
      } else {
        // 小红书和快手使用相同的响应结构
        if (res.data.result) {
          this.$emit('success', res.data.author_id)
          this.onClose({ isSuccess: true })
        }
      }
    },
    async postBindTutor(author_id) {
      // 仅抖音平台需要处理
      if (!this.isPlatformDou) return

      const material_scene = gls('material_scene')
      if (material_scene) {
        const {
          data: { data, errCode, errMsg }
        } = await bindTutor({
          ins_tutor_id: material_scene,
          author_id
        })
        if (errCode != 0) {
          return
        }
        rls('material_scene')
      }
    },
    // 初始化参数
    async initTime() {
      if (this.loading) return
      this.loading = true
      await this.openAuth()
    },
    onSave() {
      if (!this.code_base_64) {
        showToast('请等待图片加载')
        return
      }

      if (this.authorizationExpirationTime > 0) {
        if (this.isPlatformDou) {
          trackEvent('AccreditDYQRCode', 'Click', 'SaveQRCode', '', {
            parentPage: this.parentPage
          })
          reportWxEvent('accreditdyqrcode_click_saveqrcode')
        }
        onSaveImage(this.code_base_64)
      } else {
        uni.showToast({
          title: '二维码已过期，请重新刷新二维码',
          icon: 'none'
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.cover {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background: rgb(255 255 255 / 90%);
}

.bottom-box {
  width: 558rpx;
  padding: 20rpx;
  margin-top: 32rpx;
  background: #f7f8fa;
  border-radius: 16rpx;
}

.img-code {
  width: 320rpx;
  height: 320rpx;
}

.image-close {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  width: 32rpx;
  height: 32rpx;
  background: url('~@cdn?598aa3a1a203') no-repeat;
  background-size: cover;
}

.loading-box {
  width: 160rpx;
  height: 160rpx;
}

/* 新增客服样式 */
.customer-service {
  padding: 20rpx 0;
}

.service-inner {
  padding: 16rpx 30rpx;
  background: #fff2f0;
  border: 1rpx solid #ffded8;
  border-radius: 30rpx;
}

.service-text {
  font-size: 26rpx;
  font-weight: 500;
  color: #ff5628;
}

.xhs-err-modal {
  ::v-deep .u-transition {
    z-index: 10080 !important;
  }
}
</style>
