<template>
  <div class="detect-box h-screen overflow-hidden bg-#F8F9FA flex flex-col relative bg-transparent">
    <div class="bg-box pointer-events-none absolute -z-1 h-full w-screen bg-#F8F9FA">
      <img src="@cdn?31b0237a6913" alt="" class="w-full rounded-b-40" mode="widthFix" />
    </div>
    <u-navbar
      bg-color="transparent"
      :title="'蝉选视频检测'"
      :title-style="{
        color: '#fff',
        fontSize: '34rpx',
        fontWeight: 500
      }"
      left-icon-color="#fff"
      :auto-back="false"
      @leftClick="leftClick"
    />
    <div class="mx-20 mt-572 flex-1 h-0 rounded-40 bg-white mb-48 px-30 pt-30 pb-80 overflow-y-scroll">
      <img src="@cdn?daca5571c393" alt="" class="h-60" mode="heightFix" />
      <div class="mt-24 bg-#F7F8FA h-300 rounded-15 text-22 font-400">
        <!--        上传文件-->
        <div
          v-if="!isUploading && !videoInfo && !showFailMsg"
          class="rounded-15 w-full h-full border-1 border-dashed border-#E5E6EB flex-center-col"
          @click="uploadFile"
        >
          <div class="flex-center-col">
            <img src="@cdn?846ccfa24891" alt="" class="w-64 h-64" />
            <div class="text-#1D2129 mt-20">请上传视频文件</div>
            <div class="text-#86909C mt-10">最长{{ MAX_DURATION }}分钟，支持MP4，大小不超过{{ MAX_SIZE }}MB</div>
          </div>
        </div>
        <!--        取消上传或重新上传-->
        <div
          v-else
          class="rounded-15 w-full h-full border-0 border-dashed border-#E5E6EB flex-center-col relative"
          @click="cancelOrReUpload"
        >
          <div
            class="absolute top-0 h-full left-0 w-full z-1 bg-#0000001C blur-13 rounded-15 pointer-events-none"
          ></div>
          <img
            :src="videoInfo.thumbTempFilePath"
            alt=""
            class="absolute top-0 h-full z-2 pointer-events-none"
            mode="heightFix"
          />
          <div class="absolute top-0 h-full left-0 w-full z-3 bg-#00000066 rounded-15 pointer-events-none"></div>
          <div v-if="!uploadCompleted" class="w-6/10 relative z-10">
            <div class="w-full flex text-24 text-#fff">
              <div class="flex-1 ellipsis-1">{{ videoName }}</div>
              <div>{{ uploadProgress }}%</div>
            </div>
            <div class="progress-bar w-full mt-20">
              <div class="progress" :style="{ width: `${uploadProgress}%` }"></div>
            </div>
          </div>
          <div v-if="showFailMsg" class="relative z-10 text-24 font-400 text-#fff flex-center-col">
            <img src="@cdn?985fff5388e3" alt="" class="w-44 h-44" />
            <div class="mt-16">{{ showFailMsg }}</div>
          </div>
          <div class="relative z-10 mt-40 rounded-full w-140 h-50 flex-center text-24 text-primary bg-#fff">
            {{ buttonText }}
          </div>
        </div>
      </div>
      <img src="@cdn?cc43f58f4c73" alt="" class="h-60 mt-50" mode="heightFix" />
      <!--      检测项目-->
      <div class="mt-40 flex items-center gap-x-32">
        <cx-radio :value="isProfanityChecked" :width="32">
          <div class="text-32 text-#1D2129 font-400">违规词检测</div>
        </cx-radio>
        <!--        <cx-radio :value="isDuplicationChecked" :width="32" @change="changeDuplicationChecked">-->
        <!--          <div class="text-32 text-#1D2129 font-400">重复度</div>-->
        <!--        </cx-radio>-->
        <cx-radio :value="isEstimatedViewsChecked" :width="32" @change="changeEstimatedViewsChecked">
          <div class="text-32 text-#1D2129 font-400">预估播放量</div>
        </cx-radio>
      </div>
      <!--      选择带货商品-->
      <div
        v-if="isDuplicationChecked"
        class="transition-max-height overflow-hidden duration-800"
        :class="{ 'max-h-screen ': isDuplicationChecked, 'max-h-0': !isDuplicationChecked }"
      >
        <img src="@cdn?98f8612eed6c" alt="" class="h-60 mt-50 mb-24" mode="heightFix" />
        <u-input
          v-model="productId"
          placeholder="请输入商品id、链接"
          prefix-icon="search"
          prefix-icon-style="font-size: 32rpx;color: #000000"
          :custom-style="{ borderRadius: '8px', border: '1.5px solid #E5E6EB', background: ' #F7F8FA' }"
          @confirm="searchGood"
        >
          <template #suffix>
            <div class="flex items-center">
              <img src="@cdn?0410ea538b23" class="w-36 h-36" alt="" @click="clearInput" />
              <div class="ml-16 mr-30 w-1 h-32 bg-#E9E9E9" />
              <div class="font-400 text-28 text-#FF5628" @click="searchGood">查询</div>
            </div>
          </template>
        </u-input>
        <div class="mt-20 rounded-16 shadow-[0_0_8px_0px_rgba(229,230,235,0.50)] h-176 bg-white flex-center">
          <template v-if="!isSearchingGood">
            <template v-if="productInfo"
              ><img :src="productInfo.product_image" alt="" class="w-128 h-128 flex-shrink-0" />
              <div class="self-stretch ml-24 flex flex-col text-24 font-500 text-#111 justify-around">
                <div class="ellipsis-2">{{ productInfo.product_title }}</div>
                <div class="self-start rounded-4 bg-#FF5628 flex items-center py-2 pl-2 pr-10 flex-grow-0">
                  <div class="bg-#fff rounded-4 px-8 py-2 num-font text-24">
                    <span class="text-20">¥</span> {{ productInfo.price }}
                  </div>
                  <div class="text-#fff ml-10 flex items-center">
                    佣金率
                    <div class="num-font text-24">{{ productInfo.cos_ratio }}%</div>
                  </div>
                </div>
              </div>
              <img src="@cdn?4ccb107221e8" alt="" class="w-36 h-36 flex-shrink-0" @click="clearInput" />
            </template>
            <template v-if="lastSearchProductId && lastSearchProductId === productId && !productInfo">
              <div class="text-#F53F3F">未找到相关商品，请重试</div>
            </template>
          </template>
          <template v-else> <u-loading-icon text="加载中" text-size="18" /> </template>
        </div>
      </div>
      <!--      抖音号-->
      <div
        v-if="isEstimatedViewsChecked"
        class="transition-max-height overflow-hidden duration-800"
        :class="{ 'max-h-screen ': isEstimatedViewsChecked, 'max-h-0': !isEstimatedViewsChecked }"
      >
        <img src="@cdn?7af8265a9243" alt="" class="h-60 mt-50" mode="heightFix" />
        <div class="mt-40 flex items-center gap-x-24 overflow-x-scroll">
          <div
            class="border-#E5E6EB border-1 border-dashed rounded-20 flex-center-col w-176 h-204 flex-shrink-0"
            @click="authDY"
          >
            <img src="@cdn?f54482123939" alt="" class="w-64 h-64" />
            <div class="mt-20 text-24 text-#999">授权抖音号</div>
          </div>
          <u-loading-icon v-if="isLoadingDy" text="加载中" text-size="18" />
          <template v-for="item in dyList" v-else>
            <div
              :key="item.author_id"
              class="border-1 border-solid rounded-20 flex-center-col w-176 h-204 relative px-12 flex-shrink-0"
              :class="{
                'border-#FF5628 bg-#FFF6F0': author_id === item.author_id,
                'border-#E5E6EB bg-#FFF': author_id !== item.author_id
              }"
              @click="checkAuthorId(item.author_id)"
            >
              <img
                v-show="author_id === item.author_id"
                src="@cdn?0412183cac47"
                alt=""
                class="w-32 h-32 absolute right-0 top-0"
              />
              <img :src="item.info.avatar_medium" alt="" class="w-64 h-64 rounded-full" />
              <div class="mt-20 font-500 text-#333 ellipsis-1">{{ item.info.nickname }}</div>
            </div>
          </template>
        </div>
      </div>
    </div>
    <!--    底部-->
    <div
      class="bottom-box pt-20 bg-white shadow-[0_-3px_11px_-5px_rgba(147,147,147,0.15)] flex-center self-stretch px-30 flex"
    >
      <div
        class="from-#FF5147 to-#FF8B55 bg-gradient-to-r rounded-40 flex-1 w-0 h-80 font-600 text-32 text-#fff flex-center"
        :class="{ 'opacity-40': !canDetect }"
        @click="createTask"
      >
        开始检测
      </div>
    </div>
    <auth-dou-popup ref="authDouPopup" @success="onSuccess" />
    <countdown-popup ref="countdownPopupRef" />
  </div>
