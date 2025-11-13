// 埋点统计
import { pushEvent } from '@/common/cmm-trace'
import { isStrictRelease } from '@/utils/env'
import { takeLast } from 'ramda'
import { getChannelId } from '@/utils/channel'

// 记录场景值，暂未上报
const appScene = { value: null }

export default {
  onShow(option) {
    if (option?.scene) {
      appScene.value = option.scene
    }
    console.log('====埋点统计begin====')
    const pages = getCurrentPages()
    const last2Pages = pages |> takeLast(2)
    const currentPage = last2Pages?.pop()
    const lastPage = last2Pages?.pop()
    console.log(`current page:${currentPage?.route}`)
    console.log(`last page:${lastPage?.route}`)
    if (isStrictRelease && currentPage?.route) {
      const channel_id = getChannelId()
      const params = { url: currentPage?.route }
      if (channel_id) params.ext = JSON.stringify({ channel_id })
      pushEvent('baidu_pv', params)
    }
    console.log('====埋点统计end====')
  }
}
