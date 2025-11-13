<template>
  <u-popup :show="show" mode="bottom" round="24rpx" @close="onClose">
    <div class="flex-center fs32 fs24 c999 pl20 pr20" style="height: 80rpx">
      您正在对【<span class="ellipsis-1" style="max-width: 200rpx">{{ author_name }}</span
      >】操作以下设置
    </div>
    <div class="flex-center flex-direction-column" style="height: 100rpx" @click="boomGoodsSetting">
      <div class="c333 fs32">调整爆品阈值</div>
      <div class="c999 fs22">调整TA的销量阈值，可增加/减少TA的爆品推送</div>
    </div>
    <div class="flex-center flex-direction-column" style="height: 100rpx" @click="onClickBoom">
      <div class="c333 fs32">爆品通知设置</div>
      <div class="c999 fs22">不想错过爆品，开启后及时收到爆品消息</div>
    </div>
    <div class="flex-center flex-direction-column" style="height: 100rpx" @click="onCancelFollow">
      <div class="c333 fs32 cff5628">不再关注TA</div>
      <div class="c999 fs22">取消关注后不再推送TA的爆品动态/简报</div>
    </div>
    <div style="height: 16rpx; background: #f5f5f5"></div>
    <div class="flex-center flex-direction-column" style="height: 100rpx" @click="onClose">
      <div class="c999 fs32">取消</div>
    </div>
    <BoomSettingPopup ref="BoomSettingPopup" @ok="ok" />
  </u-popup>
</template>

<script>
import { deleteAuthor } from '@/services/module/see-hot-goods'
import { trackEvent } from '@/common/event'
import BoomSettingPopup from '@/pagesB/components/home/boom-setting-popup'

export default {
  name: 'BoomActionPopup',
  components: { BoomSettingPopup },
  data() {
    return {
      show: false,
      author_id: '',
      author_name: '',
      sales_num: ''
    }
  },
  methods: {
    onOpen(author_id = '', author_name = '', sales_num = 100) {
      uni.hideTabBar()
      this.author_id = author_id
      this.author_name = author_name
      this.sales_num = sales_num
      this.show = true
    },
    boomGoodsSetting() {
      trackEvent('FocusExplosiveProductsTalents', 'Click', 'ExplosiveSet')
      this.$refs.BoomSettingPopup.open({
        author_id: this.author_id,
        sales_num: this.sales_num,
        author_name: this.author_name
      })
    },
    ok() {
      this.$emit('onResetPage')
      this.show = false
    },
    onClose() {
      uni.showTabBar()
      this.show = false
    },
    onClickBoom() {
      this.onClose()
      uni.navigateTo({
        url: '/pagesA/singleBlasting/index'
      })
    },
    onCancelFollow() {
      wx.showModal({
        content: '确认不再关注TA?',
        confirmColor: '#ff7752',
        success: (res) => {
          if (res.confirm) {
            this.onClickSet()
          }
        }
      })
    },
    async onClickSet() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await deleteAuthor({
          author_id: this.author_id
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '取消关注成功',
          icon: 'none'
        })
        this.onClose()
        this.$emit('onResetPage')
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style scoped></style>
