<template>
  <web-view v-if="showWebview" :src="webViewUrl" />
  <u-loading-page v-else :loading="true" />
</template>

<script>
import { login } from '@/utils/weixin'
import { showToast } from '@/utils/tools'
import { getUnionidWithCode } from '@/services/module/user'

// NOTE: 这里的域名请于管理后台-小程序设置-配置域名中配置的域名保持一致
const baseHost = 'https://awrxgztoad.miniapp.weibanzhushou.com'
const baseWebViewUrl = `${baseHost}/H5/external_links_wx`

export default {
  name: 'Index',
  data() {
    return {
      webViewUrl: '',
      showWebview: false
    }
  },
  onLoad(pageParams) {
    this.init(pageParams)
  },
  methods: {
    async init(pageParams) {
      try {
        this.showWebview = false
        const { errMsg, code } = await login()
        if (errMsg != 'login:ok') {
          showToast('获取code失败')
          return
        }
        const unionId = await this.code2unionId(code)

        // 微伴会在通过小程序 urlscheme.generate 接口生成 scheme 码
        // 时，将参数 c 和 hash_id 配置在 jump_wxa.query 中。
        // externalLink 页面载入时，会被微信自动加入到页面参数中。
        // 具体逻辑可查阅：https://developers.weixin.qq.com/miniprogram/dev/api-backend/open-api/url-scheme/urlscheme.generate.html
        const { c, hash_id, debug } = pageParams

        // 不建议对以下 webViewUrl 的拼接代码进行修改，以免遗漏参数
        const webViewUrl = `${baseWebViewUrl}?hash_id=${hash_id || ''}&_c=${c || ''}&unionId=${unionId}`
        if (!unionId && debug) {
          wx.showModal({
            title: '提示',
            content: '参数错误：缺少 unionId'
          })
        }

        if (debug) {
          wx.showModal({
            title: 'For debug',
            content: webViewUrl
          })
        }

        // 参数 c 和 hash_id 用于公司和引流链接配置的匹配
        // 参数 unionId 用于引流链接的访问数据统计
        this.webViewUrl = webViewUrl
        // 显示分享按钮，贵司可按需调用
        // this.showShareMenu()
      } catch (e) {
        console.log(e)
      } finally {
        this.showWebview = true
      }
    },
    async code2unionId(code) {
      const {
        data: { errMsg, errCode, data }
      } = await getUnionidWithCode({
        code
      })
      if (errCode !== 0) {
        showToast(errMsg)
        throw errMsg
      } else {
        return data
      }
    },
    showShareMenu() {
      // 显示分享按钮的逻辑可查阅：https://developers.weixin.qq.com/miniprogram/dev/api/share/wx.showShareMenu.html
      wx.showShareMenu({
        withShareTicket: true,
        menus: ['shareAppMessage', 'shareTimeline']
      })
    }
  }
}
</script>

<style scoped></style>
