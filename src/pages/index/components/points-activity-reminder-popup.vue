<template>
  <div class="points-activity-reminder-popup-container">
    <u-popup
      :show="show"
      mode="center"
      :round="16"
      :width="477"
      :safe-area-inset-bottom="false"
      bg-color="transparent"
      @close="onClose"
    >
      <div class="lottery-popup">
        <img src="@cdn?74992c6cb410" class="w-630 h-790" @click.stop="onClick" />
      </div>
      <div class="flex justify-center pt-60">
        <img src="@cdn?89f0b63fee77" class="w-96 h-96" @click.stop="onClose" />
      </div>
    </u-popup>
  </div>
</template>

<script lang="ts">
import { queueManagement } from '@/utils/queue-management'
import { mapGetters } from 'vuex'
import { trackEvent } from '@/common/event'
import { gls, sls } from '@/utils/storage'

export default {
  data() {
    return {
      show: false
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    searchId() {
      return `pointsActivity${(this.info && this.info.activity_score_status) || 0}`
    }
  },
  watch: {
    info: {
      deep: true,
      immediate: true,
      handler(val) {
        if (val && val.activity_score_status > 0) {
          // 延迟检查，确保认证弹窗优先显示
          this.$nextTick(() => {
            setTimeout(() => {
              this.isNeedSHowDialog()
            }, 2000) // 延迟2秒，确保认证弹窗先处理
          })
        }
      }
    }
  },
  mounted() {
    // 监听认证弹窗关闭事件，确保认证弹窗关闭后再显示积分弹窗
    uni.$on('authPopupClosed', this.onAuthPopupClosed)
  },
  beforeDestroy() {
    uni.$off('authPopupClosed', this.onAuthPopupClosed)
  },
  methods: {
    onClick() {
      uni.navigateTo({
        url: `/pagesC/selectGoods/index`
      })
      this.onClose()
    },
    onClose() {
      this.show = false
      queueManagement.shiftQueue('pointsActivity')
    },
    isNeedSHowDialog() {
      // 这边做的本地存储判断是否已经显示过第一次，通过用户id判断
      let isInStorage = gls(this.searchId) == '1'
      // 如果已经显示过了，不弹窗
      if (isInStorage) return false

      // 使用固定的队列ID，但保持动态的存储key
      // 队列管理会自动处理优先级，确保认证弹窗先显示
      queueManagement.pushQueue(['pointsActivity', this.realOpen, true])
    },
    realOpen() {
      this.show = true
      sls(this.searchId, '1')
      trackEvent(
        'Pop-upWindow',
        'View',
        '',
        JSON.stringify({ ResourceId: '1093', refer_url: '', TextName: '积分激励活动' })
      )
    },
    // 认证弹窗关闭后的处理
    onAuthPopupClosed() {
      // 如果用户信息满足条件且还没有显示过积分弹窗，则显示
      if (this.info && this.info.activity_score_status > 0) {
        const isInStorage = gls(this.searchId) == '1'
        if (!isInStorage) {
          this.isNeedSHowDialog()
        }
      }
    }
  }
}
</script>
