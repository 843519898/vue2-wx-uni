<template>
  <div class="relative -mt-34">
    <div class="mx-20 relative z-99 rounded-24 bg-white pt-30 pb-20">
      <div class="grid grid-cols-[1fr_1fr_1fr_1fr_1fr] grid-gap-y-30">
        <div v-for="(item, i) in commonList" :key="i" class="flex-center-col relative" @click="onClickList(item)">
          <img v-if="item.extImg" :src="item.extImg" class="absolute right-[-14px] top-[-2px] w-54 h-32" />
          <div class="w-84 h-84 flex-center">
            <img :src="item.image" class="w-52 h-52" :style="item.imageStyle" />
          </div>
          <span class="text-#111 text-24 mt10">{{ item.name }}</span>
        </div>
      </div>
      <swiper class="h-120 mt-30" circular @change="onChangeAction">
        <swiper-item v-for="(list, i) in actionList" :key="i">
          <div class="grid grid-cols-[1fr_1fr_1fr_1fr_1fr] grid-gap-y-30">
            <div
              v-for="(item, index) in list"
              :key="index"
              class="flex-center-col relative"
              @click="onClickList(item)"
            >
              <img v-if="item.extImg" :src="item.extImg" class="absolute right-[-14px] top-[-2px] w-54 h-32" />
              <img
                v-if="item.newIcon"
                class="absolute right-22 -top-1 w-44 h-22 z-1 animate-head-shake animate-duration-2500"
                style="animation-iteration-count: infinite"
                src="@cdn?23a3f2004ef7"
                alt=""
              />
              <img
                v-if="item.batchIcon"
                class="absolute right-22 -top-1 w-44 h-22 z-1 animate-head-shake animate-duration-2500"
                style="animation-iteration-count: infinite"
                src="@cdn?411b62b661db"
                alt=""
              />
              <div class="w-52 h-52 flex-center">
                <img :src="item.image" class="w-52 h-52" :style="item.imageStyle" />
              </div>
              <span class="text-#111 text-24 mt-10 nowrap">{{ item.name }}</span>
            </div>
          </div>
        </swiper-item>
      </swiper>
      <div v-if="isRelease" class="flex justify-center items-center">
        <div
          v-for="(item, index) in actionList.length"
          :key="index"
          :class="[
            'h-8 mr-6 mr-6 flex-shrink-0',
            currentAction === index ? 'w-24 rounded-24 bg-#FF5628' : 'w-8 rounded-50% bg-#E1E1E1 '
          ]"
        ></div>
      </div>
    </div>
    <template>
      <div v-if="activityList.length < 4" class="mt-25 px-20 flex box-border justify-between w-full gap-18">
        <div
          v-for="(item, index) in activityList"
          :key="index"
          :style="{
            width:
              item.image_type == 1
                ? '100%'
                : item.image_type == 2
                ? `calc(50% - ${((activityList.length - 1) * 18) / activityList.length}rpx)`
                : `calc(25% - ${((activityList.length - 1) * 18) / activityList.length}rpx)`
          }"
          class="h-200 flex-center overflow-hidden rounded-16 box-border flex-shrink-0"
          @click="onClickItem(item)"
        >
          <img :src="item.martet_img" class="w-full h-full rounded-16" />
        </div>
      </div>
      <div v-else class="mt-25 mr-20 relative h-150">
        <div class="absolute left-0 right-0 top-0 bottom-0 overflow-x-auto gap-16 flex box-border pl-20">
          <div
            v-for="(item, index) in activityList"
            :key="index"
            class="h-150 w-150 flex-center overflow-hidden rounded-16 box-border flex-shrink-0"
            @click="onClickItem(item)"
          >
            <img :src="item.martet_img" class="w-full h-full rounded-16" />
          </div>
        </div>
      </div>
    </template>

    <div
      v-if="showPopup.isSelectGoods"
      class="absolute -top-170 w-428 left-16 bg-gradient-to-b from-[#FF6B40] to-[#FF9C72] z-9999 rounded-12 pt-18 pl-24 pr-24 pb-24 box-sizing-border-box"
    >
      <img src="@cdn?a7a88e47b7eb" class="w-28 h-16 absolute -bottom-12 left-192" />
      <div class="cfff font-weight-500 fs-22">全网领先的高佣商品库，选品比佣尽在蝉选</div>
      <div class="flex justify-content-space-between align-items-center mt-18 nowrap">
        <span class="cfff fs-20" @click="onClosePopup('isSelectGoods')">我知道了</span>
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
            @click="() => onClickAdd('/pagesA/selectGoods/index')"
            >立即查看
          </u-button>
        </div>
      </div>
    </div>
    <div
      v-if="showPopup.isNoMoneyTools"
      class="absolute -top-156 w-288 right-224 bg-gradient-to-b from-[#FF6B40] to-[#FF9C72] z-999 rounded-l-12 rounded-tr-12 pt-18 pl-24 pr-24 pb-24 box-sizing-border-box"
    >
      <img src="@cdn?4c0ab1dbe73b" class="w-28 h-16 absolute -bottom-12 right-0" />
      <div class="cfff font-weight-500 fs-22">丰富的免费无广的创作工具</div>
      <div class="flex justify-content-space-between align-items-center mt-18 nowrap">
        <span class="cfff fs-20" @click="onClosePopup('isNoMoneyTools')">我知道了</span>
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
            @click="() => onClickAdd('/pages_video_tools/tools/index')"
            >立即查看
          </u-button>
        </div>
      </div>
    </div>
    <div
      v-if="showPopup.isAddDirection"
      class="absolute top-545 w-428 right-44 bg-gradient-to-b from-[#FF6B40] to-[#FF9C72] z-999 rounded-l-12 rounded-tr-12 pt-18 pl-24 pr-24 pb-24 box-sizing-border-box"
    >
      <img src="@cdn?4c0ab1dbe73b" class="w-28 h-16 absolute -bottom-12 right-0" />
      <div class="cfff font-weight-500 fs-22">添加货盘，自定义专属选品策略，快速选品</div>
      <div class="flex justify-content-space-between align-items-center mt-18 nowrap">
        <span class="cfff fs-20" @click="onClosePopup('isAddDirection')">我知道了</span>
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
            @click="() => onClickAdd('/pagesA/myDirection/myDirection')"
            >立即添加
          </u-button>
        </div>
      </div>
    </div>
    <EarningsBox />
  </div>
