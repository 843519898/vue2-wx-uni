<template>
  <div>
    <channel-video class="video-page" :feed-id="feedId" :finder-user-name="finderUserName" autoplay />
    <task-finish-popup ref="taskFinishPopup" />
  </div>
</template>

<script>
import lottery from '@/mixins/lottery'
import { videoConfig } from '@/services/module/activity'
import { showToast } from '@/utils/tools'
import TaskFinishPopup from '@/components/lottery/task-finish-popup.vue'

export default {
  name: 'Video',
  components: { TaskFinishPopup },
  onLoad(option) {
    if (option.feedId) {
      this.feedId = option.feedId
    }
    if (option.finderUserName) {
      this.finderUserName = option.finderUserName
    }
    if (option.time) {
      this.TIME = option.time
    }
  },
  mixins: [lottery],
  data() {
    return {
      feedId:
        'export/UzFfAgtgekIEAQAAAAAA4_kx50IWkAAAAAstQy6ubaLX4KHWvLEZgBPE1oNoLBI_G9eAzNPgMJp_ZLEvm1U0IHbBlhDcNzfS',
      finderUserName: 'spht3psgcwzjqKG',
      TIME: 1000 * 30,
      timer: null
    }
  },
  beforeDestroy() {
    console.log('beforeDestroy')
    clearTimeout(this.timer)
    this.timer = null
  },
  mounted() {
    this.getVideoConfig()
    this.judgeShowVideo()
  },
  methods: {
    judgeShowVideo() {
      const canUseVideo = wx.canIUse('channel-video')
      console.log('canUseVideo', canUseVideo)
      if (!canUseVideo) {
        showToast('需要更新微信版本')
      }
    },
    async getVideoConfig() {
      try {
        const {
          data: { data, errMsg, errCode }
        } = await videoConfig()
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        console.log('data', data)
        this.feedId = data?.feed_id ?? '1111'
        this.finderUserName = data?.finder_user_name ?? 'spht3psgcwzjqKG'
      } catch (e) {
        console.log('e', e)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.video-page {
  width: 100vw;
  height: 100vh;
}
</style>
