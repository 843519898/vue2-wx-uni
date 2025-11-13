<template>
  <div style="background: #f5f5f5" class="safe-area-inset-bottom">
    <masterial-info ref="masterialInfoRef" :video-info="videoInfo"></masterial-info>
    <div class="pl24 pt24 pr24">
      <masterial-lines ref="masterialLinesRef" :video-info="videoInfo" :aweme_id="aweme_id"></masterial-lines>
    </div>
    <masterial-goods
      v-if="formPage !== 'details'"
      ref="masterialGoodsRef"
      :from-page="formPage"
      :video-info="videoInfo"
    ></masterial-goods>
    <div style="height: 120rpx"></div>
    <div class="bottom-button bg-f safe-area-inset-bottom flex align-items-center justify-content-center pt24">
      <!--      <div class="br44 c333 font-weight-600 fs28 flex align-items-center justify-content-center mb24" style="width: 252rpx;height: 82rpx;border: 2rpx solid #999999;" @click="onCopy">一键复制</div>-->
      <div
        class="font-weight-600 cff5628 fs28 br50 flex align-items-center justify-content-center ml30 mb24"
        style="width: 300rpx; height: 82rpx; border: 2rpx solid #ff5628"
        @click="onClickCollect"
      >
        {{ can_fav ? '收藏' : '已收藏' }}
      </div>
    </div>
  </div>
</template>

<script>
import MasterialInfo from './components/masterial-info'
import MasterialLines from './components/masterial-lines'
import MasterialGoods from './components/masterial-goods'
import { addVideoFav, deleteVideoFav, getVideoDetail } from '../../services/module/video'
import { copyToClipboard } from '@/utils/tools'

export default {
  name: 'Detail',
  components: { MasterialGoods, MasterialLines, MasterialInfo },
  data() {
    return {
      aweme_id: '',
      videoInfo: {},
      can_fav: true,
      formPage: ''
    }
  },
  onLoad(option) {
    this.aweme_id = option?.aweme_id
    this.formPage = option.form || ''
    this.getVideoInfo()
  },
  onShow() {
    this.$nextTick(() => {
      this.$refs.masterialInfoRef.checkWatermark({ aweme_id: this.videoInfo.aweme_id })
      this.$refs.masterialInfoRef.getWord({ aweme_id: this.videoInfo.aweme_id })
      let pages = getCurrentPages() // 获取页面栈
      let prePage = pages[pages.length - 1] //上一页面
      if (prePage?.data?.backSuccessInfo) {
        this.getVideoInfo()
        prePage.data.backSuccessInfo = false
      }
    })
  },
  methods: {
    async getVideoInfo() {
      try {
        const {
          data: { data, errMsg, errCode }
        } = await getVideoDetail({
          aweme_id: this.aweme_id
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg
          })
          return
        }
        this.videoInfo = data
        this.can_fav = data.can_fav
      } catch (e) {
        console.log(e)
      }
    },
    async onClickCollect() {
      if (!this.can_fav) {
        try {
          const {
            data: { data, errCode, errMsg }
          } = await deleteVideoFav({
            aweme_id: this.aweme_id
          })
          if (errCode === 0) {
            uni.showToast({
              title: '取消收藏成功',
              icon: 'none'
            })
            this.can_fav = true
          }
        } catch (e) {
          console.log(e)
        } finally {
          this.collectPopup = false
        }
      } else {
        try {
          const {
            data: { data, errMsg, errCode }
          } = await addVideoFav({
            aweme_id: this.aweme_id,
            product_id: '',
            product_title: '',
            aweme_title: this.videoInfo.aweme_title,
            author_id: this.videoInfo.author_id
          })
          if (errCode !== 0) {
            uni.showToast({
              title: errMsg,
              icon: 'none'
            })
            return
          }
          uni.showToast({
            title: '收藏成功，前往【我的-我的收藏】查看',
            icon: 'none'
          })
          this.can_fav = false
        } catch (e) {
          console.log(e)
        }
      }
    },
    onCopy() {
      const str = `【标题】：${this.videoInfo.aweme_title}
  【音乐】：${this.videoInfo.music_title}
  【台词】：${this.$refs?.masterialInfoRef?.dataWord}
  【热词】：${this.videoInfo.hot_words_info.join('')}
  【商品】：${this.$refs.masterialGoodsRef?.goodsList[0].title}
      ${this.$refs.masterialGoodsRef?.goodsList[0].detail_url}
  `
      let arr = ''
      const list = this.$refs.masterialGoodsRef?.goodsSimpleList
      list.forEach((i, index) => {
        arr += `【相似商品】${index + 1}：${i.title}
  `
      })
      copyToClipboard(str + arr, '复制成功，去创作吧')
    }
  }
}
</script>

<style lang="scss" scoped>
.bottom-button {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 100;
}
</style>
