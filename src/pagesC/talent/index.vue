<template>
  <div class="page-index relative">
    <div id="content-wrap" :class="['top']">
      <div :style="{ height: statusBar }"></div>
      <div :style="{ height: customBar }" class="flex align-items-center pl30">
        <img src="@cdn?aa43c42217d4" style="width: 153rpx; height: 64rpx" />
      </div>
    </div>
    <template v-if="talentList.length === 0">
      <div class="flex justify-content-space-between mt70 pl40 pr40">
        <div>
          <div class="c333 fs40 font-weight-600">选择主要创作方向</div>
          <div class="c999 fs24 mt12">不同的创作方向，为你推荐不同的商品</div>
        </div>
        <div
          style="width: 160rpx; height: 64rpx; border: 2rpx solid rgb(153 153 153 / 50%)"
          class="br40 flex align-items-center justify-content-center bg-f"
          @click="getList"
        >
          <img src="@cdn?bed577e87618" style="width: 36rpx; height: 36rpx" />
          <span class="ml8 fs24 font-weight-600 c333">换一批</span>
        </div>
      </div>
      <u-radio-group v-model="value">
        <div class="grid grid-gap-32 grid-template-columns-2 pl40 pt48" style="width: 100%">
          <div
            v-for="(item, index) in list"
            :key="index"
            style="width: 316rpx"
            class="bg-f br48 relative flex flex-direction-column align-items-center justify-content-center pt48 pb48 mb32"
            @click="onClickItem(item)"
          >
            <u-radio
              :name="item.name"
              style="top: 22rpx; right: 22rpx"
              class="absolute"
              active-color="#FF5628"
            ></u-radio>
            <img v-if="item.img" :src="item.img" style="width: 120rpx; height: 120rpx" class="mb20" />
            <span class="fs36 font-weight-600 c333">{{ item.name }}</span>
          </div>
        </div>
      </u-radio-group>
    </template>
    <template v-else>
      <div class="flex justify-content-space-between mt70 pl40 pr40">
        <div>
          <div class="c333 fs40 font-weight-600">关注对标达人</div>
          <div class="c999 fs24 mt12">关注后可获取更精准科学的带货指导</div>
        </div>
        <div
          style="width: 160rpx; height: 64rpx; border: 2rpx solid rgb(153 153 153 / 50%)"
          class="br40 flex align-items-center justify-content-center bg-f"
        >
          <span class="ml8 fs24 font-weight-600 c333" @click="onClickBack">返回上一步</span>
        </div>
      </div>
      <div class="grid grid-gap-32 grid-template-columns-2 pl40 pr40 pt48">
        <div
          v-for="(item, index) in talentList"
          :key="index"
          style="height: 314rpx"
          class="bg-f br48 relative flex flex-direction-column align-items-center justify-content-space-between pt36 pb36"
        >
          <div class="flex flex-direction-column align-items-center">
            <u--image :src="item.avatar" width="88rpx" height="88rpx" radius="50%"></u--image>
            <div class="fs24 c333 mt16 ellipsis-1">{{ item.nickname }}</div>
            <div v-if="item.category_snd" style="background: #f5f5f5" class="br6 fs20 c999 pt6 pb6 pl16 pr16 mt8">
              {{ formatSnd(item.category_snd) }}
            </div>
          </div>
          <div
            v-if="!item.is_subscribe"
            style="width: 120rpx; height: 48rpx; background: #ff5628; border: 2rpx solid rgb(255 86 40 / 33%)"
            class="br46 flex align-items-center justify-content-center cfff fs20 font-weight-600 mt16 flex-shrink-0"
            @click="onSubscribeAuthor(item)"
          >
            关注
          </div>
          <div
            v-else
            style="width: 120rpx; height: 48rpx; border: 2rpx solid rgb(255 86 40 / 33%)"
            class="br46 flex align-items-center justify-content-center cff5628 fs20 font-weight-600 mt16 flex-shrink-0"
            @click="onDelAuthor(item)"
          >
            取消关注
          </div>
        </div>
      </div>
      <div class="flex justify-content-space-between align-items-center pl40 pr40 mt48">
        <span class="cff5628 fs24" @click="onClickOther">找不到合适？点这里</span>
        <div
          style="width: 160rpx; height: 64rpx; border: 2rpx solid rgb(153 153 153 / 50%)"
          class="br40 flex align-items-center justify-content-center bg-f"
          @click="nextClick(false)"
        >
          <img src="@cdn?bed577e87618" style="width: 36rpx; height: 36rpx" />
          <span class="ml8 fs24 font-weight-600 c333">换一批</span>
        </div>
      </div>
    </template>
    <div
      :class="[
        windowHeight < 730 ? 'pb50' : 'pb134',
        'bottom',
        'flex',
        'align-items-center',
        'flex-direction-column'
      ]"
    >
      <div
        v-if="talentList.length === 0"
        style="
          z-index: 10;
          width: 564rpx;
          height: 90rpx;
          background: #ff5628;
          box-shadow: 0 10rpx 40rpx rgb(96 82 255 / 10%);
        "
        class="br16 flex align-items-center justify-content-center cfff fs28 font-weight-600 mb48 relative"
        @click="nextClick(true)"
      >
        下一步
      </div>
      <div
        v-else
        style="
          z-index: 10;
          width: 564rpx;
          height: 90rpx;
          background: #ff5628;
          box-shadow: 0 10rpx 40rpx rgb(96 82 255 / 10%);
        "
        class="br16 flex align-items-center justify-content-center cfff fs28 font-weight-600 mb48"
        @click="onSaveDirection"
      >
        开始带货吧
      </div>
      <div>
        <span class="c999 fs24">我有非常丰富的带货经验，</span>
        <span class="cff5628 fs24 mr8" @click="onGoIndex">直接使用</span>
        <img src="@cdn?3161b9ad9e9c" style="width: 8rpx; height: 16rpx" />
      </div>
      <img
        src="@cdn?6a782a16d1c9"
        style="bottom: 0; left: 0; z-index: 1; width: 280rpx; height: 280rpx"
        class="absolute"
      />
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import { slice } from 'ramda'
import {
  deleteAuthor,
  getAuthorList,
  getDirectionTopList,
  saveDirection,
  setBootComplete,
  subscribeAuthor
} from '../../services/module/see-hot-goods'
import { trackEvent } from '@/common/event'
import { userInfo } from '@/services/module/user'
import store from '@/store'

