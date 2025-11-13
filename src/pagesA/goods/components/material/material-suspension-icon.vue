<template>
  <div>
    <div v-if="showIcon" class="material-suspension-icon-box z999" @click="onClick">
      <u-image :src="iconSrc" width="108rpx" height="118rpx" />
      <auth-dou-popup ref="authDouPopupRef" />
      <attention-popup ref="attentionPopupRef" close-on-click-overlay />
    </div>
    <div v-if="showMaterialReceive">
      <material-receive-popup ref="materialReceivePopupRef" />
    </div>
    <cx-modal ref="materialConfirmPopupRef" />
  </div>
</template>

<script>
import { showToast } from '@/utils/tools'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import AttentionPopup from '@/pagesA/singleBlasting/components/attention-popup.vue'
import MaterialReceivePopup from '@/pagesA/goods/components/material/material-receive-popup.vue'
import { getGoodMaterialStatus, getUserMaterialStatus, setMaterialSubscribe } from '@/services/module/material'
import { exitLogin } from '@/common/login'
import CxModal from '@/pagesA/components/cx-modal.vue'
import store from '@/store'
import { trackEvent } from '@/common/event'

// 0-全局按钮不展示;
const STATUS_NO_SHOW = 0
// 1-活动开始，该商品无发布素材：我要素材；
const STATUS_SHOW_WANT = 1
// 2-活动开始，该商品有素材发布：领取素材;
const STATUS_SHOW_GET = 2

// 未关注公众号错误
const NO_FOLLOW_WECHAT = 40053
// 未绑定微信
const NO_BIND_WECHAT = 40051
// 无授权达人错误
const NO_AUTHOR = 70008

