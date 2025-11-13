<template>
  <div class="page-background-F5F5F5">
    <u-tabs
      :list="tabsList"
      :scrollable="false"
      :current="tabsCurrent"
      :active-style="{ color: '#FF7752', fontSize: '28rpx', fontWeight: 500 }"
      :inactive-style="{ fontSize: '24rpx' }"
      :item-style="{ height: '44px', fontSize: '24rpx' }"
      line-color="#FF7752"
      class="bg-f"
      @change="changeTabs"
    >
    </u-tabs>
    <div class="pallet-box">
      <div v-if="tabsCurrent == 1" class="p24 mb24 bg-f br16 text-align-center" @click="goGoodsLike">
        <div class="flex align-items-center justify-content-space-between">
          <text>带货人群标签</text>
          <div class="flex align-items-center">
            <img src="@cdn?20f7c19f1992" style="width: 32rpx; height: 32rpx" />
            <text class="fs24 c999 ml10">修改标签</text>
          </div>
        </div>
        <div class="mt20 flex align-items-center">
          <text class="c999 mr20 fs24">带货方向</text>
          <div class="flex-1 flex align-items-center flex-flow-row-wrap">
            <div
              v-for="(item, index) in strToArray(labelInfo.category)"
              :key="index"
              class="fs24 br10 mr10 mt4 mb4 direction"
            >
              {{ item }}
            </div>
            <div class="fs24 br10 mr10 mt4 mb4 direction">{{ labelInfo.price }}</div>
          </div>
        </div>
        <div class="mt20 flex align-items-center">
          <text class="c999 mr20 fs24">带货喜好</text>
          <div class="flex-1 flex align-items-center flex-flow-row-wrap">
            <div v-for="(item, index) in labelInfo.likeList" :key="index" class="fs24 br10 mr10 mt4 mb4 like">
              {{ item }}
            </div>
          </div>
        </div>
        <div class="mt20 flex align-items-center">
          <text class="c999 mr20 fs24">带货禁忌</text>
          <div class="flex-1 flex align-items-center flex-flow-row-wrap">
            <div v-for="(item, index) in labelInfo.noLikeList" :key="index" class="fs24 br10 mr10 mt4 mb4 taboo">
              {{ item }}
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="bg-f br16 text-align-center pallet-box">
          <img src="@cdn?cec937bd8a05" style="width: 456rpx; height: 264rpx" />
          <div class="fs24 c999">达人打开货盘时</div>
          <div class="fs24 c999">{{ tabsCurrent == 0 ? '自动填充货盘' : '根据自定义人群标签自动填充货盘' }}</div>
        </div>
        <div class="mt48">
          <u-button
            type="primary"
            :hairline="false"
            color="linear-gradient(to right,#FF9263,#FF7752)"
            hover-class="none"
            @click="pushPallet"
            >推送货盘</u-button
          >
        </div>
      </div>
    </div>
    <palletPopup
      ref="palletPopup"
      :share-word="shareWord"
      :share-paragraph="shareParagraph"
      :show-fav="false"
      @share="onShare"
    />
    <likePopup ref="likePopup" @passCategory="passCategory" @getPeopleLabel="getPeopleLabel"></likePopup>
    <view style="position: absolute; left: -999px">
      <canvas canvas-id="shareCanvas" style="width: 200px; height: 160px" />
    </view>
  </div>
</template>

<script>
import palletPopup from '@/pages_instool/components/goods/instool-goods-pallet-popup'
import likePopup from '@/pages_instool/components/goods/instool-goods-like-popup'
import { generatePallet } from '@/services/module/instool/pallet'
import { media_mp_info } from '@/services/module/instool/goods'
import { mapState } from 'vuex'
import { generatePoster } from '@/services/module/instool/invite'
import timeout from '@/utils/timeout'
import { gls } from '@/utils/storage'

const judgeEnv = require('../../../../get-version-env')

export default {
  name: 'Pallet',
  components: { palletPopup, likePopup },
  data() {
    return {
      tabsList: [{ name: '默认方向推品' }, { name: '自定义方向推品' }],
      tabsCurrent: 0,
      labelInfo: {
        category: '',
        price: '0-100',
        likeList: [],
        noLikeList: []
      },
      env_version: judgeEnv(),
      shareWord: '',
      shareParagraph: '',
      shareImage: null,
      query: '',
      screener: ''
    }
  },
  computed: {
    ...mapState('user', ['info'])
  },
  mounted() {
    uni.hideShareMenu()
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
    const obj = {
      title,
      path,
      imageUrl,
      promise: this.onShare(title, month, day, path)
    }
    console.log(obj)
    return obj
  },
  methods: {
    //改变tabs
    changeTabs({ index }) {
      this.tabsCurrent = index
    },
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
    async pushPallet() {
      try {
        let params = {
          type: this.tabsCurrent + 1,
          // path: 'pages/goods/detail',
          path: 'pagesA/pallet/index',
          env_version: this.env_version
        }
        if (this.tabsCurrent === 1) {
          if (Number(this.labelInfo.price.split('-')[1]) === 0) {
            uni.showToast({ title: '价格最大值不能为0', icon: 'none' })
            return
          }

          params.custom_category = this.labelInfo.category
          params.custom_price_min = Number(this.labelInfo.price.split('-')[0])
          params.custom_price_max = Number(this.labelInfo.price.split('-')[1])
          params.custom_preference = this.labelInfo.likeList.join(',')
          params.custom_aversion = this.labelInfo.noLikeList.join(',')
        }
        const {
          data: { data, code, message }
        } = await generatePallet(params)
        if (code !== 0) {
          uni.showToast({ title: message, icon: 'none' })
          return
        }
        this.query = data.query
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
        this.$refs.palletPopup.show = true
      } catch (e) {
        console.log(e)
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        })
      }
    },
    //跳转至带货人群标签选择页
    goGoodsLike() {
      this.$refs.likePopup.show = true
    },
    //获取人群标签信息
    getPeopleLabel(labelObj) {
      this.labelInfo = labelObj
    },
    //获取到带货方向的初始值
    passCategory(str) {
      this.labelInfo.category = str
    },
    //字符串转为数组
    strToArray(str, key = ',') {
      return str.split(key)
    }
  }
}
</script>

<style scoped lang="scss">
.pallet-box {
  padding: 24rpx;
}

.direction {
  padding: 4rpx 8rpx;
  color: #4e84ff;
  background: #ecf5ff;
}

.like {
  padding: 4rpx 8rpx;
  color: #45bd0b;
  background: #eefff1;
}

.taboo {
  padding: 4rpx 8rpx;
  color: #ec2d2d;
  background: #ffeaea;
}
</style>
