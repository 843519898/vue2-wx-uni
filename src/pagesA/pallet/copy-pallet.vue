<template>
  <div class="min-h-100vh bg-#F5F5F5">
    <div class="bg-img" style="background: linear-gradient(143.08deg, #ff9c81 -14.82%, #ff592b 61.37%)">
      <div class="bg-img h-542 flex items-end">
        <u-navbar
          :border-bottom="false"
          :bg-color="bgGround"
          title="直播货盘"
          :title-style="{ color: titleColor, fontWeight: 500 }"
          :left-icon-color="titleColor"
          title-bold
          placeholder
          :auto-back="true"
          fixed
          @leftClick="onLeftClick"
        >
        </u-navbar>
        <div class="pb-65">
          <pallet-search @search="onSearch" @onBackStatus="onBackStatus"></pallet-search>
        </div>
      </div>
    </div>
    <div class="rounded-t-30 bg-#F5F5F5 relative -top-30 pt-30 pl-24 pr-24">
      <div v-if="!hasSearched" class="text-#111 text-32 font-600 pl-26">
        {{ myAuthorList.length > 0 ? '关注达人' : '查看热门达人的货盘' }}
      </div>
      <talent-card v-for="(item, index) in myAuthorList" :key="index" :item="item"></talent-card>
      <talent-card v-for="(item, index) in hotAuthorList" :key="index" :item="item"></talent-card>
      <u-loadmore
        v-if="myAuthorList.length === 0"
        :margin-bottom="24"
        :status="loadStatus"
        icon-color="#FF5628"
        @loadmore="getHotAuthor"
      ></u-loadmore>
    </div>
  </div>
</template>
<script>
import PalletSearch from './components/pallet-search.vue'
import TalentCard from './components/talent-card.vue'
import { getAuthorList, searchAuthor } from '../../services/module/see-hot-goods'
import { concat } from 'ramda'
import { mapGetters } from 'vuex'

export default {
  components: { TalentCard, PalletSearch },
  data() {
    return {
      myAuthorList: [],
      hotAuthorList: [],
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      },
      loadStatus: 'loading',
      bgGround: 'rgba(255, 255, 255, 0)',
      titleColor: '#FFFFFF',
      searchParams: {},
      hasSearched: false
    }
  },
  computed: {
    ...mapGetters('user', ['token'])
  },
  watch: {
    token: {
      handler(v) {
        if (v) {
          this.initData()
        }
      }
    }
  },
  onLoad() {
    this.initData()
  },
  onReachBottom() {
    if (this.loadStatus === 'loading' || this.pageInfo.page > this.pageInfo.total_page) return
    this.getHotAuthor()
  },
  methods: {
    onLeftClick() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.reLaunch({
          url: '/pages/index/index'
        })
      }
    },
    initData() {
      this.getAuthor()
    },
    async onSearch(params) {
      this.onResetPage()
      this.searchParams = params
      await this.getHotAuthor()
      this.hasSearched = true
    },
    onBackStatus() {
      this.onResetPage()
      this.getAuthor()
    },
    async getAuthor() {
      try {
        const {
          data: { data, errCode }
        } = await getAuthorList({
          with_live_info: '1'
        })
        this.myAuthorList = data?.list ?? []
        if (this.myAuthorList.length === 0) {
          await this.getHotAuthor({ sort: 'gmv' })
        }
      } catch (e) {
        console.log(e)
      }
    },
    async getHotAuthor(params = {}) {
      try {
        this.loadStatus = 'loading'
        const {
          data: { data, errCode }
        } = await searchAuthor({
          ...params,
          keyword: '',
          with_live_info: '1',
          ...this.pageInfo,
          ...this.searchParams
        })
        this.hotAuthorList = data?.list |> concat(this.hotAuthorList)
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
    onResetPage() {
      this.searchParams = {}
      this.myAuthorList = []
      this.hotAuthorList = []
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
    },
    onPageScroll(top) {
      let bgColor = 0
      bgColor += top.scrollTop / 200
      this.bgGround = `rgba(255, 255, 255, ${bgColor})`
      if (top.scrollTop > 20) {
        this.titleColor = '#333333'
      } else {
        this.titleColor = '#FFFFFF'
      }
    }
  }
}
</script>

<style scoped lang="scss">
.bg-img {
  background: url('~@cdn?81941fe93f0b') no-repeat;
  background-size: 100% auto;
}
</style>
