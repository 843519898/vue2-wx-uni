<template>
  <div class="pages">
    <div style="height: 1rpx"></div>
    <template v-if="favList.length > 0">
      <u-swipe-action>
        <div
          v-for="(item, index) in favList"
          :key="item.id"
          class="mt24 flex flex-direction-column justify-content-space-between overflow-hidden"
          style="border-radius: 24rpx"
        >
          <u-swipe-action-item
            :key="index"
            :show="item.show"
            :index="index"
            :options="btnOptions"
            btn-width="140"
            bg-color="unset"
            @click="() => onSwipeClick(index)"
          >
            <div class="fav-item" @click="gotoDetail(item.id)">
              <div class="flex align-items-center justify-content-space-between">
                <div class="c333 fs32 font-weight-600">{{ item.title }}</div>
                <div class="flex align-items-center" @click.stop="onClickChangeTitle(item.id, item.title)">
                  <img src="@cdn?d7dd5b3f774c" style="width: 28rpx; height: 26rpx" />
                  <div class="c333 fs24 ml8">修改名称</div>
                </div>
              </div>
              <div class="flex align-items-center justify-content-space-between mt34">
                <div class="flex align-items-center">
                  <div class="c666 fs28">商品数</div>
                  <div class="c333 fs28 ml16">{{ item.product_num }}</div>
                </div>
                <div
                  class="share-btn flex justify-content-center align-items-center cfff fs28 font-weight-600"
                  @click.stop="sharePallet(item)"
                >
                  分享
                </div>
              </div>
            </div>
          </u-swipe-action-item>
        </div>
      </u-swipe-action>
    </template>
    <template v-else>
      <no-data-com />
    </template>
    <change-title-popup ref="changeTitlePopup" @confirm="getFavList" />
    <palletPopup
      ref="palletPopup"
      :share-word="shareWord"
      :share-paragraph="shareParagraph"
      :pallet_id="pallet_id"
      :show-fav="false"
      @judgeFav="getFavList"
    />
    <u-modal
      :show="collectPopup"
      :async-close="true"
      :show-cancel-button="true"
      confirm-color="#FF7752"
      @confirm="onDelCollect"
      @cancel="collectPopup = false"
    >
      <div slot="default" class="text-align-center fs30 c666">您确认要取消收藏么?</div>
    </u-modal>
  </div>
</template>

<script>
import palletPopup from '@/pages_instool/components/goods/instool-goods-pallet-popup'
import { canclefav, generatePallet, getPalletFav } from '@/services/module/instool/pallet'
import { showToast } from '@/utils/tools'
import ChangeTitlePopup from '@/pages_instool/instool/fav/components/change-title-popup.vue'
import judgeEnv from '../../../../get-version-env'
import { mapMutations, mapState } from 'vuex'
import { media_mp_info } from '@/services/module/instool/goods'
import { generatePoster } from '@/services/module/instool/invite'
import timeout from '@/utils/timeout'
import { gls } from '@/utils/storage'

export default {
  name: 'Index',
  components: { ChangeTitlePopup, palletPopup },
  data() {
    return {
      favList: [],
      env_version: judgeEnv(),
      shareWord: '',
      shareParagraph: '',
      pallet_id: '',
      btnOptions: [
        {
          text: ' 取消收藏',
          style: {
            backgroundColor: '#F03924',
            color: '#ffffff',
            'font-size': '28rpx',
            'border-radius': '0 16rpx 16rpx 0'
          }
        }
      ],
      selectIndex: 0,
      collectPopup: false,
      query: ''
    }
  },
  onLoad() {
    this.getMpInfo(this.info.id)
  },
  onShow() {
    this.getFavList()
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
    async onDelCollect() {
      try {
        const pallet_id = this.favList[this.selectIndex]?.pallet_id
        const id = this.favList[this.selectIndex]?.id
        const {
          data: { data, code, message }
        } = await canclefav({
          pallet_id
        })
        if (code !== 0) {
          showToast(message)
          return
        }
        if (this.addPalletId === id) {
          this.CHANGE_ADD_PALLET_ID(0)
        }
        this.getFavList()
        showToast('取消收藏成功')
      } catch (e) {
        console.log(e)
      } finally {
        this.collectPopup = false
      }
    },
    onSwipeClick(index) {
      this.selectIndex = index
      this.collectPopup = true
    },
    onSwipeOpen(index) {
      // 先将正在被操作的swipeAction标记为打开状态，否则由于props的特性限制，
      // 原本为'false'，再次设置为'false'会无效
      this.dataList[index].show = true
      this.dataList.map((val, idx) => {
        if (index != idx) this.dataList[idx].show = false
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
    async sharePallet({ products, pallet_id }) {
      try {
        const {
          data: { data, code, message }
        } = await generatePallet({
          type: 4,
          pallet_fav_id: pallet_id.toString(),
          path: 'pagesA/pallet/index',
          env_version: this.env_version,
          optional_products: products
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
    onClickChangeTitle(id, title) {
      this.$refs.changeTitlePopup.onOpen(id, title)
    },
    gotoDetail(id) {
      uni.navigateTo({
        url: `/pages_instool/instool/fav/detail?id=${id}`
      })
    },
    async getFavList() {
      try {
        const {
          data: { data, code, message }
        } = await getPalletFav()
        if (code !== 0) {
          showToast(message)
          return
        }
        const list = data.map((item) => {
          item.show = false
          return item
        })
        this.favList = list ?? []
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
  padding-bottom: 48rpx;
  padding-left: 24rpx;
  background: #f5f5f5;
}

.fav-item {
  padding: 32rpx;
  background: #fff;
  box-shadow: 0 6rpx 22rpx -10rpx rgb(147 147 147 / 10%);

  .share-btn {
    width: 166rpx;
    height: 72rpx;
    background: #ff5628;
    border-radius: 36rpx;
  }
}
</style>