</template>
<script>
import { reportWxEvent, trackEvent } from '@/common/event'
import { cmmRoutes } from '@/routes'
import { getMainMiniActivity } from '@/services/module/advertisement'
import { FROM_INDEX_COLUMN } from '@/utils/const/from-index.js'
import { isRelease } from '@/utils/env'
import { ResourceLocationAction } from '@/utils/source-point/action'
import { SOURCE_POINT_HOME_SOURCE_BANNER } from '@/utils/source-point/const'
import { gls, myCache } from '@/utils/storage'
import {
  currentPageRoute,
  getAppInlineH5Url,
  getQueryVariable,
  goToolCxMiniPage,
  lastPageRoute,
  setUrlParams,
  throttle
} from '@/utils/tools'
import { contains, pluck, splitEvery } from 'ramda'
import { mapGetters, mapState } from 'vuex'
import EarningsBox from './earnings-box.vue'

export default {
  name: 'ZoneAction',
  components: {
    EarningsBox
  },
  props: {
    result: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      isRelease,
      currentAction: 0,
      activityList: [],
      imageTypeMap: new Map([
        [1, 100],
        [2, 50],
        [3, 25]
      ]),
      showPopup: {
        isSelectGoods: false,
        isAddDirection: false,
        isNoMoneyTools: false
      },
      commonList: [
        {
          name: '爆品榜',
          image: require('@cdn?87b65852d53a'),
          imageStyle: 'height:84rpx;width:84rpx',
          onClick: () => {
            uni.navigateTo({ url: '/pagesC/hotCake/index' })
          },
          weText: 'homevajrazone_click_explosivegoodsleaderboard',
          eventText: 'ExplosiveGoodsLeaderboard'
        },
        {
          name: '选品库',
          image: require('@cdn?6507819c50f3'),
          imageStyle: 'height:84rpx;width:84rpx',
          onClick: () => {
            uni.navigateTo({ url: '/pagesC/selectGoods/index' })
          },
          weText: 'homevajrazone_click_selectionlibrary',
          eventText: 'Selectionlibrary'
        },
        isRelease
          ? {
              name: '直播切片',
              image: require('@cdn?df0205eec05d'),
              imageStyle: 'height:84rpx;width:84rpx',
              onClick: () => {
                uni.navigateTo({ url: '/pagesA/qiepian/index' })
              },
              weText: 'homevajrazone_click_directslice',
              eventText: 'Directslice'
            }
          : {
              name: '0元陪跑',
              image: require('@cdn?df0205eec05d'),
              imageStyle: 'height:84rpx;width:84rpx',
              onClick: () => {
                cmmRoutes.nav2_goods_commontMore({ url: 'https://mp.weixin.qq.com/s/NUmKRBiicZVpIv4QjqYzeg' })
              }
            },
        ...[
          {
            name: '盯对标',
            image: require('@cdn?8727fe4ba93af'),
            imageStyle: 'height:84rpx;width:84rpx',
            onClick: () => {
              uni.navigateTo({
                url: '/pagesB/ding/index'
              })
            },
            weText: '',
            eventText: ''
          }
        ],

        {
          name: '橱窗升佣',
          image: require('@cdn?3f7616d289d7'),
          imageStyle: 'height:84rpx;width:84rpx',
          onClick: () => {
            if (!this.token) {
              this.$emit('goLogin')
              return
            }
            uni.navigateTo({ url: '/pagesA/displayWindow/newIndex?isAllSelectGoods=true' })
          }
        }
      ],
      actionList: (() => {
        const commonList = []

        const listOne = [
          ...commonList,
          {
            name: '去水印',
            image: require('@cdn?7021362c932b'),
            onClick: () => {
              uni.navigateToMiniProgram({
                appId: 'wx356ebceeaabf57ec',
                path: `package-tools/watermark/index`,
                envVersion: require('@/../get-version-env')(),
                extraData: {
                  formCxWxapp: {
                    cx_token: this.token ?? '',
                    user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
                  }
                }
              })
            },
            weText: 'homevajrazone_click_removewatermark',
            eventText: 'Removewatermark'
          },
          {
            name: '文案提取',
            image: require('@cdn?7d5ad082fc6c'),
            onClick: () => {
              goToolCxMiniPage('package-tools/copywriting/index')
            },
            weText: 'homevajrazone_click_copyextraction',
            eventText: 'Copyextraction'
          },
          {
            name: 'AI文案',
            image: require('@cdn?005bf01d4c80'),
            onClick: () => {
              goToolCxMiniPage('package-tools/text-generate/index')
            }
          },
          {
            name: '爆单提醒',
            image: require('@cdn?6e44b4774c73'),
            onClick: () => {
              uni.navigateTo({ url: '/pagesA/singleBlasting/index' })
            },
            weText: 'homevajrazone_click_burstorderreminder',
            eventText: 'Burstorderreminder'
          },
          {
            name: '更多工具',
            image: require('@cdn?a74dfc4c873b'),
            onClick: () => {
              uni.navigateTo({ url: '/pages_video_tools/tools/index' })
            }
          },
          {
            name: '批量查高佣',
            image: require('@cdn?5ab79cda24cc'),
            newIcon: false,
            onClick: () => {
              uni.navigateTo({
                url: `/pagesB/highCommissionBatchSearch/index`
              })
            },
            weText: 'homevajrazone_click_copyextraction',
            eventText: 'Copyextraction'
          },
          {
            name: '积分中心',
            image: require('@cdn?522730aea1c8'),
            onClick: () => {
              uni.navigateTo({ url: '/pages_points/points-center' })
            },
            weText: 'homevajrazone_click_pointsCenter',
            eventText: 'pointsCenter'
          },
          {
            name: '视频检测',
            image: require('@cdn?7231edeb7f6b'),
            newIcon: false,
            onClick: () => {
              uni.navigateTo({
                url: `/pages_video_tools/duplication_detection/index`
              })
            }
          },
          {
            name: '收益分析',
            image: require('@cdn?c2f8e646b1c8'),
            onClick: () => {
              // if (!this.token) {
              //   this.$emit('goLogin')
              //   return
              // }
              uni.switchTab({ url: '/pages/order/index' })
            }
          },
          {
            name: 'ROI保本计算器',
            image: require('@cdn?3c87af071890'),
            onClick: () => {
              uni.navigateTo({
                url: `/pages_video_tools/tools/calculateRoi`
              })
            }
          },
          {
            name: '账号估值',
            image: require('@cdn?ec68a811a8b0'),
            onClick: () => {
              uni.navigateTo({ url: '/pagesB/valuation/index' })
            },
            weText: 'homevajrazone_click_accountvaluation',
            eventText: 'Accountvaluation'
          }
        ]
        const listTwo = [
          ...commonList,
          {
            name: '直播手卡',
            newIcon: false,
            image: require('@cdn?104320a03a8d'),
            onClick: () => {
              uni.navigateToMiniProgram({
                appId: 'wxca3e78e4d63ef5f4',
                path: 'pages/index/index',
                envVersion: require('@/../get-version-env')(),
                extraData: {
                  formCxWxapp: {
                    cx_token: gls('token') ?? '',
                    user_id: myCache('user_id') ? myCache('user_id') - 0 : ''
                  }
                }
              })
            },
            weText: 'homevajrazone_click_highcommissiondetection',
            eventText: 'Highcommissiondetection'
          },
          {
            name: '掉链提醒',
            image: require('@cdn?cd2710bd7318'),
            onClick: () => {
              uni.navigateTo({ url: '/pagesA/singleBlasting/index' })
            }
          },
          {
            name: '调佣提醒',
            image: require('@cdn?a78484100763'),
            onClick: () => {
              uni.navigateTo({ url: '/pagesA/singleBlasting/index' })
            }
          },
          {
            name: '每日战报',
            image: require('@cdn?324893e35365'),
            onClick: () => {
              uni.navigateTo({ url: '/pagesA/singleBlasting/index' })
            }
          },
          {
            name: '业务推送',
            image: require('@cdn?e0a1a3a36ac0'),
            onClick: () => {
              uni.navigateTo({ url: '/pagesA/singleBlasting/index' })
            }
          },
          {
            name: '抖音榜单',
            image: require('@cdn?fd2eba419b81'),
            onClick: () => {
              goToolCxMiniPage(
                `pages/webview/index?url=${getAppInlineH5Url()}/wx/dy-hot-rank/index&token=true`,
                'wxbf43b4637ccc5574'
              )
              // uni.navigateTo({ url: `/pagesA/common/webview?url=${getAppInlineH5Url()}/wx/dy-hot-rank/index` })
            }
          },
          {
            name: '免费领样',
            image: require('@cdn?291925b82d65'),
            onClick: () => {
              uni.navigateTo({ url: '/pagesA/column/sample?banner_id=149&from_index=1197' })
            }
          },
          {
            name: '直播货盘',
            image: require('@cdn?95dadb7eeccb'),
            batchIcon: false,
            onClick: () => {
              if (!this.token) {
                this.$emit('goLogin')
                return
              }
              uni.navigateTo({
                url: `/pagesA/pallet/copy-pallet`
              })
            }
          },
          {
            name: '爆款开头',
            image: require('@cdn?9539cd5a4b29'),
            onClick: () => {
              uni.navigateToMiniProgram({
                appId: 'wx0de94807fae25a30',
                path: `package-tools/golden/index`,
                envVersion: require('@/../get-version-env')(),
                extraData: {
                  formCxWxapp: {
                    cx_token: this.token ?? ''
                  }
                }
              })
            }
          }
        ]
        const listThree = [
          ...commonList
          // {
          //   name: '任务中心',
          //   image: require('@cdn?3e9797214bcd'),
          //   onClick: () => {
          //     uni.navigateTo({ url: '/pagesA/mission/index' })
          //   }
          // }
          // ...(isRelease
          //   ? [
          //       {
          //         name: '查高佣',
          //         image: require('@cdn?a6a23959569e'),
          //         // extImg: require('@cdn?9170f0e3c771'),
          //         onClick: () => {
          //           uni.navigateTo({ url: '/pagesA/commission/index' })
          //         },
          //         weText: 'homevajrazone_click_checkhighcommission',
          //         eventText: 'Checkhighcommission'
          //       }
          //     ]
          //   : []),
        ]
        const arr = [...listOne, ...listTwo, ...listThree]
        return splitEvery(5, arr)
      })()
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info']),
    ...mapState('platform', ['platformList'])
  },
  mounted() {
    this.getActivityApi()
    // switch (gls('showHomeIndexPopup')) {
    //   case 1:
    //     this.showPopup.isAddDirection = true
    //     sls('showHomeIndexPopup', 2)
    //     break
    //   case 2:
    //     this.showPopup.isNoMoneyTools = true
    //     sls('showHomeIndexPopup', 3)
    //     break
    //   case 3:
    //     break
    //   default:
    //     this.showPopup.isSelectGoods = true
    //     sls('showHomeIndexPopup', 1)
    // }
  },
  methods: {
    onClosePopup(key) {
      if (key === 'isAddDirection') {
        trackEvent('AddpalletNewUserBubbleGuidance', 'Click', 'Nexttime')
        reportWxEvent('addpalletnewuserbubbleguidance_click_nexttime')
      }
      if (key === 'isNoMoneyTools') {
        trackEvent('ToolboxNewUserBubbleGuidance', 'Click', 'Nexttime')
        reportWxEvent('toolboxnewuserbubbleguidance_click_nexttime')
      }
      this.showPopup[key] = false
    },
    onClickAdd: throttle(function (url) {
      if (url === '/pagesA/myDirection/myDirection') {
        trackEvent('AddpalletNewUserBubbleGuidance', 'Click', 'ViewNow')
        reportWxEvent('addpalletnewuserbubbleguidance_click_viewnow')
      }
      if (url === '/pages_video_tools/tools/index') {
        trackEvent('ToolboxNewUserBubbleGuidance', 'Click', 'ViewNow')
        reportWxEvent('toolboxnewuserbubbleguidance_click_viewnow')
      }
      this.showPopup = {
        isSelectGoods: false,
        isAddDirection: false,
        isNoMoneyTools: false
      }
      if (!this.token && url === '/pagesA/myDirection/myDirection') {
        cmmRoutes.nav2_login()
        return
      }
      uni.navigateTo({
        url
      })
    }, 1000),
    async getActivityApi() {
      try {
        const {
          data: { data, errCode }
        } = await getMainMiniActivity()
        const list = data?.list.sort((a, b) => {
          return a.image_type - b.image_type
        })
        const j = contains(1, pluck('image_type', list))
        const k = contains(2, pluck('image_type', list))
        if (j || k) {
          let mark = 0
          let subIndex = 0
          for (let i = 0; i < list.length; i++) {
            let item = list[i]
            mark += this.imageTypeMap.get(item.image_type)
            if (mark >= 100) {
              subIndex = i
              break
            }
          }
          this.activityList = list.slice(0, subIndex + 1)
        } else {
          this.activityList = list
        }
        this.activityList.forEach((item, index) => {
          if (item.name === '账号估值活动页') {
            reportWxEvent('accountvaluationactivitypage_view_')
            trackEvent('Accountvaluationactivitypage', 'View')
          }
        })
      } catch (e) {
        console.log(e)
      }
    },
    onClickItem: throttle(function (item) {
      ResourceLocationAction(SOURCE_POINT_HOME_SOURCE_BANNER)
      let { jump_link_mini, name } = item
      // urlAddParameter(jump_link_mini, 'from_index', FROM_INDEX_COLUMN)
      jump_link_mini = setUrlParams(jump_link_mini, 'from_index', FROM_INDEX_COLUMN)
      console.log({ jump_link_mini })
      reportWxEvent(`vajradistrictevent_click_${name}`)
      trackEvent(
        'ChipArea',
        'Click',
        '',
        JSON.stringify({
          ResourceId: FROM_INDEX_COLUMN,
          ResourceUrl: currentPageRoute(),
          ResourceReferUrl: lastPageRoute(),
          TextName: name
        })
      )
      if (jump_link_mini.includes('WxappId')) {
        wx.navigateToMiniProgram({
          appId: getQueryVariable(jump_link_mini, 'WxappId'),
          path: jump_link_mini.split('&WxappId')[0] ?? jump_link_mini,
          fail: (err) => {
            console.log(err, 'errfailfailfailfailfail')
          }
        })
      } else if (jump_link_mini.includes('#小程序')) {
        wx.navigateToMiniProgram({
          shortLink: jump_link_mini
        })
      } else if (/^https?.+/.test(jump_link_mini)) {
        cmmRoutes.nav2_goods_commontMore({ url: jump_link_mini })
      } else if (jump_link_mini.includes('switchTab')) {
        uni.switchTab({
          url: jump_link_mini
        })
      } else {
        uni.navigateTo({
          url: jump_link_mini
        })
      }
    }, 1000),
    onClickList: throttle(function (item) {
      reportWxEvent('home_click_homevajrazone')
      trackEvent('Home', 'Click', 'HomeVajraZone', item?.name)
      const { weText, eventText, onClick } = item
      if (weText) {
        reportWxEvent(weText)
        trackEvent('HomeVajraZone', 'Click', eventText)
      }
      if (onClick) {
        onClick?.()
      }
    }, 1000),
    onChangeAction({ detail }) {
      this.currentAction = detail?.current
    }
  }
}
</script>
<style scoped lang="scss">
@keyframes head-shake {
  0% {
    transform: translateX(0);
  }

  6.5% {
    transform: translateX(-6px) rotateY(-20deg);
  }

  18.5% {
    transform: translateX(5px) rotateY(14deg);
  }

  31.5% {
    transform: translateX(-3px) rotateY(-9deg);
  }

  43.5% {
    transform: translateX(2px) rotateY(8deg);
  }

  50% {
    transform: translateX(0);
  }
}

.newIcon-animate {
  animation: head-shake 2s linear infinite;
}
</style>
