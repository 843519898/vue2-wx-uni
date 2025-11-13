<template>
  <div class="page-background-F5F5F5">
    <div class="pl24 pr24 pt2 pb160">
      <div v-for="shopItem in palletList" :key="shopItem.product_id" class="bg-f pt24 pl24 pr24 pb32 mt24 br16">
        <span id="recommend-reason-txt" class="fs24 absolute" style="top: 0; left: 0; visibility: hidden">{{
          recommend_reason(shopItem)
        }}</span>
        <div class="flex">
          <img :src="shopItem.cover" class="br8" style="width: 220rpx; height: 220rpx" />
          <div class="ml16 flex-1">
            <div class="c333 font-weight-500 fs28 ellipsis-1">{{ shopItem.title }}</div>
            <div class="flex align-items-center mt8">
              <div class="cf03924 num-font font-weight-600 fs28 relative" style="top: 2rpx">
                ¥{{ formatPenny(shopItem.activity_price) }}
              </div>
              <div class="ml18 text-decoration-line-through fs24 c999">原价¥{{ formatPenny(shopItem.price) }}</div>
            </div>
            <div class="mt4 flex align-items-center">
              <div class="cff5110 fs24">蝉选高佣{{ shopItem.activity_cos_ratio }}%</div>
              <div class="c999 fs24 ml16">公开佣金{{ shopItem.cos_ratio }}%</div>
            </div>
            <div class="mt8 flex fs20 cff5110">
              <div class="br4 pt4 pb4 pl8 pr8 saleBox">
                <span>30日销量 {{ getNumberShow(shopItem.day30_volume) }}</span>
              </div>
              <div class="br4 ml16 br4 pt4 pb4 pl8 pr8 saleBox">
                <span>30日带货达人 {{ getNumberShow(shopItem.day30_author_count) }}</span>
              </div>
            </div>
            <div class="flex flex-flow-row-wrap fs20 cff5110">
              <div
                v-for="(tags, index) in shopItem.recommend_tags"
                :key="index"
                class="br4 pt2 pb2 pl8 pr8 mt8 mr16 bgfff tagsBox"
              >
                <span>{{ tags.tag_name }}</span>
              </div>
              <div v-if="shopItem.second_level" class="br4 ml16 mt8 br4 pt4 pb4 pl8 pr8 secondBox">
                <span>{{ shopItem.second_level }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="mt44 flex align-items-center justify-content-end">
          <div
            class="flex justify-content-center align-items-center br60 delBtn"
            @click="delShop(shopItem.product_id)"
          >
            <img src="@cdn?9bc3c62b6b4b" style="width: 32rpx; height: 32rpx" />
            <div class="c333 fs26 ml10">删除</div>
          </div>
        </div>
      </div>
      <view v-if="loading" class="w100p flex align-items-center justify-content-center mt24 mb24">
        <u-loading-icon color="#FF7752"></u-loading-icon><text class="c333 ml10 fs12">正加载中...</text>
      </view>
      <no-data-com v-if="palletList.length === 0 && !loading" class="mt100" title="暂无商品"></no-data-com>
    </div>
    <!-- 底栏 -->
    <div
      class="bottom-view flex align-items-center justify-content-space-between pl24 pr24 pt18 safe-area-inset-bottom"
    >
      <div class="flex justify-content-center align-items-center br60 mb18" @click="clearShopModal">
        <img src="@cdn?9bc3c62b6b4b" style="width: 32rpx; height: 32rpx" />
        <div class="c333 fs26 ml10">一键清空</div>
      </div>
      <div class="flex align-items-center mb18">
        <div class="c666">共{{ palletList.length }}件</div>
        <div class="pushBtn br86 cfff ml26" @click="pushPallet">推送货盘</div>
      </div>
    </div>
    <palletPopup ref="palletPopup" :share-word="shareWord" :share-paragraph="shareParagraph" />
    <view style="position: absolute; left: -800px">
      <!--      <canvas id="shareCanvas" type="2d" style="width: 200px; height: 160px;" />-->
      <canvas canvas-id="shareCanvas" style="width: 200px; height: 160px" />
    </view>
  </div>
</template>

<script>
import palletPopup from '@/pages_instool/components/goods/instool-goods-pallet-popup'
import { formatPenny, getNumberShow } from '@/utils/tools'
import { clearPallet, generatePallet, getPalletList, removePallet } from '@/services/module/instool/pallet'
import { filter, map } from 'ramda'
import { media_mp_info } from '@/services/module/instool/goods'
import { mapMutations, mapState } from 'vuex'
import { generatePoster } from '@/services/module/instool/invite'
import timeout from '@/utils/timeout'
import { gls } from '@/utils/storage'

const judgeEnv = require('../../../../get-version-env')

export default {
  name: 'Pallet',
  components: { palletPopup },
  data() {
    return {
      palletList: [],
      env_version: judgeEnv(),
      shareWord: '',
      shareParagraph: '',
      shareImage: null,
      query: '',
      screener: '',
      loading: true
    }
  },
  computed: {
    ...mapState('user', ['info'])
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
    const title = `${month}月${day}日高佣爆品，错过就损失了噢！`
    const path = `pagesA/pallet/index?${this.query}&user_id=${gls('info')?.id ?? ''}&isFlag=${
      gls('isFlag') ? 1 : 0
    }`
    const imageUrl = 'https://cdn-static.chanmama.com/sub-module/static-file/a/0/d59a0edeb8'
    return {
      title,
      path,
      imageUrl,
      promise: this.onShare(title, month, day, path)
    }
  },

  methods: {
    ...mapMutations('pallet', ['ADD_PALLET_COUNT', 'RESET_PALLET_COUNT']),
    async onShare(title, month, day, path) {
      try {
        uni.showLoading({ mask: true })
        const {
          data: {
            data: { fullPath }
          }
        } = await generatePoster({
          url: `https://cdn-static.chanmama.com/sub-module/cx/screenshots/index.html#/agentDailyPromotion?month=${month}&day=${day}`,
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
    async delShop(product_id) {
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
        this.palletList = this.palletList |> filter((n) => n.product_id != product_id)
        this.ADD_PALLET_COUNT(-1)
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
        if (tempList.length === 0) {
          uni.showToast({ title: '请添加可用的商品', icon: 'none' })
          return
        }
        const optional_products = tempList.join(',')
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
        this.$refs.palletPopup.show = showPop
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
    formatPenny,
    getNumberShow
  }
}
</script>

<style scoped lang="scss">
.saleBox {
  background: #fff6f3;
}

.delBtn {
  width: 160rpx;
  height: 60rpx;
  border: 2rpx solid #d1d1d1;
}

.bottom-view {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 999;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);
}

.pushBtn {
  width: 200rpx;
  height: 86rpx;
  line-height: 86rpx;
  text-align: center;
  background: linear-gradient(to right, #ff855a, #ff5110);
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