export default {
  name: 'MaterialSuspensionIcon',
  components: { CxModal, MaterialReceivePopup, AuthDouPopup, AttentionPopup },
  data() {
    return {
      showMaterialReceive: false,
      status: null,
      statusCode: null,
      product_id: null,
      clickPromise: null,
      loading: false,
      // 是否订阅素材
      isSubscribe: false
    }
  },
  computed: {
    showIcon() {
      return [STATUS_SHOW_WANT, STATUS_SHOW_GET].includes(this.status)
    },
    isWantStatus() {
      return this.status === STATUS_SHOW_WANT
    },
    isGetStatus() {
      return this.status === STATUS_SHOW_GET
    },
    iconSrc() {
      return this.isGetStatus ? require('@cdn?fb7836f7e6d8') : require('@cdn?a2cd5baaf871')
    }
  },
  methods: {
    start(showMaterialReceive, product_id) {
      this.product_id = product_id
      this.showMaterialReceive = showMaterialReceive
      if (!showMaterialReceive) {
        this.getData()
      } else {
        Promise.resolve().then(() => {
          this.$nextTick(() => {
            this.$refs.materialReceivePopupRef.open()
          })
        })
      }
    },
    async getData() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getGoodMaterialStatus({ product_id: this.product_id })
        if (errCode !== 0) {
          showToast(errMsg)
        } else {
          this.status = data
        }
      } catch (e) {
        console.log(e)
        this.status = STATUS_NO_SHOW
      }
    },
    async realClick() {
      try {
        this.loading = true
        if (this.isGetStatus) {
          this.showMaterialReceive = true
          Promise.resolve().then(() => {
            this.$nextTick(() => {
              this.$refs.materialReceivePopupRef.open()
            })
          })
          return
        }
        if (this.isWantStatus) {
          trackEvent('GoodsDetail', 'Click')
        }
        // 获取用户状态
        await this.getUserMaterialStatus()
        // 判断是否有授权抖音号
        if (this.statusCode === NO_AUTHOR) {
          const isAuthorized = await this.isAuthorized()
          if (!isAuthorized) {
            return
          }
        }
        // 进入订阅弹窗的逻辑
        await this.subscriptionDialog()
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    checkLogin() {
      if (!store?.state?.user?.token) {
        uni.navigateTo({
          url: '/pagesA/common/login/index'
        })
        return false
      }
      return true
    },
    onClick() {
      if (!this.showIcon || this.loading) {
        console.log('on clicking')
        return
      }
      if (!this.checkLogin()) {
        return
      }
      this.clickPromise = this.realClick()
    },
    async getUserMaterialStatus() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getUserMaterialStatus({ product_id: this.product_id })
        this.statusCode = errCode
        if ([NO_AUTHOR, NO_BIND_WECHAT, NO_FOLLOW_WECHAT].includes(errCode)) {
          this.isSubscribe = false
          return errCode
        } else if (errCode !== 0) {
          this.isSubscribe = false
          showToast(errMsg)
          return errCode
        } else {
          this.isSubscribe = data?.status === 1
          return errCode
        }
      } catch (e) {
        console.log(e)
        return Promise.reject(e)
      }
    },
    async isAuthorized() {
      try {
        const statusCode = await this.getUserMaterialStatus()
        if (statusCode === NO_AUTHOR) {
          const isSuccess = await this.$refs.authDouPopupRef.onOpen()
          if (isSuccess) {
            return this.isAuthorized()
          } else {
            return false
          }
        } else {
          return statusCode === 0
        }
      } catch (e) {
        console.log(e)
        return false
      }
    },
    // 唤起弹窗，判断关注公众号、订阅、取消订阅
    async subscriptionDialog() {
      // 判断用户是否订阅、取消订阅
      const confirm = await this.confirmSubscription()
      // 取消订阅的逻辑
      const shouldCancelSubscription = this.isSubscribe && confirm
      if (shouldCancelSubscription) {
        // 是否取消订阅
        const isCancelSuccess = await this.cancelSubscription()
        if (isCancelSuccess) {
          // 在取消订阅后，下一个ticket再次打开订阅弹窗 ->最新需求是结束流程
          // this.clickPromise.then(() => {
          //   this.onClick()
          // })
          return
        } else {
          return await this.subscriptionDialog()
        }
      }
      // 订阅的逻辑，判断是否有关注公众号
      const shouldSubscription = !this.isSubscribe && confirm
      if (shouldSubscription) {
        // 没有绑定微信的话，直接跳去绑定页面，后续逻辑不处理
        if (this.statusCode === NO_BIND_WECHAT) {
          const result = await uni.showModal({
            content: '你还未进行微信授权登录，请先退出登录使用微信授权登录',
            confirmColor: '#ff7752',
            confirmText: '去登录'
          })
          if (result[0]) {
            return Promise.reject(result[0])
          } else {
            console.log(result[1])
            const { confirm } = result[1]
            if (confirm) {
              exitLogin()
            }
          }
        }
        // 没有关注公众号的话跳去关注页面
        // 从关注页跳回来后重新判断状态
        else if (this.statusCode === NO_FOLLOW_WECHAT) {
          await new Promise((resolve) => {
            uni.navigateTo({
              url: `/pagesA/singleBlasting/follow-wechat`,
              success: (res) => {
                res.eventChannel.emit('promiseCb', resolve)
              }
            })
          })
          await this.getUserMaterialStatus()
          return this.subscriptionDialog()
        }
        // 有关注公众号，执行订阅逻辑
        else {
          const {
            data: { errCode, errMsg }
          } = await setMaterialSubscribe({ product_id: this.product_id, status: 2 })
          if (errCode !== 0) {
            showToast(errMsg)
          } else {
            showToast('订阅成功')
            this.getData().then()
          }
        }
      }
    },
    async confirmSubscription() {
      // const subscribed = ![NO_BIND_WECHAT, NO_FOLLOW_WECHAT].includes(this.statusCode)
      const subscribed = this.isSubscribe
      try {
        const result = await uni.showCxModal({
          title: '素材订阅',
          content:
            '平台将根据收集的用户需求，挑选出最受欢迎的商品进行素材制作，素材上线后，将会通过服务号的形式通知您进行下载领取，请先进行订阅，后续请关注服务号消息',
          confirmText: subscribed ? '已订阅' : '立即订阅',
          showCancel: !subscribed,
          cancelText: '暂不',
          confirmColor: '#FF7752'
        })
        if (result[0]) {
          return Promise.reject(result[0])
        } else {
          console.log(result[1])
          const { confirm } = result[1]
          console.log(`confirm:${confirm}`)
          return confirm
        }
      } catch (e) {
        console.log(e)
        return false
      }
    },
    async cancelSubscription() {
      try {
        const result = await uni.showModal({
          title: '是否取消订阅',
          confirmText: '确定',
          cancelText: '暂不',
          confirmColor: '#FF7752'
        })
        if (result[0]) {
          return Promise.reject(result[0])
        } else {
          console.log(result[1])
          const { confirm } = result[1]
          console.log(`confirm:${confirm}`)
          if (confirm) {
            const {
              data: { errCode, errMsg }
            } = await setMaterialSubscribe({ product_id: this.product_id, status: 1 })
            showToast(errCode !== 0 ? errMsg : '取消订阅成功')
          }
          return confirm
        }
      } catch (e) {
        console.log(e)
        return false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.material-suspension-icon-box {
  position: fixed;
  top: 50%;
  right: 20rpx;
}
</style>
