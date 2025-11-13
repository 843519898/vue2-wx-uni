<template>
  <div v-if="item" class="pages safe-area-inset-bottom">
    <div style="height: 1rpx"></div>
    <div :key="item.id" class="fav-item mt24 flex flex-direction-column justify-content-space-between">
      <div class="flex align-items-center justify-content-space-between">
        <div class="c333 fs32 font-weight-600">{{ item.title }}</div>
        <div class="flex align-items-center">
          <div class="c333 fs28">商品数</div>
          <div class="c333 fs28 ml16">{{ item.product_num }}</div>
        </div>
      </div>
      <div class="flex align-items-center justify-content-space-between mt34">
        <div class="flex align-items-center" @click.stop="onClickChangeTitle(item.id, item.title)">
          <img src="@cdn?bc79e5f884b9" style="width: 28rpx; height: 26rpx" />
          <div class="cff5110 fs24 ml8">修改名称</div>
        </div>
        <div class="flex align-items-center">
          <div
            class="add-btn mr24 flex justify-content-center align-items-center c666 fs28 font-weight-600"
            @click="addSelection"
          >
            添加选品
          </div>
          <div
            class="share-btn flex justify-content-center align-items-center cff5628 fs28 font-weight-600"
            @click.stop="sharePallet(item.products)"
          >
            分享
          </div>
        </div>
      </div>
    </div>
    <div v-for="shopItem in item.products_detail" :key="shopItem.id" class="mt24">
      <detail-item :shop-item="shopItem" :fav-id="id" @del="isDel" />
    </div>
    <change-title-popup ref="changeTitlePopup" @confirm="getPalletDetail" />
    <palletPopup
      ref="palletPopup"
      :share-word="shareWord"
      :share-paragraph="shareParagraph"
      :pallet_id="pallet_id"
      :show-fav="false"
    />
    <u-modal
      :show="isDelPopup"
      :async-close="true"
      :show-cancel-button="true"
      confirm-color="#FF7752"
      @confirm="del"
      @cancel="isDelPopup = false"
    >
      <div slot="default" class="text-align-center fs30 c666">您确认要删除该商品么?</div>
    </u-modal>
    <u-modal
      :show="isDelLastPopup"
      :async-close="true"
      :show-cancel-button="true"
      confirm-color="#FF7752"
      @confirm="onDelCollect"
      @cancel="isDelPopup = false"
    >
      <div slot="default" class="text-align-center fs30 c666">删除后货盘为空，将删除此货盘，是否继续？</div>
    </u-modal>
  </div>
</template>

<script>
import palletPopup from '@/pages_instool/components/goods/instool-goods-pallet-popup'
import { canclefav, editPalletFavProduct, generatePallet, palletFavDetail } from '@/services/module/instool/pallet'
import { showToast } from '@/utils/tools'
import ChangeTitlePopup from '@/pages_instool/instool/fav/components/change-title-popup.vue'
import judgeEnv from '../../../../get-version-env'
import { mapMutations, mapState } from 'vuex'
import { media_mp_info } from '@/services/module/instool/goods'
import DetailItem from '@/pages_instool/instool/fav/components/detail-item.vue'
import { it } from 'partial-application.macro'
import { generatePoster } from '@/services/module/instool/invite'
import timeout from '@/utils/timeout'
import { TABCHANGE } from '@/utils/const/const'
import { gls } from '@/utils/storage'

export default {
  name: 'Detail',
  components: { DetailItem, ChangeTitlePopup, palletPopup },
  data() {
    return {
      id: '',
      item: null,
      env_version: judgeEnv(),
      shareWord: '',
      shareParagraph: '',
      pallet_id: '',
      isDelPopup: false,
      isDelLastPopup: false,
      optional_products: '',
      query: ''
    }
  },
  onLoad(e) {
    this.id = e.id
    this.getMpInfo(this.info.id)
    this.getPalletDetail()
  },
  computed: {
    ...mapState('user', ['info']),
    ...mapState('pallet', ['addPalletId', 'pushConfigItem'])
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
    ...mapMutations('pallet', ['CHANGE_ADD_PALLET_ID']),
    addSelection() {
      uni.navigateBack({
        delta: 2,
        success: () => {
          uni.$emit(TABCHANGE, 1)
          console.log('addSelection', this.item.id)
          this.CHANGE_ADD_PALLET_ID(this.item.id)
        }
      })
    },
    async onShare(title, month, day, path) {
      try {
        uni.showLoading({ mask: true })
        let url = `https://cdn-static.chanmama.com/sub-module/cx/screenshots/index.html#/agentDailyPromotion?month=${month}&day=${day}`
        if (this.pushConfigItem.id !== '-1') {
          url += `&customText=${this.pushConfigItem.cover_value}`
        }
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
    async onDelCollect() {
      try {
        const pallet_id = this.item?.pallet_id
        const {
          data: { data, code, message }
        } = await canclefav({
          pallet_id
        })
        if (code !== 0) {
          showToast(message)
          return
        }
        uni.navigateBack({ delta: 1 })
      } catch (e) {
        console.log(e)
      } finally {
        this.collectPopup = false
      }
    },
    isDel(product_id) {
      const plist = this.item.products.split(',')
      const idx = plist.findIndex(it === product_id)
      plist.splice(idx, 1)
      if (plist.length > 0) {
        this.optional_products = plist.join(',')
        this.isDelPopup = true
      } else {
        this.isDelLastPopup = true
      }
    },
    async del() {
      try {
        const {
          data: { data, code, message }
        } = await editPalletFavProduct({
          fav_pallet_id: +this.id,
          optional_products: this.optional_products
        })
        if (code !== 0) {
          showToast(message)
          return
        }
        this.getPalletDetail()
      } catch (e) {
        showToast('网络错误')
        throw e
      } finally {
        this.isDelPopup = false
      }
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
    async sharePallet(optional_products) {
      try {
        const {
          data: { data, code, message }
        } = await generatePallet({
          type: 4,
          path: 'pagesA/pallet/index',
          pallet_fav_id: this.item?.pallet_id?.toString(),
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
              this.$refs.palletPopup.show = true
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
    onClickChangeTitle() {
      this.$refs.changeTitlePopup.onOpen(this.item.id, this.item.title)
    },
    async getPalletDetail() {
      try {
        const {
          data: { data, code, message }
        } = await palletFavDetail({
          fav_pallet_id: +this.id
        })
        if (code !== 0) {
          showToast(message)
          return
        }
        this.item = data
      } catch (e) {
        showToast('网络错误')
      }
    }
  }
}
</script>

<style scoped lang="scss">
.pages {
  min-height: 100vh;
  padding-right: 24rpx;
  padding-left: 24rpx;
  background: #f5f5f5;
}

.fav-item {
  padding: 32rpx;
  background: linear-gradient(275.31deg, #f6efef 0%, #f6f2f0 100%);
  border: 2rpx solid #fed6d6;
  border-radius: 24rpx;
  box-shadow: 0 3px 11px -5px rgb(147 147 147 / 10%);

  .add-btn {
    width: 166rpx;
    height: 72rpx;
    background: rgb(255 255 255 / 40%);
    border-radius: 36rpx;
  }

  .share-btn {
    width: 166rpx;
    height: 72rpx;
    background: #fff;
    border-radius: 36rpx;
  }
}
</style>
