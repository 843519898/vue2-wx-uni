<template>
  <div class="min-h-[100vh] bg-gradient-to-b from-[#FEF3F1] to-[#FFFFFF] relative nowrap safe-area-padding">
    <img src="@cdn?3725156dc7ae" class="w-236 h-236 absolute right-0 top-162" />
    <u-navbar title=" " :auto-back="true" placeholder bg-color="transparent" @leftClick="onLeftClick"></u-navbar>
    <div class="p-30 text-[#000] text-40 font-600 mb-20">全部工具</div>
    <div v-if="useTools.length > 0" class="pl-30 pr-30 mb-80">
      <div class="text-[#000] text-30 font-medium pb-40">最近使用</div>
      <div class="flex items-center">
        <div
          v-for="(item, index) in useTools"
          :key="index"
          class="flex-center flex-col w-140 flex-shrink-0"
          @click="() => mapItem[item].func()"
        >
          <img :src="mapItem[item].icon" class="w-52 h-52" />
          <div class="mt-6 text-[#111111] text-22">{{ mapItem[item].text }}</div>
        </div>
      </div>
    </div>
    <div v-for="(item, index) in content" :key="index" class="pl-30 pr-30 mb-80">
      <div class="text-[#000] text-30 font-medium pb-40">{{ item.title }}</div>
      <div class="flex items-center">
        <div
          v-for="t in item.list"
          :key="t.id"
          class="flex-center flex-col w-140 flex-shrink-0"
          @click="() => mapItem[t.id].func()"
        >
          <img :src="mapItem[t.id].icon" class="w-52 h-52" />
          <div class="mt-6 text-[#111111] text-22">{{ mapItem[t.id].text }}</div>
        </div>
      </div>
    </div>
    <div class="h-24"></div>
    <cj-qiepian-popup ref="cjQiepianPopupRef"></cj-qiepian-popup>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { reportWxEvent, trackEvent } from '@/common/event'
import { gls, myCache } from '@/utils/storage'
import CjQiepianPopup from './components/cj-qiepian-popup.vue'
import { getRecentToolName, saveRecentToolName } from '../../services/module/video'
import { getAppInlineH5Url, goToolCxMiniPage } from '../../utils/tools'

