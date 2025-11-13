<template>
  <div>
    <dy-link-popup ref="dyLinkPopupRef"></dy-link-popup>
    <dy-goods-material-popup ref="dyGoodsMaterialPopupRef"></dy-goods-material-popup>
    <dy-goods-similar-popup ref="dyGoodsSimilarPopupRef"></dy-goods-similar-popup>
    <dy-goods-cx-popup ref="dyGoodsCxPopupRef"></dy-goods-cx-popup>
    <agree-privacy-popup ref="agreePrivacyPopupRef"></agree-privacy-popup>
  </div>
</template>

<script>
import DyLinkPopup from './components/dy-link-popup'
import DyGoodsMaterialPopup from './components/dy-goods-material-popup'
import DyGoodsCxPopup from './components/dy-goods-cx-popup'
import { mapGetters } from 'vuex'
import { getVideoTxtDetect } from '../../services/module/user'
import { getClipboardData } from '@/utils/tools'
import { rls, sls, gls } from '@/utils/storage'
import DyGoodsSimilarPopup from './components/dy-goods-similar-popup'
import AgreePrivacyPopup from './components/agree-privacy-popup'

export default {
  name: 'DyLink',
  components: {
    AgreePrivacyPopup,
    DyGoodsSimilarPopup,
    DyGoodsCxPopup,
    DyLinkPopup,
    DyGoodsMaterialPopup
  },
  data() {
    return {
      pageCurrent: {}
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  mounted() {
    if (!gls('isDyLinkPopup')) {
      this.$refs.dyLinkPopupRef.onOpen()
      sls('isDyLinkPopup', true)
      return
    }
    let pages = getCurrentPages() // 获取页面栈
    this.pageCurrent = pages[pages.length - 1]
    uni.$on('onClipboardAppShow', (data) => {
      if (
        this.$refs.dyGoodsMaterialPopupRef.show ||
        this.$refs.dyGoodsSimilarPopupRef.show ||
        this.$refs.dyGoodsCxPopupRef.show
      )
        return
      let pagesList = getCurrentPages() // 获取页面栈
      if (this.pageCurrent.route === pagesList[pagesList.length - 1]?.route) {
        this.onAppShow()
      }
    })
    if (pages.length > 1) return
    if (gls('isDyLinkBoolean')) {
      this.onAppShow()
      rls('isDyLinkBoolean')
    }
  },
  methods: {
    async onAppShow() {
      console.log('DyLink -onAppShow')
      if (this.info?.sys_config?.clipboard_detect?.status !== 2) return
      try {
        const res = await getClipboardData()
        console.log('剪切板内容')
        if (res.data && res.data.includes('http') && gls('dyCopyLinkText') !== res.data) {
          sls('dyCopyLinkText', res.data)
          const {
            data: { errCode, errMsg, data }
          } = await getVideoTxtDetect({
            text: res.data
          })
          if (errCode !== 0) {
            uni.showToast({
              title: errMsg,
              icon: 'none'
            })
            return
          }
          if (data?.status === 1) {
            this.$refs.dyGoodsCxPopupRef.onOpen(data)
          } else if (data?.status === 4) {
            this.$refs.dyGoodsMaterialPopupRef.onOpen(data)
          } else if (data?.status === 2) {
            this.$refs.dyGoodsSimilarPopupRef.onOpen(data)
          }
        }
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style scoped></style>