</template>

<script>
import { fingerprint, getBaseUrl } from '@/utils/request'
import store from '@/store'
import { objectToUrlParams, showToast, throttle } from '@/utils/tools'
import CxRadio from '@/components/common/cx-radio.vue'
import {
  createTask,
  getCheckResult,
  productDetial
} from '@/pages_video_tools/duplication_detection/duplication_detection_request'
import AuthDouPopup from '@/components/common/auth-dou-popup.vue'
import { authList } from '@/services/module/dou'
import timeout from '@/utils/timeout'
import { mapGetters } from 'vuex'
import { cmmRoutes } from '@/routes'
import showMixin from '@/mixins/show-status'
import CountdownPopup from '@/pages_video_tools/duplication_detection/components/countdown-popup.vue'
import { trackEvent } from '@/common/event'

const MAX_DURATION = 3
const MAX_SIZE = 100

export default {
  components: { AuthDouPopup, CxRadio, CountdownPopup },
  mixins: [showMixin],
  onShareAppMessage() {
    return {
      title: '蝉选免费视频检测工具，带货作品不限流！',
      imageUrl: require('@cdn?6b9692d4a246'),
      path: `/pages_video_tools/duplication_detection/index`
    }
  },
  data() {
    return {
      MAX_DURATION,
      MAX_SIZE,
      options: '',
      dyList: [],
      searchGoodRequestInstance: { value: null },
      isSearchingGood: false,
      isLoadingDy: false,
      isUploading: false,
      isCreatingTask: false,
      uploadTask: null,
      uploadProgress: 0,
      //违规词检测
      isProfanityChecked: true,
      //重复度
      isDuplicationChecked: false,
      //预估播放量
      isEstimatedViewsChecked: false,
      lastSearchProductId: '',
      showFailMsg: '',
      productId: '',
      author_id: '',
      task_id: '',
      productInfo: null,
      videoInfo: null
    }
  },
  computed: {
    ...mapGetters('user', ['token']),
    uploadCompleted() {
      return this.uploadProgress === 100
    },
    buttonText() {
      if (this.showFailMsg) return '重新上传'
      return this.uploadCompleted ? '重新上传' : '取消上传'
    },
    canDetect() {
      if (this.isSearchingGood || this.isUploading || !this.videoInfo || !this.task_id) {
        return false
      }
      if (this.isDuplicationChecked && !this.productInfo) {
        return false
      }
      if (this.isEstimatedViewsChecked && !this.author_id) {
        return false
      }
      return true
    },

    videoName() {
      //微信出于安全和隐私考虑，不支持获取文件名
      return '视频上传中...'
    }
  },
  watch: {
    isEstimatedViewsChecked: {
      handler(v) {
        this.author_id = ''
        if (v) {
          this.getDyList()
        }
      }
    },
    isDuplicationChecked: {
      handler(v) {
        if (v) {
          this.lastSearchProductId = ''
        }
      }
    },
    productId: {
      handler() {
        this.productInfo = null
        this?.searchGoodRequestInstance?.value?.abort?.()
      }
    },
    // token变化的时候重新进入这个页面
    token: {
      handler() {
        setTimeout(() => {
          const pages = getCurrentPages()
          const curPage = pages[pages.length - 1]
          const redirectPage = `/${curPage.route}?${objectToUrlParams(curPage.options)}`
          uni.redirectTo({
            url: redirectPage
          })
        }, 300)
      }
    }
  },
  methods: {
    leftClick() {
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
    },
    async uploadFile() {
      try {
        if (this.isUploading) {
          return
        }
        if (!this.token) {
          cmmRoutes.nav2_login()
          return
        }
        this.showFailMsg = ''
        this.uploadProgress = 0
        this.task_id = ''
        this.videoInfo = await this.chooseVideo()
        this.isUploading = true
        const uploadResult = await this.uploadWXSFile(this.videoInfo.tempFilePath)
        if (uploadResult.fail_msg) {
          showToast(uploadResult.fail_msg)
          return
        }
        this.task_id = uploadResult.task_id
        this.$refs.countdownPopupRef.open()
        // uni.showLoading({ mask: true, title: '正在校验视频中' })
        const videoSuccess = await this.getCheckResult(this.task_id)
        this.$refs.countdownPopupRef.close()

        if (!videoSuccess) {
          this.task_id = ''
          this.videoInfo = null
          return
        }
      } catch (e) {
        this.uploadProgress = 0
        this.task_id = ''
        this.showFailMsg = ''
        this.videoInfo = null
        console.log(e)
      } finally {
        this.isUploading = false
      }
    },
    cancelOrReUpload() {
      if (this.uploadCompleted) {
        this.uploadFile()
      } else {
        this.cancelUpload()
      }
    },
    async cancelUpload() {
      try {
        if (!this.isUploading) {
          return
        }
        // 取消上传任务
        this.uploadProgress = 0
        this.showFailMsg = ''
        this.task_id = ''
        this.videoInfo = null
        this.uploadTask?.abort?.()
      } catch (e) {
        console.log(e)
        showToast('取消失败')
      }
    },
    async chooseVideo() {
      return new Promise((resolve, reject) => {
        uni.chooseMedia({
          count: 1,
          mediaType: ['video'],
          sourceType: ['album'],
          sizeType: ['compressed'],
          success: (res) => {
            console.log(res.tempFiles[0])
            if (this.isValidVideo(res.tempFiles[0])) {
              resolve(res.tempFiles[0])
            } else {
              reject()
            }
          },
          fail: reject
        })
      })
    },

    isValidVideo(videoInfo) {
      // 检查 tempFilePath 是否以 .mp4 结尾（不区分大小写）
      const isMp4 = videoInfo.tempFilePath.toLowerCase().endsWith('.mp4')
      if (!isMp4) {
        showToast('视频不是MP4！')
        return false
      }

      // 检查 size 是否小于 MAX_SIZE (M)
      // 注意：1M = 1024 * 1024 B
      const isSizeValid = videoInfo.size < MAX_SIZE * 1024 * 1024
      if (!isSizeValid) {
        showToast(`视频大小应该小于${MAX_SIZE}M！`)
        return false
      }
      // 检查 duration 是否小于 MAX_DURATION 分钟
      // 注意：1 分钟 = 60 秒
      const isDurationValid = videoInfo.duration <= MAX_DURATION * 60
      if (!isDurationValid) {
        showToast(`视频时长应该小于${MAX_DURATION}分钟！`)
        return false
      }
      return true
    },
    async uploadWXSFile(filePath) {
      return new Promise((resolve, reject) => {
        this.uploadTask = uni.uploadFile({
          url: getBaseUrl(0) + '/v1/repeatCheck/upload',
          filePath,
          name: 'file',
          timeout: 5 * 60 * 1000,
          header: {
            'Content-Type': 'multipart/form-data',
            'CX-Authorization': store.state.user.token ?? '',
            'X-Client-Id': fingerprint,
            'x-platform-id': 10007 // 来源的标记10007表示来源小程序
          },
          success: (res) => {
            if (res.statusCode === 200) {
              const response = JSON.parse(res.data)
              if (response.errCode === 0) {
                console.log(response.data)
                this.uploadProgress = 100
                resolve(response.data)
              } else {
                reject(response.errMsg)
              }
            } else {
              reject(res.errMsg)
            }
          },
          fail: reject
        })
        this.uploadTask.onProgressUpdate(
          throttle((res) => {
            this.uploadProgress = res.progress === 100 ? 99 : res.progress
          })
        )
      })
    },
    changeEstimatedViewsChecked(v) {
      this.isEstimatedViewsChecked = v
    },
    changeDuplicationChecked(v) {
      this.isDuplicationChecked = v
      this.productId = ''
    },
    clearInput() {
      this.productId = ''
      this.productInfo = null
    },
    async searchGood() {
      try {
        if (!this.productId || this.isSearchingGood) {
          return
        }
        if (!this.token) {
          cmmRoutes.nav2_login()
          return
        }
        this.isSearchingGood = true
        this?.searchGoodRequestInstance?.value?.abort?.()
        this.lastSearchProductId = this.productId
        const {
          data: { errCode, data, errMsg }
        } = await productDetial({ search: this.productId }, this.searchGoodRequestInstance)
        if (errCode !== 0) {
          return
        }
        trackEvent('VideoDetection', 'Click', 'FindGoods', String(!!data.has_data))
        if (data.has_data) {
          this.productInfo = data
        } else {
          this.productInfo = null
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.isSearchingGood = false
      }
    },
    authDY() {
      this.$refs.authDouPopup.onOpen()
    },
    onSuccess() {
      this.author_id = ''
      this.getDyList()
    },
    async getDyList() {
      try {
        if (this.isLoadingDy) {
          return
        }
        if (!this.token) {
          cmmRoutes.nav2_login()
          return
        }
        this.isLoadingDy = true
        const {
          data: { errCode, data, errMsg }
        } = await authList()
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.dyList = data?.list ?? []
        if (this.dyList.length) {
          this.checkAuthorId(this.dyList[0].author_id)
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.isLoadingDy = false
      }
    },
    async getCheckResult(task_id) {
      try {
        if (this._isDestroyed) {
          return false
        }
        const {
          data: { errCode, data, errMsg }
        } = await getCheckResult({ task_id })
        if (errCode !== 0) {
          setTimeout(() => {
            showToast(errMsg)
          }, 100)
          return false
        }
        if (data.status === 1) {
          await timeout(2 * 1000)
          if (this._show_status_promise_) {
            await this._show_status_promise_
          }
          return this.getCheckResult(task_id)
        }
        if (data.status === 2) {
          return true
        }
        if (data.status === 3) {
          if (data.fail_type === 1) {
            this.showFailMsg = data.fail_msg
          } else {
            setTimeout(() => {
              showToast(data.fail_msg)
            }, 100)
          }
          return false
        }
        return false
      } catch (e) {
        console.log(e)
        return false
      }
    },
    async createTask() {
      try {
        if (!this.canDetect || this.isCreatingTask) {
          return
        }
        if (!this.token) {
          cmmRoutes.nav2_login()
          return
        }
        this.isCreatingTask = true
        const {
          data: { errCode, data, errMsg }
        } = await createTask({
          task_id: this.task_id,
          product_id: this.productInfo?.product_id ?? '',
          author_id: this.author_id
        })
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        await uni.navigateTo({
          url: `/pages_video_tools/duplication_detection/detection-result?task_id=${this.task_id}${
            this.productInfo ? '&product_id=' + this.productInfo.product_id : ''
          }${this.author_id ? '&author_id=' + this.author_id : ''}`
        })
      } catch (e) {
        console.log(e)
        return
      } finally {
        this.isCreatingTask = false
      }
    },
    checkAuthorId(id) {
      this.author_id = id
    }
  }
}
</script>

<style lang="scss" scoped>
.detect-box {
  //background-image: url('~@cdn?f30edc9f306d'), url('~@cdn?326684563d01');
  //background-position: top 0 left 0, top 0 left 0;
  //background-repeat: no-repeat;
  //background-size: 100% auto;
  //.bg-box {
  //  background-image: url('~@cdn?f30edc9f306d'), url('~@cdn?326684563d01');
  //  background-position: top 0 left 0, top 0 left 0;
  //  background-repeat: no-repeat;
  //  background-size: 100% auto;
  //}
  .progress-bar {
    height: 16rpx;
    background-color: #f3f3f3;
    border-radius: 20rpx;
  }

  .progress {
    height: 100%;
    background-color: #ff420e;
    border-radius: 20rpx;
  }
}

.bottom-box {
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
}
</style>
