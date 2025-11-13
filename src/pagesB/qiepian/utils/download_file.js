import { throttle } from '@/utils/tools'
import { it } from 'partial-application.macro'

export class DownLoadFiles {
  promiseList
  downloadTaskList
  isRequestCancel

  constructor({
    onCancelDownload,
    onBeginDownload,
    onUpdateTotalDownloadedSize,
    onCompleteDownloadOne,
    onCompleteDownloadAll,
    onDownloadError
  } = {}) {
    this.onCancelDownload = onCancelDownload
    this.onBeginDownload = onBeginDownload
    this.onUpdateTotalDownloadedSize = onUpdateTotalDownloadedSize
    this.onCompleteDownloadOne = onCompleteDownloadOne
    this.onCompleteDownloadAll = onCompleteDownloadAll
    this.onDownloadError = onDownloadError
    this.init()
  }

  init() {
    Promise.resolve().then(() => {
      this.isRequestCancel = false
      this.promiseList = []
      this.downloadTaskList = []
      this.downloadSizeMap = new Map()
    })
  }

  async batchDownload(urlList, option = {}) {
    try {
      for (let index = 0; index < urlList.length; index++) {
        const url = urlList[index]
        const promise = new Promise((resolve, reject) => {
          const downloadTask = uni.downloadFile({
            url,
            success: (res) => {
              resolve(res)
            },
            fail: (err) => {
              reject(err)
            }
          })
          downloadTask.onProgressUpdate(
            throttle((res) => {
              console.log('下载进度' + res.progress)
              console.log('已经下载的数据长度' + res.totalBytesWritten)
              this.downloadSizeMap.set(index, res.totalBytesWritten ?? 0)
              this.updateProgress(this.downloadSizeMap)
              // this.totalDownloadedSize = this.totalDownloadedSize + res.totalBytesWritten
              console.log('预期需要下载的数据总长度' + res.totalBytesExpectedToWrite)

              if (res.progress >= 100) {
                // this.onCompleteDownloadOne?.()
              }
            }, 1000)
          )
          this.downloadTaskList.push(downloadTask)
        })
        promise.then((res) => {
          this.onCompleteDownloadOne?.(res)
        })
        this.promiseList.push(promise)
      }
      this.onBeginDownload?.()
      const res = await Promise.all(this.promiseList)
      if (option.urlItemMap) {
        res?.map((e, index) => {
          e.item = option.urlItemMap.get(urlList[index])
        })
      }

      const isSuccess = res.every(it.statusCode === 200)
      if (!isSuccess) {
        console.log('没有每个视频都成功下载')
        this.onDownloadError?.(this.isRequestCancel, res)
        return Promise.reject({ error: '没有每个视频都成功下载', isRequestCancel: this.isRequestCancel })
      }
      this.onCompleteDownloadAll?.(res)
      return res
    } catch (e) {
      console.log(e)
      this.onDownloadError?.({ error: e, isRequestCancel: this.isRequestCancel })
      return Promise.reject({ error: e, isRequestCancel: this.isRequestCancel })
    }
  }

  updateProgress(map) {
    let totalSize = 0
    for (const [_url, _size] of map) {
      const size = _size ?? 0
      totalSize += size
    }
    console.log(`总下载：${totalSize}`)
    this.onUpdateTotalDownloadedSize?.(totalSize)
  }

  cancelDownload() {
    this.onCancelDownload?.()
    this.isRequestCancel = true
    this.downloadTaskList.forEach((downloadTask) => {
      downloadTask?.offProgressUpdate()
      downloadTask?.abort()
    })
  }
}
