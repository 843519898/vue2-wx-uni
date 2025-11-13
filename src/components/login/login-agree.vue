<template>
  <div class="flex justify-content-center" @click="onClickCheckBox">
    <cx-checkbox :list="value" check-id="all" :width="28" :height="28" class="relative top-[5rpx]"></cx-checkbox>
    <div class="fs24 c666 ml8">
      我已阅读并同意<span class="cff5628" @click.stop="onClickH5(1)">《用户协议》</span>、<span
        class="cff5628"
        @click.stop="onClickH5(2)"
        >《隐私政策》</span
      >
      <!-- #ifndef H5 -->
      和<br /><span class="cff5628" @click.stop="onClickPolicy">《用户隐私保护指引》</span>
      <!-- #endif -->
    </div>
  </div>
</template>

<script>
import { getBaseJxUrl } from '@/utils/tools'
import CxCheckbox from '@/components/common/cx-checkbox.vue'

export default {
  name: 'AgreeLogin',
  components: {
    CxCheckbox
  },
  model: {
    prop: 'value',
    event: 'input'
  },
  props: {
    value: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    onClickCheckBox() {
      if (this.value.length > 0) {
        this.$emit('input', [])
        return
      }
      this.$emit('input', [
        {
          id: 'all'
        }
      ])
    },
    onClickH5(number) {
      uni.navigateTo({
        url: '/pages/goods/commont-more',
        success: (msg) => {
          // 通过eventChannel向被打开页面传送数据
          msg.eventChannel.emit('acceptDataFromOpenerPage', {
            url: `${getBaseJxUrl()}/h5/privacy-word/${number === 1 ? 'service' : 'policy'}`
          })
        }
      })
    },
    onClickPolicy() {
      try {
        uni.openPrivacyContract({
          success: () => {}, // 打开成功
          fail: () => {}, // 打开失败
          complete: () => {}
        })
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style scoped></style>
