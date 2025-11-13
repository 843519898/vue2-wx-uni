<template>
  <view class="page-background-F5F5F5">
    <talent v-if="pagePath === '/pages/pages_instool/talent'" ref="talent"></talent>
    <goods v-if="pagePath === '/pages/pages_instool/goods'" ref="goods"></goods>
    <mine v-if="pagePath === '/pages/pages_instool/mine'" ref="mine"></mine>
    <data-page v-if="pagePath === '/pages/pages_instool/data'" ref="data" />
    <back-app></back-app>
    <u-tabbar :value="current" active-color="#FF5110" inactive-color="#999" @change="changeTab">
      <u-tabbar-item v-for="(item, index) in tabbar" :key="index" :text="item.text">
        <template v-if="item.customIcon">
          <u--image slot="active-icon" :src="item.selectedIconPath" width="62rpx" height="62rpx"></u--image>
          <u--image slot="inactive-icon" :src="item.iconPath" width="62rpx" height="62rpx"></u--image>
        </template>
        <div
          v-else
          slot="inactive-icon"
          style="top: -24rpx; width: 155rpx; height: 155rpx; border-radius: 50%"
          class="bg-f flex align-items-center justify-content-center relative"
          @click.stop="showInvitePop"
        >
          <u--image :src="item.iconPath" width="140rpx" height="140rpx"></u--image>
        </div>
      </u-tabbar-item>
    </u-tabbar>
    <invite-pop ref="invitePop" />
  </view>
</template>

<script>
import Talent from './talent'
import Goods from './goods/goods'
import Mine from './mine'
import DataPage from './data/index'
import { find, prop } from 'ramda'
import { mapGetters, mapState } from 'vuex'
import InvitePop from '@/pages_instool/components/invite-popup/invite-pop'
import { INVITEINFO, TABCHANGE } from '@/utils/const/const'
import { FROMINDEX_INSTOOL } from '@/utils/const/from-index'
import { gls } from '@/utils/storage'

let cb = null
export default {
  name: 'Index',
  components: { InvitePop, Mine, Goods, Talent, DataPage },
  data() {
    return {
      current: 0,
      tabbar: [
        {
          path: '/pages/pages_instool/talent',
          text: '达人',
          iconPath: 'https://cdn-static.chanmama.com/sub-module/static-file/f/8/382fb60b6a',
          selectedIconPath: 'https://cdn-static.chanmama.com/sub-module/static-file/4/9/58bc5600d5',
          name: 'talent',
          customIcon: true
        },
        {
          path: '/pages/pages_instool/goods',
          text: '商品',
          iconPath: 'https://cdn-static.chanmama.com/sub-module/static-file/c/1/b55b0dc764',
          selectedIconPath: 'https://cdn-static.chanmama.com/sub-module/static-file/f/d/53bcbfbfe2',
          name: 'goods',
          customIcon: true
        },
        {
          iconPath: 'https://cdn-static.chanmama.com/sub-module/static-file/6/3/f48049f366',
          selectedIconPath: 'https://cdn-static.chanmama.com/sub-module/static-file/6/3/f48049f366',
          customIcon: false
        },
        {
          path: '/pages/pages_instool/data',
          text: '数据',
          iconPath: 'https://cdn-static.chanmama.com/sub-module/static-file/c/8/2d9c386cff',
          selectedIconPath: 'https://cdn-static.chanmama.com/sub-module/static-file/6/2/3632670005',
          name: 'data',
          customIcon: true
        },
        {
          path: '/pages/pages_instool/mine',
          text: '我的',
          iconPath: 'https://cdn-static.chanmama.com/sub-module/static-file/c/b/bfde54b65e',
          selectedIconPath: 'https://cdn-static.chanmama.com/sub-module/static-file/d/5/e65950dbcf',
          name: 'mine',
          customIcon: true
        }
      ],
      inviteInfo: {}
    }
  },
  computed: {
    pagePath() {
      return this.tabbar[this.current].path
    },
    ...mapState('share', [
      'shareFlag',
      'shopShareFunction',
      'normalShareFunction',
      'inviteShareFunction',
      'shopItem'
    ]),
    ...mapGetters('user', ['token', 'info'])
  },
  onLoad() {
    cb = (index) => {
      if (index === 2) {
        this.showInvitePop()
      }
      return index !== 2
    }
    uni.$on(INVITEINFO, (e) => {
      console.log(INVITEINFO, (this.inviteInfo = e))
    })
    uni.$on(TABCHANGE, (e) => {
      this.changeTab(e)
    })
  },
  beforeDestroy() {
    uni.$off(INVITEINFO)
    uni.$off(TABCHANGE)
  },
  onShow() {
    // this.current = 0o
    // #ifdef MP-WEIXIN
    uni.hideHomeButton()
    // #endif
    this.$nextTick(() => {
      const name = this.tabbar |> find((item) => item.path === this.pagePath) |> prop('name')
      this.$refs[name]?.onShowFunction && this.$refs[name].onShowFunction()
    })
  },
  onReachBottom() {
    const name = this.tabbar |> find((item) => item.path === this.pagePath) |> prop('name')
    this.$refs[name]?.loadMore && this.$refs[name].loadMore()
  },
  onPullDownRefresh() {
    const name = this.tabbar |> find((item) => item.path === this.pagePath) |> prop('name')
    this.$refs[name]?.refresh && this.$refs[name].refresh()
  },
  onShareAppMessage(res) {
    console.log('onShareAppMessage')
    if (this.shareFlag === 'normal') {
      return this.normalShareFunction()
    } else if (this.shareFlag === 'shopShare') {
      console.log('shopItem', this.shopItem)
      return this.shopShareFunction(this.shopItem, FROMINDEX_INSTOOL)
    } else if (this.shareFlag === 'invite') {
      return this.inviteShareFunction(
        `pages/index/index?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`,
        this.invitePromise
      )
    }
  },
  methods: {
    async invitePromise() {
      const path = `pages/index/index?invitation_record_id=${this.inviteInfo.invite_id}&author_id=${
        this.inviteInfo.kolInfo.author_id
      }&author_nickname=${this.inviteInfo.kolInfo.nickname}&user_id=${gls('info')?.id ?? ''}&isFlag=${
        gls('isFlag') ? 1 : 0
      }`
      console.log('path', path)
      return {
        title: '叮咚~已为您升级专属选品服务，快来体验吧！',
        imageUrl: this.inviteInfo.fullPath,
        path: path
      }
    },
    changeTab(index) {
      cb(index)
      this.current = index
      uni.pageScrollTo({
        scrollTop: 0,
        duration: 0
      })
      this.$nextTick(() => {
        const name = this.tabbar |> find((item) => item.path === this.pagePath) |> prop('name')
        this.$refs[name]?.onShowFunction && this.$refs[name].onShowFunction()
      })
    },
    showInvitePop() {
      this.$refs.invitePop.onOpen()
    },
    confirmInvite(kolInfo, bindInfo) {
      console.log('confirmInvite', kolInfo, bindInfo)
    }
  }
}
</script>

<style scoped lang="scss">
::v-deep .u-line-1 {
  font-size: 20rpx;
}

::v-deep .u-tabbar {
  .u-tabbar__content {
    box-shadow: 0 -3px 11px rgb(147 147 147 / 15%);
  }

  .u-tabbar__content__circle__button {
    width: 155rpx !important;
    height: 155rpx !important;
  }

  .u-tabbar__content__circle__border {
    top: 0;
  }
}
</style>
