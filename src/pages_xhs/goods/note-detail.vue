<template>
  <div class="min-h-screen bg-#F7F8FA pb-24">
    <u-navbar :auto-back="true" placeholder fixed>
      <template #left>
        <img src="@cdn?09c9ddd01821" class="w-48 h-48" />
      </template>
      <template #center>
        <div class="text-#1D2129 text-36 font-500">笔记详情</div>
      </template>
    </u-navbar>
    <div class="p-24 bg-white rounded-b-24">
      <div class="rounded-16 overflow-hidden flex">
        <div class="relative w-224 h-300">
          <img :src="noteDetail.cover_images" class="w-224 h-300 rounded-16" />
          <img
            v-if="noteDetail.note_type === 'video'"
            src="@cdn?fe05feccfac3"
            class="w-40 h-40 absolute opacity-90 bottom-14 left-14"
          />
          <img v-else src="@cdn?bc9e985bca7c" class="w-40 h-40 absolute opacity-90 bottom-14 left-14" />
        </div>
        <div class="flex-1 ml-12 flex flex-col justify-between">
          <div>
            <div class="text-28 text-#1D2129 leading-36 line-clamp-2 font-500 ellipsis-2">
              {{ noteDetail.title }}
            </div>
            <div class="flex items-center justify-between mt-24">
              <div v-if="noteDetail.author" class="flex items-center">
                <img :src="noteDetail.author.avatar" class="w-40 h-40 rounded-full mr-8" />
                <div class="text-24 text-#1D2129 font-500">{{ noteDetail.author.nickname }}</div>
              </div>
              <div class="text-24 text-#86909C">{{ noteDetail.publish_time }}</div>
            </div>
          </div>

          <div class="flex gap-16 justify-end mt-24">
            <div
              class="px-24 py-12 bg-#F2F3F5 rounded-96 text-24 text-#4E5969 font-500"
              @click="onCopy(noteDetail.note_url)"
            >
              复制笔记链接
            </div>
            <!-- #ifdef H5 -->
            <!-- <div class="px-24 py-12 bg-#FF5628 rounded-96 text-24 text-white font-500" @click="openOriginalNote">
              查看笔记
            </div> -->
            <!-- #endif -->
          </div>
        </div>
      </div>
    </div>
    <div v-if="relatedProducts.length > 0" class="m-24 bg-white rounded-16">
      <div class="text-32 text-#1D2129 font-500 p-24">商品信息</div>
      <goods-item v-for="(item, index) in relatedProducts" :key="index" :item="item" item-text="7日销量" />
    </div>
    <!-- <div v-if="noteDetail.note_image && noteDetail.note_image.image_url" class="m-24 bg-white rounded-16 pb-12">
      <div class="flex justify-between items-center p-24">
        <div class="text-32 text-#1D2129 font-500">图片({{ noteDetail.note_image.image_url.length }}张)</div>
      </div>
      <div class="relative px-24">
        <img
          src="https://cdn-images.chanmama.com/douyin/xiaohongshu/product/258c9d93037957684bd72a26e28b4f0d.jpeg?source=https%3A%2F%2Fqimg.xiaohongshu.com%2Farkgoods%2F1040g0o0319qslq8smm005pj4504gu8eia68e2u8%3FitemId%3D670719662c57110001f7fb81%26imageView2%2F1%2Fw%2F800%2Fh%2F800%2Fq%2F90.jpeg&x-oss-process=image/resize,w_800"
          class="w-full h-392 rounded-16 object-cover"
        />
        <div class="flex flex-col items-center justify-center mask-content">
          <div class="text-28 text-#FFF text-center font-500">
            限时<span class="text-28 text-#FF5628">免费去水印</span> 蝉选用户专享
          </div>
          <div
            class="mt-24 border-1 border-solid border-#FF5628 flex items-center justify-center text-28 text-#FF5628 bg-transparent rounded-96 px-24 py-12 font-500"
            @click="goToWatermark"
          >
            图片去水印
          </div>
        </div>
      </div>
    </div> -->
    <!-- #ifdef MP-WEIXIN -->
    <div v-if="noteDetail.note_video && noteDetail.note_video.video_url" class="m-24 bg-white rounded-16">
      <div class="flex justify-between items-center p-24">
        <div class="text-32 text-#1D2129 font-500">视频({{ noteDetail.note_video.video_duration }}s)</div>
        <div
          class="flex items-center justify-center bg-#FFF6F0 border-1 border-solid border-#FFA07A rounded-96 px-16 py-10"
          @click="saveVideo"
        >
          <img src="@cdn?970904f783a4" class="w-28 h-28 mr-8" />
          <span class="text-#FF5628 text-24 font-500">保存至本地</span>
        </div>
      </div>

      <div class="px-24 box-border">
        <cx-video :src="processedVideoUrl" class="rounded-16 w-full h-392" video-class="w-full h-392" />
      </div>
    </div>
    <!-- #endif -->
    <div class="m-24 bg-white rounded-16 pb-24">
      <div class="flex justify-between items-center p-24">
        <div v-if="noteDetail.content" class="text-32 text-#1D2129 font-500">
          文案提取({{ noteDetail.content.length }}字)
        </div>
        <div v-else class="text-32 text-#1D2129 font-500">文案提取</div>
        <div
          v-if="noteDetail.content"
          class="flex items-center justify-center bg-#FFF6F0 border-1 border-solid border-#FFA07A rounded-96 px-20 py-10"
          @click="onCopy(noteDetail.content)"
        >
          <img src="@cdn?39f7e55474a3" class="w-28 h-28 mr-8" />
          <span class="text-#FF5628 text-24 font-500">复制</span>
        </div>
      </div>
      <scroll-view
        v-if="noteDetail.content"
        class="bg-#F7F8FA rounded-16 p-24 w-full box-border mx-auto"
        scroll-y
        style="width: calc(100% - 48rpx); height: 228rpx"
      >
        <div class="text-24 text-#1D2129 line-height-40">{{ noteDetail.content }}</div>
      </scroll-view>
      <div v-else class="flex flex-col items-center justify-center">
        <img src="@cdn?b1f000e153c9" class="w-160 h-160 mb-16" />
        <div class="text-24 text-#86909C">暂无数据</div>
      </div>
    </div>
    <div class="m-24 bg-white rounded-16 pb-24">
      <div class="flex justify-between items-center p-24">
        <div class="text-32 text-#1D2129 font-500">笔记热词</div>
      </div>
      <div v-if="hotTags.length > 0" class="flex flex-wrap px-24">
        <div
          v-for="(tag, index) in hotTags"
          :key="index"
          class="flex items-center rounded-8 px-16 h-56 mb-8 mr-8 bg-#FFF0F4"
          :style="{ 'max-width': '100%' }"
        >
          <span class="text-24 truncate text-#52052F">{{ tag.name }}</span>
          <div class="h-48 w-1 mx-16 bg-#FFDBE5"></div>
          <img src="@cdn?b5120fd97fdd" class="w-24 h-24 mr-4" />
          <span class="text-24 font-500 whitespace-nowrap text-#F53D6B">{{ tag.count }}</span>
        </div>
      </div>
      <div v-else class="flex flex-col items-center justify-center">
        <img src="@cdn?b1f000e153c9" class="w-160 h-160 mb-16" />
        <div class="text-24 text-#86909C">暂无数据</div>
      </div>
    </div>
    <div class="m-24 bg-white rounded-16 pb-24">
      <div class="flex justify-between items-center p-24">
        <div class="text-32 text-#1D2129 font-500">笔记话题</div>
      </div>
      <div v-if="noteTopics.length > 0" class="px-24">
        <!-- 表头 -->
        <div class="flex bg-#F2F3F5 py-16 px-32 rounded-t-12">
          <div class="text-24 text-#4E5969 w-280 text-left">话题名称</div>
          <div class="text-24 text-#4E5969 w-140 text-center">浏览量</div>
          <div class="text-24 text-#4E5969 flex-1 text-right">关联笔记</div>
        </div>
        <!-- 内容区域 -->
        <div scroll-y class="px-32 box-border">
          <div v-for="(topic, index) in noteTopics" :key="index">
            <div class="flex items-center py-24" style="border-bottom: 1rpx solid #e8e8e8">
              <div class="text-24 text-#1D2129 w-280 text-left truncate">{{ topic.topic_name }}</div>
              <div class="text-24 text-#1D2129 w-140 text-center">{{ formatNumber(topic.view_count) }}</div>
              <div class="text-24 text-#1D2129 flex-1 text-right">{{ formatNumber(topic.note_count) }}</div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="flex flex-col items-center justify-center">
        <img src="@cdn?b1f000e153c9" class="w-160 h-160 mb-16" />
        <div class="text-24 text-#86909C">暂无数据</div>
      </div>
    </div>
    <div class="m-24 bg-white rounded-16 pb-24">
      <div class="flex justify-between items-center pt-24 px-24">
        <div class="text-32 text-#1D2129 font-500">评论热词</div>
      </div>
      <div class="px-24">
        <!-- 词云内容 -->
        <word-cloud v-if="commentWordCloudData.length > 0" :words="commentWordCloudData" :height="300" />
        <!-- 表头 -->
        <div v-if="commentHotWords.length > 0" class="flex bg-#F2F3F5 py-16 px-32 rounded-t-12">
          <div class="text-24 text-#4E5969 w-80 text-left">排名</div>
          <div class="text-24 text-#4E5969 w-320 text-center">高频词</div>
          <div class="text-24 text-#4E5969 flex-1 text-right">出现次数</div>
        </div>
        <!-- 内容区域 -->
        <div v-if="commentHotWords.length > 0" class="px-32 box-border">
          <div v-for="(word, index) in commentHotWords" :key="index">
            <div class="flex items-center py-24" style="border-bottom: 1rpx solid #e8e8e8">
              <div class="text-24 text-#1D2129 w-80 flex items-center">
                <img v-if="index === 0" src="@cdn?70394bf2a89c" class="w-40 h-40" />
                <img v-else-if="index === 1" src="@cdn?48c42dd207fb" class="w-40 h-40" />
                <img v-else-if="index === 2" src="@cdn?94f611c51d35" class="w-40 h-40" />
                <span v-else class="ml-10 text-24 text-#111">{{ word.rank }}</span>
              </div>
              <div class="text-24 text-#1D2129 w-320 text-center truncate">{{ word.word }}</div>
              <div class="text-24 text-#1D2129 flex-1 text-right">
                <div class="inline-block">{{ word.count }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        v-if="commentHotWords.length === 0 && commentWordCloudData.length === 0"
        class="flex flex-col items-center justify-center"
      >
        <img src="@cdn?b1f000e153c9" class="w-160 h-160 mb-16" />
        <div class="text-24 text-#86909C">暂无数据</div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import { mapGetters } from 'vuex'
import { throttle } from '@/utils/tools'
import GoodsItem from './components/goods-item.vue'
import WordCloud from '../components/word-cloud.vue'
import { copy2Clipboard, openRouteLink } from '@/utils/js-bridge'
import { trackEvent, reportWxEvent } from '@/common/event'
import { myCache } from '@/utils/storage'
import {
  getNoteDetail,
  getNoteComments,
  getNoteHotWords,
  getNoteConcatProducts,
  getNoteTopics
} from '@/services/module/xhs'

export default {
  name: 'NoteDetail',
  components: {
    GoodsItem,
    WordCloud
  },
  data() {
    return {
      isInApp: Vue.prototype.isInApp,
      note_id: '',
      hotTags: [],
      noteTopics: [],
      commentWordCloudData: [],
      commentHotWords: [],
      relatedProducts: [],
      noteDetail: {},
      videoError: false,
      processedVideoUrl: ''
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  onLoad(options) {
    this.note_id = options.note_id
    this.initData()
  },
  methods: {
    initData() {
      this.getNoteDetail()
      this.getNoteComments()
      this.getNoteHotWords()
      this.getNoteConcatProducts()
      this.getNoteTopics()
    },
    async getNoteDetail() {
      const {
        data: { data, code, errMsg }
      } = await getNoteDetail({ note_id: this.note_id })
      if (code !== 0) {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
        return
      }
      data.publish_time = data.publish_time.split(' ')[0]
      this.noteDetail = data

      // 处理视频URL
      if (this.noteDetail.note_video && this.noteDetail.note_video.video_url) {
        this.processVideoUrl()
      }
    },
    // 处理视频URL，确保能够正常播放
    processVideoUrl() {
      let videoUrl = this.noteDetail.note_video.video_url

      // 确保使用HTTPS协议
      if (videoUrl.startsWith('http:')) {
        videoUrl = videoUrl.replace('http:', 'https:')
      }
      this.processedVideoUrl = videoUrl
    },
    // 打开原始笔记
    openOriginalNote() {
      if (this.noteDetail.note_url) {
        // #ifdef H5
        openRouteLink(this.noteDetail.note_url)
        // #endif
      }
    },
    // 保存视频到本地
    saveVideo() {
      reportWxEvent('notedetail_click_savelocally')
      trackEvent('NoteDetail', 'Click', 'SaveLocally')
      if (!this.processedVideoUrl) {
        uni.showToast({
          title: '视频链接无效',
          icon: 'none'
        })
        return
      }

      // #ifdef MP-WEIXIN
      uni.showLoading({
        title: '正在保存...'
      })

      // 小程序环境下，先下载视频到临时路径，再保存到相册
      uni.downloadFile({
        url: this.processedVideoUrl,
        success: (res) => {
          if (res.statusCode === 200) {
            uni.saveVideoToPhotosAlbum({
              filePath: res.tempFilePath,
              success: () => {
                uni.hideLoading()
                uni.showToast({
                  title: '视频已保存到相册',
                  icon: 'success'
                })
              },
              fail: (err) => {
                uni.hideLoading()
                console.error('保存视频失败:', err)

                // 如果是因为用户拒绝授权导致的失败
                if (err.errMsg.includes('auth deny')) {
                  uni.showModal({
                    title: '提示',
                    content: '保存视频需要授权访问相册权限',
                    confirmText: '去授权',
                    success: (res) => {
                      if (res.confirm) {
                        uni.openSetting()
                      }
                    }
                  })
                } else {
                  uni.showToast({
                    title: '保存视频失败',
                    icon: 'none'
                  })
                }
              }
            })
          } else {
            uni.hideLoading()
            uni.showToast({
              title: '下载视频失败',
              icon: 'none'
            })
          }
        },
        fail: (err) => {
          uni.hideLoading()
          console.error('下载视频失败:', err)
          uni.showToast({
            title: '下载视频失败',
            icon: 'none'
          })
        }
      })
      // #endif
    },
    // 以下方法保持不变
    async getNoteComments() {
      const {
        data: { data, code, errMsg }
      } = await getNoteComments({ note_id: this.note_id })
      if (code !== 0) {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
        return
      }
      // 设置评论热词数据 - 云图数据
      this.commentWordCloudData = data.hot_words_cloud.slice(0, 30) || []
      // 设置评论热词列表数据
      this.commentHotWords = data.hot_words_list || []
      this.noteComments = data
    },
    async getNoteHotWords() {
      const {
        data: { data, code, errMsg }
      } = await getNoteHotWords({ note_id: this.note_id })
      if (code !== 0) {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
        return
      }
      // 将API返回的热词数据映射到hotTags格式
      this.hotTags = (data.list || []).map((item) => ({
        name: item.word,
        count: this.formatHeatNumber(item.degree_of_heat)
      }))
      this.noteHotWords = data
    },
    formatHeatNumber(num) {
      if (num >= 10000) {
        return (num / 10000).toFixed(1) + 'w'
      } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k'
      }
      return num.toString()
    },
    async getNoteConcatProducts() {
      const {
        data: { data, code, errMsg }
      } = await getNoteConcatProducts({ note_id: this.note_id })
      if (code !== 0) {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
        return
      }
      this.relatedProducts = data.list.map((item) => ({
        ...item,
        volume: item.day7_volume
      }))
    },
    async getNoteTopics() {
      const {
        data: { data, code, errMsg }
      } = await getNoteTopics({ note_id: this.note_id })
      if (code !== 0) {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
        return
      }
      // API返回的数据结构是 data.list，直接赋值列表数据
      this.noteTopics = data.list || []
    },
    goToWatermark() {
      reportWxEvent('notedetail_click_removewatermark')
      trackEvent('NoteDetail', 'Click', 'Removewatermark')
      // #ifdef MP-WEIXIN
      uni.navigateToMiniProgram({
        appId: 'wx356ebceeaabf57ec',
        path: `package-tools/watermark/index?word=${encodeURIComponent(
          JSON.stringify(this.noteDetail.note_url)
        )}&isAutoGetData=true`,
        envVersion: require('@/../get-version-env')(),
        extraData: {
          formCxWxapp: {
            cx_token: this.token ?? '',
            user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
          }
        }
      })
      // #endif
      // #ifdef H5
      openRouteLink(
        `cxapp://wxmini?path=package-tools/watermark/index?id=gh_480a46834f3d&word=${encodeURIComponent(
          JSON.stringify(this.noteDetail.note_url)
        )}&isAutoGetData=true`
      )
      // #endif
    },
    formatNumber(num) {
      if (num >= 100000000) {
        return (num / 100000000).toFixed(1) + '亿'
      } else if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万'
      }
      return num.toString()
    },
    onCopy: throttle(async function (content = '') {
      try {
        reportWxEvent('notedetail_click_copy')
        trackEvent('NoteDetail', 'Click', 'Copy')
        // #ifdef H5
        copy2Clipboard(content, this.isInApp)
        // #endif
        // #ifndef H5
        uni.openEmbeddedMiniProgram({
          appId: 'wxbf43b4637ccc5574',
          path: 'pages/copy/index?link=' + encodeURIComponent(content),
          envVersion: require('@/../get-version-env')(),
          complete: () => {},
          success: (res) => {
            // 打开小程序成功的回调函数
            console.log('打开小程序成功', res)
          },
          fail: (res) => {
            // 打开小程序失败的回调函数
            console.error('打开小程序失败', res)
          }
        })
        // #endif
      } catch (e) {
        console.log(e)
      }
      this.loading = false
    }, 1000)
  }
}
</script>

<style lang="scss" scoped>
.word-cloud-container {
  width: 100%;
  height: 300px;
  overflow: hidden;
  box-sizing: border-box;
}

.mask-content {
  position: absolute;
  top: 0;
  right: 24rpx;
  left: 24rpx;

  /* 这里设置从透明到黑色的渐变，也可根据需求调整方向和颜色等 */
  display: flex;
  height: 392rpx;
  color: #fff;
  text-align: center;
  background: rgb(17 17 17 / 60%);
  border-radius: 16rpx;
  box-sizing: border-box;
  backdrop-filter: blur(6px);
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
</style>