export default {
  name: 'Index',
  data() {
    return {
      statusBar: Vue.prototype.statusBar + 'px',
      customBar: Vue.prototype.customBar + 'px',
      windowHeight: Vue.prototype.windowHeight,
      value: '',
      list: [],
      pageList: 0,
      page_info: {
        page: 1,
        size: 4
      },
      talentList: [],
      tabList: [
        {
          name: '时尚',
          img: ''
          // img: require('@cdn?1f55269f80b7')
        },
        {
          name: '生活',
          img: ''
          // img: require('@cdn?b1d8afc48ba5')
        },
        {
          name: '测评',
          img: ''
          // img: require('@cdn?a75623f5c657')
        },
        {
          name: '教育培训',
          img: ''
          // img: require('@cdn?a79895ada59b')
        },
        {
          name: '颜值达人',
          img: ''
          // img: require('@cdn?4e03b1b7b0e8')
        },
        {
          name: '美食',
          img: ''
          // img: require('@cdn?fce2085ae429')
        },
        {
          name: '母婴亲子',
          img: ''
          // img: require('@cdn?7bfc32a2a337')
        },
        {
          name: '家居家装',
          img: ''
          // img: require('@cdn?2468ded3eb34')
        },
        {
          name: '科技数码',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '才艺技能',
          img: ''
          // img: require('@cdn?4780ba0ddf6c')
        },
        {
          name: '情感',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '艺术文化',
          img: ''
          // img: require('@cdn?fd1b0298f480')
        },
        {
          name: '美妆',
          img: ''
          // img: require('@cdn?a3e85f7135ad')
        },
        {
          name: '音乐',
          img: ''
          // img: require('@cdn?154ad92a5a6b')
        },
        {
          name: '汽车',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '运动健身',
          img: ''
          // img: require('@cdn?3c4e4c1dd7b3')
        },
        {
          name: '影视娱乐',
          img: ''
          // img: require('@cdn?6191d07371d1')
        },
        {
          name: '旅行',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '游戏',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '剧情搞笑',
          img: ''
          // img: require('@cdn?8aa89fc779a2')
        },
        {
          name: '萌宠',
          img: ''
          // img: require('@cdn?fdfbdea71b09')
        },
        {
          name: '政务',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '财经投资',
          img: ''
          // img: require('@cdn?bd31a9342ea9')
        },
        {
          name: '舞蹈',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '二次元',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '随拍',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '三农',
          img: ''
          // img: require('@cdn?d00d913ae81e')
        },
        {
          name: '明星',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '其他',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '园艺',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '房产',
          img: ''
          // img: require('@cdn?25167c660e5e')
        },
        {
          name: '图文控',
          img: ''
          // img: require('@cdn?25167c660e5e')
        }
      ]
    }
  },
  onLoad() {
    this.getList()
    this.getBootComplete()
  },
  methods: {
    getList() {
      this.value = ''
      const size = 8
      this.list = this.tabList |> slice(this.pageList * size, (this.pageList + 1) * size)
      this.pageList++
      if (this.list.length === 0) {
        this.pageList = 0
        this.getList()
      }
    },
    onClickItem({ name }) {
      this.value = name
    },
    async nextClick(isSaveDirection = true) {
      if (!this.value) {
        uni.showToast({
          title: '请选择主要创作方向',
          icon: 'none'
        })
        return
      }
      uni.showLoading({
        title: '加载中'
      })
      if (isSaveDirection) {
        try {
          const {
            data: { data, errCode, errMsg }
          } = await saveDirection({
            direction: this.value,
            author_id: ''
          })
          if (errCode !== 0) {
            uni.showToast({
              title: errMsg,
              icon: 'none'
            })
          }
        } catch (e) {
          console.log(e)
        }
      } else {
        trackEvent('ColdBootSecondStep', 'Click', 'FindNoFit')
      }
      try {
        const {
          data: { data, errCode, errMsg }
        } = await getDirectionTopList({
          direction: this.value,
          ...this.page_info
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        this.talentList = data?.list
        this.page_info = data?.page_info
        if (data?.page_info?.total_page <= this.page_info.page) {
          this.page_info.page = 1
        } else {
          this.page_info.page++
        }
      } catch (e) {
        console.log(e)
      }
      uni.hideLoading()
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
    },
    async onSubscribeAuthor(item) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await subscribeAuthor({
          author_id: item.author_id
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '关注成功',
          icon: 'none'
        })
        item.is_subscribe = true
      } catch (e) {
        console.log(e)
      }
    },
    async onDelAuthor(item) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await deleteAuthor({
          author_id: item?.author_id
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '取消关注成功',
          icon: 'none'
        })
        item.is_subscribe = false
      } catch (e) {
        console.log(e)
      }
    },
    onClickOther() {
      trackEvent('ColdBootNoFitSearch', 'Click', 'StartSellGoods')
      uni.navigateTo({
        url: '/pagesA/seeHotGoods/add-talent?formPage=talent'
      })
    },
    onGoIndex() {
      if (this.talentList.length === 0) {
        trackEvent('ColdBootFirstStep', 'Click', 'DirectUse')
      } else {
        trackEvent('ColdBootSecondStep', 'Click', 'DirectUse')
      }
      uni.reLaunch({
        url: '/pages/index/index'
      })
    },
    formatSnd(str) {
      if (str.split('-')[1] === '其他') {
        return str
      } else if (str.split('-')[1]) {
        return str.split('-')[1]
      } else {
        return str
      }
    },
    async getUserInfo() {
      try {
        const {
          data: { data, errCode }
        } = await userInfo({}, false, false)
        if (errCode != 0) {
          return
        }
        await store.dispatch('user/updateUserInfo', data)
      } catch (e) {
        console.log(e)
      }
    },
    async getBootComplete() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await setBootComplete()
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.getUserInfo()
      }
    },
    onClickBack() {
      this.talentList = []
      this.page_info = {
        page: 1,
        size: 4
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.page-index {
  height: 100vh;
  background: repeating-linear-gradient(180deg, rgb(255 55 15 / 39.9%) 0%, #f5f5f5 434rpx, #f5f5f5 100%);
}

.bottom {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
}
</style>
