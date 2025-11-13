<template>
  <div v-if="isRelease" class="flex-center flex-direction-column pt-148">
    <img src="@cdn?398f19effd8c" class="w-200 h-200" />
    <template v-if="currentDouInfo.info.nickname === '未授权抖音号'">
      <div class="c666 fs-24 mt-28">暂无商品</div>
      <div class="mt-10 fs24 c999 mb-20">授权抖音号，橱窗商品一键换高佣！</div>
      <u-button
        type="primary"
        shape="circle"
        color="#FF5628"
        :custom-style="{
          width: '280rpx',
          height: '80rpx',
          fontWeight: 500
        }"
        @click="onAddDou"
        >授权Dou音号
      </u-button>
    </template>
    <template v-else>
      <div v-if="isRelease" class="c666 fs-24 mt-28">
        {{ current === 0 ? '暂无数据' : '恭喜您！橱窗商品均为最高佣～' }}
      </div>
      <div v-if="current !== 0" class="flex-center mt-64">
        <div>
          <u-button
            type="primary"
            shape="circle"
            color="#FFFFFF"
            :disabled="false"
            :custom-style="{
              width: '280rpx',
              height: '80rpx',
              fontWeight: 500,
              color: '#FF5628',
              border: '2rpx solid #FF5628'
            }"
            @click="onFuncAll()"
            >查看全部商品
          </u-button>
        </div>
        <div class="ml-18">
          <u-button
            type="primary"
            shape="circle"
            color="#FF5628"
            :custom-style="{
              width: '280rpx',
              height: '80rpx',
              fontWeight: 500
            }"
            @click="onFuncButton()"
            >更多高佣商品
          </u-button>
        </div>
      </div>
    </template>
    <auth-dou-popup ref="authDouPopup" @success="onSuccess"></auth-dou-popup>
  </div>
</template>
<script>
import { reportWxEvent, trackEvent } from '@/common/event'
import AuthDouPopup from '../../../components/common/auth-dou-popup.vue'
import { isRelease } from '@/utils/env'

export default {
  name: 'NoDataCard',
  components: { AuthDouPopup },
  props: {
    current: {
      type: Number,
      default: () => 0
    },
    currentDouInfo: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      isRelease
    }
  },
  methods: {
    onFuncAll() {
      this.$emit('onFuncAll')
    },
    onFuncButton() {
      // reportWxEvent('notificationdetails_click_findmorehighservants')
      // trackEvent('Notificationdetails', 'Click', 'Findmorehighservants')
      uni.navigateTo({
        url: `/pagesC/selectGoods/index`
      })
    },
    onSuccess() {
      this.$emit('onSuccess')
    },
    onAddDou() {
      this.$refs.authDouPopup.onOpen()
    }
  }
}
</script>

<style scoped lang="scss"></style>
