<template>
  <div class="page-index">
    <div
      v-if="authorList.length === 0 && !loadingAuthor"
      style="
        background: linear-gradient(180deg, rgb(255 255 255 / 0%) 0%, rgb(245 245 245 / 100%) 100%);
        border-radius: 0 0 24rpx 24rpx;
      "
    >
      <div class="flex flex-direction-column justify-content-center align-items-center pt30 mt150 pb100">
        <img src="@cdn?2efc0ddb425f" style="width: 128rpx; height: 128rpx" />
        <span class="c666 fs24 mt8">快去关注你的对标达人</span>
        <span class="c999 fs20 mt20">小蝉同学为你盯住TA，让你不错过任一条爆品动态</span>
        <div
          style="width: 220rpx; height: 60rpx; background: #ff5628"
          class="flex align-items-center justify-content-center br50 mt24"
          @click="onClickAdd"
        >
          <img src="@cdn?9fcd44feb4e9" style="width: 20rpx; height: 20rpx" />
          <span class="ml12 cfff fs24 font-weight-500">点击添加</span>
        </div>
      </div>
    </div>
    <div
      v-else
      style="
        background: linear-gradient(180deg, rgb(255 255 255 / 0%) 0%, rgb(255 255 255 / 100%) 100%);
        border-radius: 0 0 24rpx 24rpx;
      "
      class="pb42 mt8"
    >
      <div class="pl24 pr24 relative">
        <div class="flex justify-content-space-between align-items-center mt24 mb22" style="height: 52rpx">
          <div
            v-if="current !== -1"
            style="border: 2rpx solid #d1d1d1"
            class="pt10 pb10 pl16 pr16 br36"
            @click="onClickAll"
          >
            <div class="flex align-items-center">
              <img src="@cdn?b02343a884c2" alt="" style="width: 8rpx; height: 16rpx" class="mr8" />
              <span class="font-weight-500 c333 fs20">返回</span>
            </div>
          </div>
          <div v-else class="flex align-items-center">
            <span class="fs32 font-weight-600 mr16">对标达人</span>
            <span class="c999 fs24">点击头像看TA的带货简报</span>
          </div>
          <template v-if="token">
            <div v-if="current === -1" class="manage-box flex align-items-center" @click="goTalentManage">
              <span class="fs20 c666">管理</span>
            </div>
            <div
              v-else
              class="manage-box flex align-items-center"
              @click="
                onClickBoom({
                  author_id: authorList[current].author_id,
                  nickname: authorList[current].author_name,
                  sales_num: authorList[current].sales_num
                })
              "
            >
              <span class="fs20 c666">对TA的设置</span>
            </div>
          </template>
        </div>
        <scroll-view scroll-x :scroll-left="scrollLeft + 'rpx'" scroll-with-animation style="width: 100%">
          <div class="flex p2">
            <div
              v-for="(item, index) in authorList"
              :key="index"
              :class="[
                current === index ? 'border-active' : 'border-item',
                'mr12',
                'text-align-center',
                'flex-shrink-0',
                'relative'
              ]"
              @click="onClickItem(item, index)"
            >
              <div class="relative pt20">
                <img :src="item.avatar" :style="{ borderRadius: '50%', width: '80rpx', height: '80rpx' }" />
                <div v-if="item.show_red_dot" class="absolute" style="top: -6rpx; right: 30rpx">
                  <img src="@cdn?2d41ef655431" style="width: 12rpx; height: 12rpx" />
                </div>
                <div
                  v-if="item.is_expired"
                  class="absolute flex align-items-center justify-content-center"
                  style="top: 0; right: 0; bottom: 0; left: 0"
                >
                  <img src="@cdn?73fbe95ba70e" style="width: 104rpx; height: 104rpx" />
                </div>
              </div>
              <div
                v-if="item.platform_id === 'default' || item.room_status === 2"
                class="absolute cfff fs16 br10 flex align-items-center justify-content-center"
                style="top: 0; left: 0; z-index: 10; width: 64rpx; height: 32rpx; background: #ff0092"
              >
                {{ item.platform_id === 'default' ? '样例' : '直播中' }}
              </div>
              <div class="fs20 c333 ellipsis-1">{{ item.author_name }}</div>
            </div>
            <div
              v-if="current === -1 && authorList.length < subscribe_limit"
              class="border-item mr12 flex flex-direction-column align-items-center flex-shrink-0 relative"
              @click="onClickAdd"
            >
              <div
                style="width: 80rpx; height: 80rpx; background: #ebedf0"
                class="br40 flex align-items-center justify-content-center mt20"
              >
                <img src="@cdn?8afa293628ce" style="width: 24rpx; height: 24rpx" />
              </div>
              <div class="fs20 c333 mt12">关注更多</div>
            </div>
          </div>
        </scroll-view>
        <div
          v-if="isComputedShowDesc"
          class="absolute top-260 w-414 left-200 bg-gradient-to-b from-[#FF6B40] to-[#FF9C72] z-1 rounded-12 pt-18 pl-24 pr-24 pb-24 box-sizing-border-box"
        >
          <img src="@cdn?2549986faa8b" class="w-28 h-16 absolute -top-12 left-192" />
          <div class="cfff font-weight-500 fs-22">添加对标达人，实时关注TA的爆品动态、 每日带货风向</div>
          <div class="flex justify-content-space-between align-items-center mt-12 nowrap">
            <span class="cfff fs-20" @click="onCloseTalent">我知道了</span>
            <div>
              <u-button
                type="primary"
                color="#ffffff"
                shape="circle"
                :custom-style="{
                  width: '120rpx',
                  height: '48rpx',
                  color: '#FF5628',
                  fontSize: '20rpx'
                }"
                @click="() => onClickAdd(true)"
                >立即添加
              </u-button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="authorList.length !== 0">
      <div
        class="c333 fs30 font-weight-600 mt40 mb24 ml24 flex justify-content-space-between align-items-center nowrap pr24"
      >
        <div class="flex-center">
          <template v-if="!token"> 帮你盯达人，盯TA的爆品动态 </template>
          <template v-else-if="current === -1"
            >TA们的爆品动态
            <img
              src="@cdn?d5dbcd19fdb2"
              style="width: 32rpx; height: 32rpx"
              class="ml10"
              @click="onClickPageDesc"
            />
          </template>
          <!--        <div v-else class="flex-1 flex-shrink-0">-->
          <!--          <span class="fs36">{{ formatText(authorList[current].author_name) }}</span>-->
          <!--          <span>的爆品动态</span>-->
          <!--        </div>-->
          <div v-else class="flex-center">
            <span class="fs30 font-weight-600 c333"
              ><span class="cff5628">{{ formatText(authorList[current].author_name) }}</span> 的每{{
                dateCurrent === 0 ? '日' : '周'
              }}带货简报</span
            >
            <img
              src="@cdn?d5dbcd19fdb2"
              style="width: 32rpx; height: 32rpx"
              class="ml10"
              @click="onClickTalentDesc"
            />
          </div>
        </div>
        <div style="width: 216rpx; height: 56rpx" class="flex-shrink-0">
          <u-subsection
            v-if="current !== -1"
            :list="dateTypeList"
            :current="dateCurrent"
            bg-color="#ECEDEE"
            active-color="#333333"
            @change="onChangeDate"
          ></u-subsection>
        </div>
      </div>
      <div v-if="startDate === lastNDay(2)[0] && loadingGoods === 'loading'" class="flex justify-content-center">
        <img src="@cdn?d4fd17f38179" style="width: 300rpx; height: 300rpx" />
      </div>
      <div v-if="goodsList.length === 0 && loadingGoods !== 'loading'" class="pl24 pr24">
        <div class="bg-f br24 pl80 pr80 pt48 pb60">
          <div class="flex border-bottom-1 pb48">
            <img src="@cdn?6b53d62ec20a" style="width: 128rpx; height: 128rpx" class="flex-shrink-0" />
            <div class="ml24">
              <div class="fs28 font-weight-600 c333">
                暂未发现TA的{{ current === -1 ? '爆品动态' : '动态简报' }}
              </div>
              <div class="c999 fs20 mt16">
                直播数据于完播后实时更新<br />
                短视频数据于次日0时统一更新
              </div>
            </div>
          </div>
          <div class="mt48 flex align-items-center flex-direction-column">
            <div class="c999 fs24">不想错过动态？</div>
            <div
              class="cfff fs28 font-weight-500 flex align-items-center justify-content-center br36 mt16"
              style="
                width: 260rpx;
                height: 72rpx;
                background: #ff5628;
                box-shadow: 0rpx 10rpx 40rpx rgb(96 82 255 / 10%);
              "
              @click="openFocus"
            >
              开启盯爆品通知
            </div>
          </div>
        </div>
      </div>
      <div v-if="current === -1">
        <div v-for="(item, key) in goodsList" :key="key">
          <div class="fs24 c666 mb24 pl24">{{ formatDate(item.key) }}</div>
          <hot-goods-item
            v-for="(i, index) in item.value"
            :key="index"
            :item="i"
            :room-status="roomStatus"
            @onClickBoom="onClickBoom"
            @onClickAvatar="onClickAvatar"
            @itemClickDetail="itemClickDetail"
          ></hot-goods-item>
        </div>
      </div>
      <div v-else>
        <div v-for="(item, key) in goodsList" :key="key">
          <div class="fs24 c666 text-align-center mb24">{{ formatYearsDate(item, key) }}</div>
          <hot-talent-item
            :item="item"
            :index="key"
            :author_id="authorList[current].author_id"
            :date-current="dateCurrent"
          ></hot-talent-item>
        </div>
      </div>
      <u-loadmore
        v-if="showLoadingLoadMore"
        :margin-top="24"
        :status="loadingGoods"
        icon-color="#FF7752"
        @loadmore="getMoreList"
      ></u-loadmore>
    </div>
    <div v-if="!token" class="bottom-login-tips flex align-items-center justify-content-space-between pl24">
      <div class="cfff fs28 ml6">扒对标直播间累了，来体验下盯爆品</div>
      <div class="login-btn flex justify-content-center align-items-center mr24 mt16 mb16" @click="gotoLogin">
        <div class="font-weight-600 cfff fs24 cfff">登录</div>
      </div>
    </div>
    <code-image-popup ref="codeImagePopupRef" />
    <boom-action-popup ref="boomActionPopupRef" @onResetPage="onResetPage" />
    <text-desc-popup ref="textDescPopupRef" />
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import HotGoodsItem from './hot-goods-item'
import {
  getAuthorDynamicReport,
  getAuthorList,
  getDefaultAuthorList,
  reSubscribeAuthor,
  subscribeAuthorList
} from '@/services/module/see-hot-goods'
import { lastNDay, todayday, yesterday } from '@/utils/date'
import { concat, filter, insert, join, pluck, split } from 'ramda'
import { formatTime } from '@/utils/tools'
import HotTalentItem from './hot-talent-item'
import BoomActionPopup from './boom-action-popup'
import { reportWxEvent, trackEvent } from '@/common/event'
import TextDescPopup from './text-desc-popup.vue'
import CodeImagePopup from './code-image-popup.vue'
import { gls, sls } from '@/utils/storage'

