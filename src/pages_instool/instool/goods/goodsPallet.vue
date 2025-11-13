<template>
  <div class="page-background-F5F5F5">
    <div class="pl24 pr24 pt2 pb200">
      <div v-for="shopItem in palletList" :key="shopItem.product_id">
        <div class="relative mt24">
          <pallet-item
            :shop-item="shopItem"
            :selected-id-list="selectedIdList"
            @clickRadio="changeSelectedIdList"
            @del="delShop"
          />
        </div>
      </div>
      <view v-if="loading" class="w100p flex align-items-center justify-content-center mt24 mb24">
        <u-loading-icon color="#FF7752"></u-loading-icon><text class="c333 ml10 fs12">正加载中...</text>
      </view>
      <no-data-com v-if="palletList.length === 0 && !loading" class="mt100" title="暂无商品"></no-data-com>
    </div>
    <!-- 底栏 -->
    <div
      v-if="palletList.length > 0"
      class="bottom-view flex align-items-center justify-content-space-between pl24 pr24 pt18 safe-area-inset-bottom"
    >
      <div class="flex align-items-center" @click.stop="clickAllSelect">
        <cx-radio :value="IsAllSelect" />
        <div class="c333 fs28 font-weight-600">全选</div>
        <div class="c999 fs24 ml8">(共{{ palletList.length }}件)</div>
      </div>
      <div class="flex align-items-center">
        <div class="delBtn" @click="multiplyDel">删除</div>
        <div class="pushBtn ml24" @click="pushPallet">推送货盘</div>
      </div>
    </div>
    <palletPopup
      ref="palletPopup"
      :share-word="shareWord"
      :share-paragraph="shareParagraph"
      :pallet_id="pallet_id"
    />
    <view style="position: absolute; left: -800px">
      <canvas canvas-id="shareCanvas" style="width: 200px; height: 160px" />
    </view>
  </div>
</template>

<script>
import palletPopup from '@/pages_instool/components/goods/instool-goods-pallet-popup'
import { formatPenny, getNumberShow, showToast } from '@/utils/tools'
import { clearPallet, generatePallet, getPalletList, removePallet } from '@/services/module/instool/pallet'
import { filter, hasPath, map, multiply } from 'ramda'
import { media_mp_info } from '@/services/module/instool/goods'
import { mapMutations, mapState } from 'vuex'
import { generatePoster } from '@/services/module/instool/invite'
import timeout from '@/utils/timeout'
import Vue from 'vue'
import echartOption from '../../chart-config/home/line-chart-option.js'
import PalletItem from '@/pages_instool/instool/goods/pallet-item.vue'
import { it } from 'partial-application.macro'
import CxRadio from '@/components/common/cx-radio.vue'
import { gls } from '@/utils/storage'
import { SOURCE_POSITION_WX_CARD_TO_PALLET_DETAIL } from '@/utils/source-point/const'
import { instool_channel } from '@/utils/const/channel_id'
const judgeEnv = require('../../../../get-version-env')

