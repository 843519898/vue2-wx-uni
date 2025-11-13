<template>
  <div>
    <div style="position: sticky; top: 0; z-index: 999" class="bg-f pl24 pr24 pt16">
      <div class="br12 pt20 pb20 pl30 pr30 c333 fs24" style="background: #fff8f2">
        <span>您还可以关注</span>
        <span class="fs28 cff5628 ml8 mr8">{{ listNumber }}</span>
        <span>个达人</span>
      </div>
      <div class="pt20">
        <u-search
          v-model="keyword"
          action-text="搜索"
          :height="40"
          :search-icon-size="16"
          search-icon="https://cdn-static.chanmama.com/sub-module/static-file/5/f/f26cb3aeec"
          placeholder="请输入达人昵称/抖音号"
          bg-color="#F9F9F9"
          style="width: 100%"
          @search="search"
          @custom="search"
        />
      </div>
      <div class="relative pr60 mt4">
        <div class="relative" style="top: -4px">
          <u-tabs
            name="cat_name"
            :list="tabList"
            :duration="300"
            :current="current"
            :inactive-style="{ color: '#333' }"
            :active-style="{ color: '#333' }"
            :line-width="20"
            :line-height="4"
            line-color="#ff7752"
            @change="change"
          ></u-tabs>
        </div>
        <div class="absolute" style="right: 0; bottom: 24rpx" @click="onClickTab">
          <img src="@cdn?27693aa634f4" style="width: 36rpx; height: 36rpx" />
        </div>
      </div>
    </div>
    <div class="pl24 pr24 pb24">
      <talent-item
        v-for="(item, index) in talentList"
        :key="index"
        :item="item"
        :index="index"
        :form-page="formPage"
        @ok="onResetList"
      ></talent-item>
      <u-loadmore :margin-top="24" :status="loadStatus" icon-color="#FF7752" @loadmore="onMoreList"></u-loadmore>
    </div>
    <category-popup ref="categoryPopupRef" v-model="current" :options="tabList" @ok="initPage"></category-popup>
    <template v-if="formPage === 'talent'">
      <div style="height: 124rpx"></div>
      <div
        class="bottom flex align-items-center justify-content-center pl24 pr24 pt18 pb18 safe-area-inset-bottom"
      >
        <div
          style="width: 350rpx; height: 90rpx; background: #ff5628; box-shadow: 0 10rpx 40rpx rgb(96 82 255 / 10%)"
          class="br40 flex align-items-center justify-content-center cfff fs28 font-weight-600 mb18"
          @click="onSaveDirection"
        >
          准备开始带货啦
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { getAuthorList, searchAuthor } from '../../services/module/see-hot-goods'
import TalentItem from './components/talent-item'
import { concat } from 'ramda'
import { trackEvent } from '@/common/event'
import CategoryPopup from './components/category-popup'

export default {
  name: 'AddTalent',
  components: { CategoryPopup, TalentItem },
  data() {
    return {
      talentList: [],
      loadStatus: 'loading',
      pageInfo: {
        page: 1,
        size: 10
      },
      keyword: '',
      current: 0,
      listNumber: 0,
      formPage: '',
      tabList: [
        {
          name: '全部'
        },
        {
          name: '颜值达人'
        },
        {
          name: '音乐'
        },
        {
          name: '运动健身'
        },
        {
          name: '财经投资'
        },
        {
          name: '萌宠'
        },
        {
          name: '艺术文化'
        },
        {
          name: '舞蹈'
        },
        {
          name: '美食'
        },
        {
          name: '美妆'
        },
        {
          name: '科技数码'
        },
        {
          name: '生活'
        },
        {
          name: '游戏'
        },
        {
          name: '测评'
        },
        {
          name: '汽车'
        },
        {
          name: '母婴亲子'
        },
        {
          name: '时尚'
        },
        {
          name: '旅行'
        },
        {
          name: '教育培训'
        },
        {
          name: '政务'
        },
        {
          name: '才艺技能'
        },
        {
          name: '情感'
        },
        {
          name: '影视娱乐'
        },
        {
          name: '家居家装'
        },
        {
          name: '园艺'
        },
        {
          name: '剧情搞笑'
        },
        {
          name: '二次元'
        },
        {
          name: '三农'
        }
      ]
    }
  },
  onLoad(option) {
    this.formPage = option.formPage ?? ''
    this.getList()
    this.getAuthor()
  },
  onReachBottom() {
    if (this.loadStatus === 'loading') return
    if (this.pageInfo.page > this.pageInfo.total_page) {
      return
    }
    this.getAuthor()
  },
  methods: {
    async getList() {
      try {
        const {
          data: {
            data: { list = [], subscribe_limit = 30 },
            errCode
          }
        } = await getAuthorList()
        if (!errCode) {
          this.listNumber = subscribe_limit - list.length || 0
        }
      } catch (err) {
        console.log(err)
      } finally {
        this.loading = false
      }
    },
    async getAuthor() {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, errCode, errMsg }
        } = await searchAuthor({
          ...this.pageInfo,
          keyword: this.keyword,
          star_category: this.current === 0 ? '' : this.tabList[this.current]?.name,
          sort: 'volume'
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.talentList = data?.list |> concat(this.talentList)
        this.pageInfo = data?.page_info
      } catch (e) {
        console.log(e)
      } finally {
        if (this.pageInfo.page >= this.pageInfo.total_page) {
          this.loadStatus = 'nomore'
        } else {
          this.loadStatus = 'loadmore'
        }
        this.pageInfo.page++
      }
    },
    search() {
      this.initPage()
    },
    change({ index }) {
      this.current = index
      this.initPage()
    },
    onMoreList() {
      if (this.loadStatus === 'loading') return
      if (this.pageInfo.page > this.pageInfo.total_page) {
        return
      }
      this.getMaterialList()
    },
    initPage() {
      this.talentList = []
      this.pageInfo = {
        page: 1,
        size: 10
      }
      this.getAuthor()
    },
    onClickTab() {
      if (this.$refs.categoryPopupRef.show) {
        this.$refs.categoryPopupRef.onClose()
      } else {
        this.$refs.categoryPopupRef.open()
      }
    },
    changePage() {
      let pages = getCurrentPages()
      const prevPage = pages[pages.length - 2]
      // #ifdef MP-WEIXIN
      prevPage.setData({
        needRefreshPopup: true
      })
      // #endif
    },
    onResetList() {
      this.getList()
      this.changePage()
    },
    async onSaveDirection() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getAuthorList()
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        if (data?.list.length > 0) {
          trackEvent('ColdBootSecondStep', 'Click', 'StartSellGoods')
          uni.reLaunch({
            url: '/pages/index/index?guidePopup=1'
          })
        } else {
          uni.showToast({
            title: '请先关注达人后再进行下一步',
            icon: 'none'
          })
        }
      } catch (e) {
        console.log(e)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.bottom {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1000;
  padding-top: 24rpx;
  background: #fff;
  box-shadow: 0 -6px 22px -10px rgb(147 147 147 / 15%);
}
</style>