export default {
  name: 'Index',
  components: { CjQiepianPopup },
  data() {
    return {
      mapItem: {
        0: {
          id: 0,
          icon: require('@cdn?24e3d086dc98'),
          text: '文案提取',
          func: () => {
            this.onSaveTool('0')
            goToolCxMiniPage('package-tools/copywriting/index')
          }
        },
        1: {
          id: 0,
          icon: require('@cdn?2801d6e1a267'),
          text: '审词大师',
          func: () => {
            this.onSaveTool('1')
            goToolCxMiniPage('package-tools/wordReview/index')
          }
        },
        2: {
          id: 0,
          icon: require('@cdn?f6b8bb0dc4e9'),
          text: '黄金3秒',
          func: () => {
            this.onSaveTool('2')
            goToolCxMiniPage('package-tools/golden/index')
          }
        },
        3: {
          id: 0,
          icon: require('@cdn?ac6d7b412b75'),
          text: 'AI文案生成',
          func: () => {
            this.onSaveTool('3')
            goToolCxMiniPage('package-tools/text-generate/index')
          }
        },
        4: {
          id: 0,
          icon: require('@cdn?41fe20dbccf7'),
          text: '去水印',
          func: () => {
            this.onSaveTool('4')
            goToolCxMiniPage('package-tools/watermark/index', 'wx356ebceeaabf57ec')
          }
        },
        // 5: {
        //   id: 0,
        //   icon: require('@cdn?8695ffae5e59'),
        //   text: '查高佣',
        //   func: () => {
        //     this.onSaveTool('5')
        //     uni.navigateTo({ url: '/pagesA/commission/index' })
        //   }
        // },
        // 6: {
        //   id: 0,
        //   icon: require('@cdn?442e61b2dd86'),
        //   text: '橱窗高佣检测',
        //   func: () => {
        //     this.onSaveTool('6')
        //     uni.navigateTo({ url: '/pagesA/displayWindow/generate' })
        //   }
        // },
        7: {
          id: 0,
          icon: require('@cdn?6bb1fb8297ad'),
          text: '收益分析',
          func: () => {
            this.onSaveTool('7')
            uni.reLaunch({ url: '/pages/order/index' })
          }
        },
        8: {
          id: 0,
          icon: require('@cdn?666981740c85'),
          text: '账号估值',
          func: () => {
            this.onSaveTool('8')
            uni.navigateTo({ url: '/pagesB/valuation/index' })
          }
        },
        9: {
          id: 0,
          icon: require('@cdn?6874d5cb593b'),
          text: '盯对标',
          func: () => {
            this.onSaveTool('9')
            uni.navigateTo({ url: '/pagesB/ding/index' })
          }
        },
        10: {
          id: 10,
          icon: require('@cdn?fd2eba419b81'),
          text: '抖音榜单',
          func: () => {
            this.onSaveTool('10')
            goToolCxMiniPage(
              `pages/webview/index?url=${getAppInlineH5Url()}/wx/dy-hot-rank/index&env=web`,
              'wxbf43b4637ccc5574'
            )
            // uni.navigateTo({ url: `/pagesA/common/webview?url=${getAppInlineH5Url()}/wx/dy-hot-rank/index` })
          }
        },
        11: {
          id: 11,
          icon: require('@cdn?3c87af071890'),
          text: 'ROI保本计算器',
          func: () => {
            reportWxEvent('toolbox_click_roicalculator')
            trackEvent('Toolbox', 'Click', 'ROICalculator')
            this.onSaveTool('11')
            uni.navigateTo({
              url: `/pages_video_tools/tools/calculateRoi`
            })
          }
        },
        12: {
          id: 12,
          icon: require('@cdn?95dadb7eeccb'),
          text: '直播货盘',
          func: () => {
            this.onSaveTool('12')
            uni.navigateTo({
              url: `/pagesA/pallet/copy-pallet`
            })
          }
        },
        13: {
          id: 13,
          icon: require('@cdn?7fb60ac3e112'),
          text: '直播手卡',
          func: () => {
            reportWxEvent('toolbox_click_livepromptcard')
            trackEvent('Toolbox', 'Click', 'LivePromptCard')
            this.onSaveTool('13')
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
          }
        },
        14: {
          id: 14,
          icon: require('@cdn?7231edeb7f6b'),
          text: '视频检测',
          func: () => {
            this.onSaveTool('14')
            uni.navigateTo({
              url: `/pages_video_tools/duplication_detection/index`
            })
          }
        }
      },
      content: [
        {
          title: '文案工具',
          list: [
            {
              id: 0
            },
            {
              id: 1
            },
            {
              id: 2
            },
            {
              id: 3
            },
            {
              id: 13
            }
          ]
        },
        {
          title: '视频工具',
          list: [
            {
              id: 4
            }
          ]
        },
        {
          title: '比佣工具',
          list: [
            // {
            //   id: 5
            // },
            // {
            //   id: 6
            // },
            {
              id: 10
            },
            {
              id: 14
            }
          ]
        },
        {
          title: '收益工具',
          list: [
            {
              id: 7
            },
            {
              id: 11
            }
          ]
        },
        {
          title: '账号工具',
          list: [
            {
              id: 8
            },
            {
              id: 9
            },
            {
              id: 12
            }
          ]
        }
      ],
      useTools: []
    }
  },
  computed: {
    ...mapGetters('user', ['token'])
  },
  onShareAppMessage(res) {
    const result = {
      title: '「免费好用」的达人工具箱，提升90%带货效率！',
      imageUrl: require('@cdn?02af34e6bfe3'),
      path: 'pages_video_tools/tools/index'
    }
    let { path } = result
    path = `${path}?user_id=${gls('info')?.id ?? ''}&isFlag=${gls('isFlag') ? 1 : 0}`
    return { ...result, path }
  },
  onLoad() {
    trackEvent('CicadaSelectionTool', 'View')
  },
  onShow() {
    this.getTimeTool()
  },
  methods: {
    async getTimeTool() {
      try {
        const {
          data: { data, errCode }
        } = await getRecentToolName()
        this.useTools = data ?? []
      } catch (e) {
        console.log(e)
      }
    },
    async onSaveTool(str) {
      try {
        await saveRecentToolName({
          tool_name: str
        })
      } catch (e) {
        console.log(e)
      }
    },
    onJumpQiepian() {
      reportWxEvent('tooldetails_click_chanjianbanner')
      trackEvent('ToolDetails', 'Click', 'chanjianbanner')
      this.$refs.cjQiepianPopupRef.onOpen()
    },
    onLeftClick() {
      uni.navigateBackMiniProgram({
        extraData: {
          onResetPageTextToolMini: true
        },
        success: (res) => {
          // 返回成功
        },
        fail: () => {
          uni.navigateBack({ delta: 1 })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped></style>