export default {
  name: 'Pallet',
  components: { CxRadio, PalletItem, palletPopup },
  data() {
    return {
      palletList: [],
      env_version: judgeEnv(),
      shareWord: '',
      shareParagraph: '',
      shareImage: null,
      query: '',
      screener: '',
      loading: true,
      selectedIdList: [],
      pallet_id: ''
    }
  },
  computed: {
    ...mapState('user', ['info']),
    ...mapState('pallet', ['pushConfigItem']),
    IsAllSelect() {
      return this.selectedIdList.length === this.palletList.length
    },
    // mac上新2d渲染不兼容使用旧的渲染模式
    forceUseOldCanvas() {
      if (!Vue.prototype.platform) return false
      return do {
        Vue.prototype.platform === 'mac' || Vue.prototype.platform === 'window'
      }
    }
  },
  mounted() {
    uni.hideShareMenu()
    this.getPalletList()
    this.getMpInfo(this.info.id)
  },
  onShareAppMessage() {
    const date = new Date()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const title = do {
      if (this.pushConfigItem.id === '-1') {
        ;`${month}月${day}日高佣爆品，错过就损失了噢！`
      } else {
        this.pushConfigItem.title
      }
    }
    const path = `pagesA/pallet/index?${this.query}&user_id=${gls('info')?.id ?? ''}&isFlag=${
      gls('isFlag') ? 1 : 0
    }&source_position=${SOURCE_POSITION_WX_CARD_TO_PALLET_DETAIL}&channel_id=${instool_channel}`
    const imageUrl = 'https://cdn-static.chanmama.com/sub-module/static-file/a/0/d59a0edeb8'
    return {
      title,
      path,
      imageUrl,
      promise: this.onShare(title, month, day, path)
    }
  },

  methods: {
    multiply,
    hasPath,
    ...mapMutations('pallet', ['ADD_PALLET_COUNT', 'RESET_PALLET_COUNT']),
    multiplyDel() {
      const delNum = this.selectedIdList.length
      const product_ids = this.selectedIdList.join(',')
      this.delShop(product_ids, delNum)
    },
    clickAllSelect() {
      if (this.IsAllSelect) {
        this.selectedIdList = []
      } else {
        const l = []
        this.palletList.map((item) => {
          l.push(item.product_id)
        })
        this.selectedIdList = l
      }
      console.log('clickAllSelect', this.selectedIdList)
    },
    changeSelectedIdList(product_id) {
      if (this.selectedIdList.includes(product_id)) {
        const idx = this.selectedIdList.findIndex(it === product_id)
        this.selectedIdList.splice(idx, 1)
      } else {
        this.selectedIdList.push(product_id)
      }
      console.log('changeSelectedIdList', this.selectedIdList)
      this.$forceUpdate()
    },
    setData({ info30_list } = {}) {
      return echartOption(info30_list)
    },
    async onShare(title, month, day, path) {
      try {
        uni.showLoading({ mask: true })
        let url = `https://cdn-static.chanmama.com/sub-module/cx/screenshots/index.html#/agentDailyPromotion?month=${month}&day=${day}`
        if (this.pushConfigItem.id !== '-1') {
          url += `&customText=${this.pushConfigItem.cover_value}`
        }
        console.log('onShare', title, url)
        const {
          data: {
            data: { fullPath }
          }
        } = await generatePoster({
          url,
          viewport: {
            width: 500,
            height: 400,
            deviceScaleFactor: 2
          }
        })
        // }
        uni.hideLoading()
        uni.showToast({ title: '已带您的专属信息，放心去分享吧', icon: 'none' })
        await timeout(1000)
        return {
          title,
          path,
          imageUrl: fullPath
        }
      } catch (e) {
        console.log(e)
      } finally {
        uni.hideLoading()
      }
    },
    //获取货盘列表
    async getPalletList() {
      try {
        this.loading = true
        const {
          data: { data, code, message }
        } = await getPalletList({})
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.palletList = data
      } catch (e) {
        console.log(e)
        uni.showToast({ title: '网络错误', icon: 'none' })
      } finally {
        this.loading = false
      }
    },
    //删除商品
    async delShop(product_id, delNum = 1) {
      if (!product_id) {
        showToast('请选择商品删除')
        return
      }
      try {
        const {
          data: { data, code, message }
        } = await removePallet({
          product_id
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.setPageRefresh()
        this.palletList = this.palletList |> filter((n) => n.product_id != product_id)
        this.ADD_PALLET_COUNT(-delNum)
        await this.getPalletList()
        // 清空多选框
        if (product_id.indexOf(',') > -1) {
          //多选
          this.selectedIdList = []
        } else {
          const idx = this.selectedIdList.findIndex(it === product_id)
          this.selectedIdList.splice(idx, 1)
        }
        uni.showToast({ title: '删除成功', icon: 'success' })
      } catch (e) {
        console.log(e)
        uni.showToast({ title: '网络错误', icon: 'none' })
      }
    },
    //清空货盘
    async clearShop() {
      try {
        const {
          data: { data, code, message }
        } = await clearPallet()
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'error' })
          return
        }
        this.palletList = []
        this.RESET_PALLET_COUNT()
      } catch (e) {
        console.log(e)
        uni.showToast({ title: '网络错误', icon: 'none' })
      }
    },
    //清空货盘弹窗
    clearShopModal() {
      if (this.palletList.length == 0) {
        uni.showToast({ title: '当前货盘没有商品', icon: 'none' })
        return
      }
      wx.showModal({
        content: '确认清空货盘',
        confirmColor: '#ff7752',
        success: (res) => {
          if (res.confirm) {
            this.clearShop()
          }
        }
      })
    },
    //获取专属选品官
    async getMpInfo(user_id) {
      try {
        const {
          data: { data, message, code }
        } = await media_mp_info(user_id)
        if (code !== 0) {
          uni.showToast({
            title: message,
            icon: 'none'
          })
          return
        }
        this.screener = data?.ins_mp_nickname || ''
      } catch (e) {
        console.log(e)
      }
    },
    //推送货盘
    async pushPallet(showPop = true) {
      try {
        const tempList = this.palletList |> filter((n) => !n.invalid) |> map((m) => m.product_id)
        const tempSelectedList = this.selectedIdList |> filter((n) => tempList.includes(n))
        if (tempSelectedList.length === 0) {
          uni.showToast({ title: '请添加可用的商品', icon: 'none' })
          return
        }
        const optional_products = tempSelectedList.join(',')
        const {
          data: { data, code, message }
        } = await generatePallet({
          type: 3,
          path: 'pagesA/pallet/index',
          env_version: this.env_version,
          optional_products
        })
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'none' })
          return
        }
        this.query = data?.query
        this.pallet_id = this.query?.split('pallet_id=')[1] ?? ''
        console.log('palletid', this.pallet_id)
        const date = new Date()
        const month = date.getMonth() + 1
        const day = date.getDate()
        this.shareWord = `宝，我是蝉选专属选品官${
          this.screener ? '@' + this.screener : ''
        }，特地为你挑选了${month}月${day}日高佣爆品，达人都在带，错过就损失了噢！
        \n戳 ${data.short_link} 现在去添加
        \n不满意找我再给挑噢！`
        this.shareParagraph = `
          宝，我是蝉选专属选品官${
            this.screener ? '@' + this.screener : ''
          }，特地为你挑选了${month}月${day}日高佣爆品，达人都在带，错过就损失了噢！

          戳 ${data.short_link} 现在去添加

          不满意找我再给挑噢！
        `
        uni.navigateTo({
          url: '/pages_instool/instool/goods/pushConfig',
          complete: () =>
            setTimeout(() => {
              this.$refs.palletPopup.show = showPop
            }, 500)
        })
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      }
    },
    recommend_reason(shopItem) {
      if (!shopItem.recommend_tags) return '-'
      let str = ''
      shopItem.recommend_tags
        |> map((item) => {
          str += item.tag_name + ';'
        })
      if (!str.length) return '-'
      return str
    },
    setPageRefresh() {
      let pages = getCurrentPages()
      const prevPage = pages[pages.length - 2]
      // #ifdef MP-WEIXIN
      prevPage.setData({
        needRefresh: true
      })
      // #endif
    },
    formatPenny,
    getNumberShow
  }
}
</script>

<style scoped lang="scss">
.saleBox {
  background: #fff6f3;
}

.bottom-view {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 999;
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);
}

.pushBtn {
  width: 200rpx;
  height: 82rpx;
  line-height: 82rpx;
  color: #ff5628;
  text-align: center;
  background: #fff;
  border: 2rpx solid #ff5628;
  border-radius: 50rpx;
}

.delBtn {
  width: 200rpx;
  height: 82rpx;
  line-height: 82rpx;
  color: #333;
  text-align: center;
  background: #fff;
  border: 1rpx solid #999;
  border-radius: 50rpx;
}

.tagsBox {
  color: #ff5110;
  border: 2rpx solid #ff5110;
}

.secondBox {
  color: #4e84ff;
  background: #ecf5ff;
}
</style>