export default {
  name: 'HomeHotGoods',
  components: { CodeImagePopup, TextDescPopup, BoomActionPopup, HotTalentItem, HotGoodsItem },
  props: {
    author_id: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      authorList: [],
      roomStatus: [],
      goodsList: [],
      current: -1,
      loadingGoods: 'loadmore',
      loadingAuthor: false,
      startDate: lastNDay(2, true)[0],
      dateTypeList: ['每日', '每周'],
      dateCurrent: 0,
      end_date: lastNDay(-1, true)[0],
      scrollLeft: 0,
      isShowAddTalentNewUser: false,
      subscribe_limit: 30
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    showLoadingLoadMore() {
      if (this.current === -1) {
        return this.startDate !== lastNDay(2, true)[0]
      } else {
        return this.end_date !== lastNDay(-1, true)[0]
      }
    },
    isComputedShowDesc() {
      return this.isShowAddTalentNewUser && this.authorList[0]?.platform_id === 'default'
    }
  },
  mounted() {
    this.getAuthorList()
    this.getApiList()
    if (!gls('isDingTalentNewUser')) {
      this.isShowAddTalentNewUser = true
      sls('isDingTalentNewUser', true)
    }
    reportWxEvent('home_click_focusexplosiveproducts')
  },
  methods: {
    lastNDay,
    itemClickDetail() {
      this.$emit('itemClickDetail')
    },
    getMoreList() {
      if (this.loadingGoods === 'nomore' || !this.token) {
        return
      }
      if (this.current === -1) {
        this.getApiList()
      } else {
        this.getPeisonDetail()
      }
    },
    async getAuthorList() {
      try {
        this.loadingAuthor = true
        const {
          data: { data, errCode, errMsg }
        } = this.token ? await getAuthorList() : await getDefaultAuthorList()
        this.authorList = data?.list
        this.subscribe_limit = data?.subscribe_limit ?? 30
        this.authorList.some((i, index) => {
          if (i.author_id == this.author_id) {
            this.onClickItem(i, index, false)
          }
        })
        this.roomStatus = data?.list |> filter((n) => n.room_status === 2) |> pluck('author_id')
        console.log(this.roomStatus)
      } catch (e) {
        console.log(e)
      } finally {
        this.loadingAuthor = false
      }
    },
    async getApiList() {
      try {
        this.loadingGoods = 'loading'
        const {
          data: { data, errCode, errMsg }
        } = await subscribeAuthorList({
          authorIds: this.authorList[this.current]?.author_id ?? '',
          startDate: this.startDate |> split('-') |> join(''),
          daySize: 2
        })
        let keyList = []
        for (let key in data) {
          keyList.push(key)
        }
        if (keyList.length < 3) {
          this.loadingGoods = 'nomore'
        } else {
          this.loadingGoods = 'loadmore'
        }
        keyList.sort(function (key1, key2) {
          return key2 - key1
        })
        for (let i = 0; i < keyList.length; i++) {
          this.goodsList.push({
            key: keyList[i],
            value: data[keyList[i]]
          })
        }
      } catch (e) {
        console.log(e)
      } finally {
        let date = this.changeDate(this.goodsList[this.goodsList.length - 1]?.key)
        let curDate = new Date(date)
        curDate.setDate(curDate.getDate() - 3)
        this.startDate = formatTime(curDate, 'YYYY-MM-DD')
      }
    },
    async getPeisonDetail() {
      try {
        this.loadingGoods = 'loading'
        const {
          data: { data, errCode, errMsg }
        } = await getAuthorDynamicReport({
          author_id: this.authorList[this.current]?.author_id ?? '',
          end_date: this.end_date,
          report_type: this.dateCurrent === 0 ? 'day' : 'week'
        })
        if (data.length === 0) {
          this.loadingGoods = 'nomore'
        } else {
          this.loadingGoods = 'loadmore'
        }
        this.goodsList = data |> concat(this.goodsList)
        this.end_date = data[data.length - 1]?.start_date
      } catch (e) {
        console.log(e)
      }
    },
    async onClickItem(item, index, noLoading = true) {
      if (this.current === index) return
      if (this.loadingGoods === 'loading' && noLoading) return
      if (!this.token) {
        return
      }
      this.scrollLeft = 156 * (index - 2)
      try {
        await reSubscribeAuthor({
          author_id: item.author_id - 0
        })
        if (item.is_expired) {
          item.is_expired = false
        }
      } catch (e) {
        console.log(e)
      }
      item.show_red_dot = false
      this.current = index
      this.resetPage()
      await this.getPeisonDetail()
      trackEvent('FocusExplosiveProducts', 'Click', 'HeadPortrait')
      reportWxEvent('focusexplosiveproducts_click_headportrait')
    },
    resetPage() {
      this.startDate = lastNDay(2, true)[0]
      this.end_date = lastNDay(-1, true)[0]
      this.goodsList = []
    },
    gotoLogin() {
      if (!this.token) {
        this.$emit('goLogin')
        // uni.navigateTo({
        //   url: '/pagesA/common/login/index'
        // })
      }
    },
    openFocus() {
      uni.navigateTo({
        url: '/pagesA/singleBlasting/index'
      })
    },
    goTalentManage() {
      trackEvent('FocusExplosiveProducts', 'Click', 'Settings')
      reportWxEvent('focusexplosiveproducts_click_settings')
      uni.navigateTo({
        url: '/pagesA/seeHotGoods/talent-new-manage'
      })
    },
    onClickAdd(show) {
      if (show) {
        trackEvent('BenchmarkingNewUserBubbleGuidance', 'Click', 'ViewNow')
        reportWxEvent('benchmarkingnewuserbubbleguidance_click_viewnow')
      } else {
        trackEvent('FocusExplosiveProducts', 'Click', 'FollowMore')
        reportWxEvent('focusexplosiveproducts_click_followmore')
      }
      this.isShowAddTalentNewUser = false
      if (!this.token) {
        this.$emit('goLogin')
        // uni.navigateTo({
        //   url: '/pagesA/common/login/index'
        // })
        return
      }
      if (this.authorList.length >= this.subscribe_limit) {
        this.$refs.codeImagePopupRef.onOpen({
          title: '关注更多',
          url: require('@cdn?8870477978c6'),
          confirmText: '我知道了',
          content: '扫一扫二维码，获取更多关注达人数'
        })
        return
      }
      uni.navigateTo({
        url: '/pagesA/seeHotGoods/add-talent'
      })
    },
    formatDate(date) {
      if ((todayday()[0] |> split('-') |> join('')) == date) {
        return formatTime(new Date(), 'HH:mm') + ' 更新'
      } else if ((yesterday()[0] |> split('-') |> join('')) == date) {
        return '昨天'
      } else {
        return this.changeDate(date)
      }
    },
    changeDate(date) {
      return date ?? '' |> split('') |> insert(4, '-') |> insert(7, '-') |> join('')
    },
    formatText(str) {
      if (str.length > 6) {
        return str.slice(0, 6) + '...'
      }
      return str
    },
    onClickAll(needLogin = true) {
      if (!this.token && needLogin) {
        uni.navigateTo({
          url: '/pagesA/common/login/index'
        })
        return
      }
      this.current = -1
      this.resetPage()
      this.getApiList()
    },
    onClickDesc() {
      this.$refs.textDescPopupRef.onOpen({
        title: '数据说明',
        content: `正在为你努力更新「刚关注的达人数据」...

1、初始化仅更新TA的30天内历史爆品动态
2、TA今日的直播销售数据于完播后实时更新
3、TA今日的视频销售数据于次日0时统一更新
4、商品销售数据均为预估数据`,
        confirmText: '知道了'
      })
    },
    onClickPageDesc() {
      this.$refs.textDescPopupRef.onOpen({
        title: '数据说明',
        content: `1、爆品销售数据均为预估数据
2、爆品：指该达人当日某一商品销量达到100，则为爆品。（可对每个达人自主调整爆品阈值，操作路径：点击【头像】--》点击【TA的设置】）
3、爆品动态更新频率：今日的直播销售数据于完播后实时更新，今日的视频销售数据于次日0时统一更新。历史爆品动态仅可查看30天内数据
4、新品首播：近30日内发现该商品第一次直播上架
5、返场n次：近30日内发现该商品第n-1次直播上架`,
        confirmText: '知道了'
      })
    },
    onClickTalentDesc() {
      uni.showModal({
        title: '数据说明',
        content: '仅统计直播和短视频的销售数据。',
        confirmColor: '#ff7752',
        showCancel: false,
        confirmText: '知道了',
        success(res) {}
      })
    },
    onChangeDate(val) {
      this.dateCurrent = val
      this.resetPage()
      this.getPeisonDetail()
      trackEvent('FocusExplosiveProductsBulletin', 'Click', 'EveryweekDay')
      reportWxEvent('focusexplosiveproductsbulletin_click_everyweekday')
    },
    onClickBoom({ author_id, nickname, sales_num }) {
      this.$refs.boomActionPopupRef?.onOpen(author_id, nickname, sales_num)
    },
    onResetPage() {
      this.resetPage()
      this.getAuthorList()
      if (this.current === -1) {
        this.getApiList()
      } else {
        this.getPeisonDetail()
      }
    },
    formatYearsDate({ start_date }, key) {
      if (key === 0) {
        return ''
      } else if (formatTime(start_date, 'YYYY') === formatTime(this.goodsList[key].start_date, 'YYYY')) {
        return ''
      } else {
        formatTime(start_date, 'YYYY')
      }
    },
    onClickAvatar({ author_id }) {
      this.authorList.some((i, index) => {
        if (i.author_id == author_id) {
          this.onClickItem(i, index)
        }
      })
    },
    onCloseTalent() {
      trackEvent('BenchmarkingNewUserBubbleGuidance', 'Click', 'Nexttime')
      reportWxEvent('benchmarkingnewuserbubbleguidance_click_nexttime')
      this.isShowAddTalentNewUser = false
    }
  }
}
</script>

<style lang="scss" scoped>
.number-bg {
  width: 100%;
  height: 180rpx;
  background: url('~@cdn?db67d4748937') no-repeat;
  background-size: 100% 100%;
}

.bottom-login-tips {
  position: fixed;
  right: 24rpx;
  bottom: calc(env(safe-area-inset-bottom) + 120rpx);
  left: 24rpx;
  height: 96rpx;
  background: rgb(51 51 51 / 70%);
  border-radius: 16rpx;

  .login-btn {
    width: 88rpx;
    height: 48rpx;
    background: #ff5628;
    border-radius: 33rpx;
  }
}

.border-item {
  width: 140rpx;
  height: 160rpx;
  border: 1rpx solid #ebedf0;
  border-radius: 10rpx;
}

.border-active {
  width: 140rpx;
  height: 160rpx;
  border: 1rpx solid #fff;
  border-radius: 10rpx;
  box-shadow: 0 0 0 2rpx #ff5628;
}

.manage-box {
  display: flex;
  height: 40rpx;
  padding: 0 16rpx;
  background: #ebedf0;
  border-radius: 72rpx;
  justify-content: center;
  align-items: center;
}
</style>
