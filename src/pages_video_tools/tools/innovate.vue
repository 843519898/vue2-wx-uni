<template>
  <div :class="{ 'bg-f5': current === 0 }">
    <div class="top-tab">
      <div v-if="platform !== 'windows'">
        <u-navbar
          title="创作工具"
          placeholder
          z-index="9999"
          bg-color="rgba(0, 0, 0, 0)"
          :title-style="{ fontSize: '34rpx', color: '#333333', fontWeight: '500' }"
          @leftClick="onLeftClick"
        >
        </u-navbar>
      </div>
      <div v-else :style="{ height: statusBar + 44 + 'px' }"></div>
      <div class="flex pt18">
        <div
          v-for="(item, index) in tab"
          :key="index"
          class="flex-1 flex flex-direction-column align-items-center"
          @click="onClickItem(index)"
        >
          <img :src="current === index ? item.selectImg : item.img" style="width: 64rpx; height: 64rpx" />
          <span :class="['fs24 c333 mt12', current === index ? 'font-weight-600' : 'font-weight-400']">{{
            item.title
          }}</span>
        </div>
      </div>
      <div
        class="flex absolute bg-f"
        style="right: 0; bottom: -0rpx; left: 0; height: 20rpx; border-radius: 24rpx 24rpx 0 0"
      >
        <div
          v-for="(item, index) in 3"
          :key="index"
          class="flex-1 flex-center"
          style="transform: translateY(-16rpx)"
        >
          <img v-if="current === index" src="@cdn?12e193daadeb" style="width: 52rpx; height: 16rpx" />
        </div>
      </div>
    </div>
    <div style="height: 360rpx"></div>
    <div class="bg-f relative">
      <copy-extraction
        v-show="current === 0"
        ref="copyExtractionRef"
        @onOpenResidue="onOpenResidue"
        @onJumpExamine="onJumpExamine"
        @openDelModal="delPopup = true"
        @closeDelModal="delPopup = false"
      ></copy-extraction>
      <examine-word v-show="current === 1" ref="examineWordRef"></examine-word>
      <video-watermark v-if="current === 2"></video-watermark>
    </div>
    <residue-popup ref="residucePopupRef"></residue-popup>
    <u-modal
      :show="delPopup"
      :async-close="true"
      :show-cancel-button="true"
      confirm-color="#FF7752"
      @confirm="delWriting"
      @cancel="delPopup = false"
    >
      <div slot="default" class="text-align-center fs30 c666">是否删除该文案?</div>
    </u-modal>
  </div>
</template>

<script>
import CopyExtraction from './components/copy-extraction'
import ExamineWord from './components/examine-word'
import VideoWatermark from './components/video-watermark'
import ResiduePopup from '@/pages_video_tools/tools/components/residue-popup'
import { reportWxEvent, trackEvent } from '../../common/event'
import { mapGetters } from 'vuex'
import { myCache } from '@/utils/storage'
import Vue from 'vue'
import { gls } from '@/utils/storage'

export default {
  name: 'Innovate',
  components: { VideoWatermark, ExamineWord, CopyExtraction, ResiduePopup },
  data() {
    return {
      statusBar: Vue.prototype.statusBar,
      platform: Vue.prototype.platform,
      tab: [
        {
          title: '文案提取',
          img: require('@cdn?fb4099dda859'),
          selectImg: require('@cdn?af4bcd24ce39')
        },
        {
          title: '审词大师',
          img: require('@cdn?db22615ebb76'),
          selectImg: require('@cdn?0b3c5184fa37')
        },
        {
          title: '视频去水印',
          img: require('@cdn?39b27d400501'),
          selectImg: require('@cdn?39b27d400501')
        }
      ],
      current: 0,
      delPopup: false
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  onShareAppMessage(res) {
    return {
      title: this.current === 0 ? '文案创作没思路？一键提取爆款文案' : '为啥作品被限流？原来如此~',
      imageUrl: this.current === 0 ? require('@cdn?76686dfd2e2a') : require('@cdn?1c1d1794fb0f'),
      path: `pages_video_tools/tools/innovate?tab=${this.current}&user_id=${gls('info')?.id ?? ''}&isFlag=${
        gls('isFlag') ? 1 : 0
      }`
    }
  },
  onLoad(options) {
    // 此页面已迁移至蝉选带货文案（页面将重定向至工具箱首页）
    uni.redirectTo({
      url: 'pages_video_tools/tools/index'
    })
    // trackEvent('AuthoringTool', 'View')
    // this.$nextTick(() => {
    //   this.$refs.copyExtractionRef?.setWord(decodeURIComponent(options?.word ?? '') ?? '')
    // })
    // this.current = options?.tab - 0 ?? 0
    // const eventChannel = this.getOpenerEventChannel()
    // eventChannel.on('toolsInnovatePage', (data) => {
    //   setTimeout(() => {
    //     data.p(1234)
    //   }, 2000)
    // })
  },
  onShow() {
    // let pages = getCurrentPages() // 获取页面栈
    // let prePage = pages[pages.length - 1] //上一页面
    // if (prePage?.data?.backSuccessInfo) {
    //   this.$refs?.copyExtractionRef?.getData()
    //   prePage.data.backSuccessInfo = false
    // }
  },
  onReachBottom() {
    this.$refs.copyExtractionRef.loadNextPage()
  },
  onPageScroll(res) {
    uni.$emit('onPageScroll', res.scrollTop)
  },
  methods: {
    onClickItem(index) {
      if (index === 2) {
        trackEvent('AuthoringTool', 'Click', 'VideoWatermarking')
        reportWxEvent('authoringtool_click_videowatermarking')
        uni.navigateToMiniProgram({
          appId: 'wx356ebceeaabf57ec',
          path: `package-tools/watermark/index`,
          envVersion: require('@/../get-version-env')(),
          extraData: {
            formCxWxapp: {
              cx_token: this.token ?? '',
              user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
            }
          }
        })
      } else {
        this.current = index
      }
    },
    onJumpExamine(content = '') {
      this.current = 1
      this.$nextTick(() => {
        this.$refs.examineWordRef.onSetContent(content)
      })
    },
    onOpenResidue(len) {
      this.$refs.residucePopupRef.onOpen(len)
    },
    delWriting() {
      this.$refs.copyExtractionRef.delWriting()
    },
    onPageScroll(top) {
      // console.log(top.scrollTop)
      // const opacity = top.scrollTop / 70
      // this.navBg = `rgba(255, 255, 255, ${opacity})`
    },
    onLeftClick() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.reLaunch({
          url: '/pages/index/index'
        })
      } else {
        uni.navigateBack({
          delta: 1
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.top-tab {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 9999;
  height: 360rpx;
  background: url('~@cdn?691dd6eb2084') no-repeat;
  background-size: 100% auto;
}

.bg-f5 {
  min-height: calc(100vh);
  background: linear-gradient(to bottom, #fff, #f5f5f5);
}
</style>
