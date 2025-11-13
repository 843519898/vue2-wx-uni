<template>
  <div
    class="pb-safe bg-white"
    style="
      padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
      box-shadow: 0 -3px 11px -5px rgb(147 147 147 / 15%);
    "
  >
    <div class="detail-bottom-view flex items-center pt32 pl32 pr32">
      <div class="text-#999 text-24 mr-100 flex-center">还可以下载{{ maxSelectLimit }}张</div>
      <div
        class="button right flex flex-direction-column align-items-center justify-content-center fs28 font-weight-400 download-btn"
        :class="{ disabled: disableDownload, ['is-download']: isDownloading }"
        @click="onDownload"
      >
        <div class="top-text font-weight-600 fs32">下载图片</div>
        <div v-if="showNormalText" class="word-wrap text-align-center fs20">
          <!--          已选取（{{ selectedVideoCount }}/{{ totalVideoCount }}）,共{{ bytesToSize(videoSize, 0) }}-->
        </div>
      </div>
    </div>
    <cx-modal />
  </div>
</template>

<script>
import CxModal from '@/pagesB/components/cx-modal.vue'
import { it } from 'partial-application.macro'
import { mapGetters } from 'vuex'
import { downloadImageSlice } from '@/pagesB/services/material'
import { requestAlbumAuthorized } from '@/utils/weixin'
import { showToast } from '@/utils/tools'
import { DownLoadFiles } from '@/pagesB/qiepian/utils/download_file'

export default {
  name: 'DetailBottomView',
  components: { CxModal },
  inject: ['checkList', 'getKolId', 'getProductId', 'getSelectedImageIdList', 'getMaxSelectLimit'],
  props: { currentName: String },
  data() {
    return {
      downLoadFileInstance: null,
      judgeCopyRightPromise: null,
      isSuccessPromise: null,
      downLoadFiles: null,
      hasInitVuexModule: false
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    list() {
      return this.checkList()
    },
    selectedImageIdList() {
      return this.getSelectedImageIdList()
    },
    productId() {
      return this.getProductId()
    },
    kolId() {
      return this.getKolId()
    },
    maxSelectLimit() {
      return this.getMaxSelectLimit()
    },

    // 视频是否开放下载
    // isAllowed() {
    //   return this.videoData()?.base_info?.final_status == 1
    // },
    // // 是否勾选了适配
    // isChecked() {
    //   return (this.videoList?.length ?? 0) > 0
    // },
    // 是否允许点击下载按钮
    // canClick() {
    //   return this.isShelf && this.isAllowed && !this.isDownloading && this.isChecked
    // },
    // 下载按钮禁止色
    disableDownload() {
      return (this.list?.length ?? 0) <= 0
    },
    // 下载按钮
    showNormalText() {
      return true
      // return this.isShelf && this.isAllowed
    },
    // 下载按钮文案
    buttonText() {
      return '下载图片'
    },

    isDownloading() {
      return false
      // if (!this.hasInitVuexModule) return false
      // return store.state[this.vuxModuleName].isDownloading
    }
    // showTotalSize() {
    //   if (!this.hasInitVuexModule) return 0
    //   return store.getters[`${this.vuxModuleName}/showTotalSize`]
    // },
    // showDownloadedSize() {
    //   if (!this.hasInitVuexModule) return 0
    //   return store.getters[`${this.vuxModuleName}/showDownloadedSize`]
    // },
    // downloadedCount() {
    //   if (!this.hasInitVuexModule) return 0
    //   return store.state[this.vuxModuleName].downloadedCount
    // },
    // totalCount() {
    //   if (!this.hasInitVuexModule) return 0
    //   return store.state[this.vuxModuleName].totalCount
    // }
  },
  watch: {},
  created() {
    this.downLoadFileInstance = new DownLoadFiles({
      onBeginDownload: () => {
        uni.showLoading({ title: '下载中' })
      },
      onCompleteDownloadOne: async (result) => {
        console.log('onCompleteDownloadOne', result)
        const errResList = []
        for (const res of [result]) {
          const fn = uni.saveImageToPhotosAlbum
          console.log('fn', fn)
          const [errRes, successRes] = await fn({
            filePath: res.tempFilePath
          })
          console.log(errRes)
          console.log(successRes)
          errResList.push(errRes)
        }
        if (errResList.some((e) => !!e)) {
          // showToast('下载成功，但保存失败')
        } else {
          // showToast('下载成功，已保存至相册')
        }
      },
      onCompleteDownloadAll: () => {
        uni.hideLoading()
      }
    })
  },
  beforeDestroy() {},
  methods: {
    async onDownload() {
      console.log(this.disableDownload)
      if (this.disableDownload) {
        return
      }
      const isAlbumAuthorized = await requestAlbumAuthorized()
      if (!isAlbumAuthorized) {
        showToast('请开启相册访问权限！')
        return
      }

      console.log(this.selectedImageIdList)

      try {
        const {
          data: { errCode, data, errMsg }
        } = await downloadImageSlice({
          kol_id: this.kolId,
          ids: this.selectedImageIdList
        })
        if (errCode === 0) {
          const res = await this.downLoadFileInstance.batchDownload(data.urls)
          const isSuccess = res.every(it.statusCode === 200)
          if (data.fail) {
            uni.showCxModal({
              title: `成功下载${data.success}张，失败${data.fail}张`,
              content: `失败原因：${data.fail_reason}`,
              confirmText: '我知道了',
              showCancel: false,
              confirmColor: '#FF7752'
            })
          } else {
            uni.showCxModal({
              title: `成功下载${data.success}张`,
              confirmText: '我知道了',
              showCancel: false,
              confirmColor: '#FF7752'
            })
          }
          this.$emit('success')
        } else {
          showToast(errMsg)
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.selectedImageIdList.splice(0, this.selectedImageIdList.length)
      }
    }
  }
}
</script>

<style scoped lang="scss">
.download-text {
  font-size: 28rpx;
  font-weight: 400;
  color: #ff5628;
  background: #fff2f2;
}

.detail-bottom-view {
  .button {
    min-height: 96rpx;
    border-radius: 24rpx;
    flex-shrink: 2;

    &.left {
      padding: 0 32rpx;
      border: 1px solid #d1d1d1;
      //flex-basis: 34%;
    }

    &.right {
      color: rgb(255 255 255 / 100%);
      background-color: #ff5628;
      //flex-basis: 64%;
      flex: 1;
      flex-shrink: 0;

      &.disabled {
        color: rgb(255 255 255 / 60%);
        background: #afafaf;
      }

      &.is-download {
        color: rgb(255 255 255 / 60%);
      }
    }

    .top-text {
      margin-bottom: 8rpx;
      font-size: 32rpx;
      font-weight: 600;
      line-height: 22rpx;
      text-align: center;
    }
  }
}
</style>
