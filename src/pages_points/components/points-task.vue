<template>
  <div>
    <div v-if="showRookieTask" class="bg-#fff w-full rounded-24 relative p-30 box-border mt-24">
      <div class="c-#111 text-32 font-600">新人任务</div>
      <div class="mt-32">
        <div
          v-for="(item, index) in rookieTaskList"
          :key="index"
          :class="[index === 0 ? '' : 'mt-20']"
          class="px-20 py-32 flex justify-between items-center bg-#FAFAFA rounded-24"
        >
          <div class="flex h-80">
            <img class="w-80 h-80" :src="item.icon" alt="" />
            <div class="h-full ml-24">
              <div class="c-#333333 text-28 font-500">{{ item.title }}</div>
              <div class="mt-8 h-42 flex items-center">
                <div class="c-#999999 text-20">{{ item.toolInfo }}</div>
                <div class="ml-16 flex items-center">
                  <img class="h-42 w-42" src="@cdn?7c609dd70b9d" alt="" />
                  <div class="ml-8 text-28 c-#FF5628 font-500">+{{ item.score }}</div>
                </div>
              </div>
            </div>
          </div>
          <div
            :class="[
              item.is_show === 1 ? 'bg-#FF5628 c-#fff' : 'bg-#fff c-#FF5628 border-2 border-solid border-#FF5628'
            ]"
            class="px-24 py-16 flex-center rounded-36 font-500 text-24"
            @click="taskClick(item)"
          >
            {{ item.is_show === 1 ? '去完成' : '已完成' }}
          </div>
        </div>
      </div>
    </div>
    <div class="bg-#fff w-full rounded-24 relative p-30 box-border mt-24">
      <div class="c-#111 text-32 font-600">做任务换积分</div>
      <div class="mt-32">
        <div
          v-for="(item, index) in makeTaskList"
          :key="index"
          :class="[index === 0 ? '' : 'mt-20']"
          class="px-20 py-32 flex justify-between items-center bg-#FAFAFA rounded-24"
        >
          <div class="flex h-80">
            <img class="w-80 h-80" :src="item.icon" alt="" />
            <div class="h-full ml-24">
              <div class="c-#333333 text-28 font-500">{{ item.title }}</div>
              <div class="mt-8 h-42 flex items-center">
                <div class="c-#999999 text-20">{{ item.toolInfo }}</div>
                <div class="ml-16 flex items-center">
                  <img class="h-42 w-42" src="@cdn?7c609dd70b9d" alt="" />
                  <div class="ml-8 text-28 c-#FF5628 font-500">+{{ item.score }}</div>
                </div>
              </div>
            </div>
          </div>
          <div
            v-if="!item.share"
            :class="[
              item.is_used ? 'bg-#fff c-#FF5628 border-2 border-solid border-#FF5628' : 'bg-#FF5628 c-#fff'
            ]"
            class="px-24 py-16 flex-center rounded-36 font-500 text-24"
            @click="taskClick(item)"
          >
            {{ item.is_used ? '已完成' : '去完成' }}
          </div>
          <button
            v-else
            :class="[
              item.is_used ? 'bg-#fff c-#FF5628 border-2 border-solid border-#FF5628' : 'bg-#FF5628 c-#fff'
            ]"
            open-type="share"
            class="px-24 py-16 flex-center m-0 rounded-36 font-500 text-24 shareBtn h-66 box-border leading-34"
            @click="sharePage"
          >
            {{ item.is_used ? '已完成' : '去完成' }}
          </button>
          <!--          <div-->
          <!--            v-else-->
          <!--            :class="[-->
          <!--              item.is_used ? 'bg-#fff c-#FF5628 border-2 border-solid border-#FF5628' : 'bg-#FF5628 c-#fff'-->
          <!--            ]"-->
          <!--            class="px-24 py-16 flex-center rounded-36 font-500 text-24"-->
          <!--          >-->
          <!--            <button-->
          <!--              :class="[item.is_used ? 'c-#FF5628' : 'c-#fff']"-->
          <!--              open-type="share"-->
          <!--              class="p-0 m-0 border-none bg-transparent rounded-0 shareBtn text-24 font-500 h-34 leading-34"-->
          <!--            >-->
          <!--              {{ item.is_used ? '已完成' : '去完成' }}-->
          <!--            </button>-->
          <!--          </div>-->
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { dailyTaskInfo, getPointInviteCode, newAccountTaskInfo, shareHomeRecord } from '@/services/module/points'
import { updateScore } from '@/pages_points/points'
import { mapGetters } from 'vuex'
import { myCache } from '@/utils/storage'
import { reportWxEvent, trackEvent } from '@/common/event'

export default {
  data() {
    return {
      rookie_task_info: {},
      change_cx_product_info: {},
      add_showcase_info: {},
      share_home_info: {},
      rookieTaskList: [
        {
          key: 'author_auth',
          icon: require('@cdn?83be387cc938'),
          title: '首次成功授权抖音号',
          toolInfo: '完成授权抖音号',
          is_show: 0,
          score: 10,
          taskFn: () => {
            uni.navigateTo({
              url: `/pagesA/douyin/index`
            })
          }
        },
        {
          key: 'open_notify',
          icon: require('@cdn?a29a814c3c47'),
          title: '首次开启消息通知',
          toolInfo: '及时获取爆品和收益信息',
          is_show: 0,
          score: 10,
          taskFn: () => {
            uni.navigateTo({ url: '/pagesA/singleBlasting/index' })
          }
        },
        {
          key: 'add_rank_product',
          icon: require('@cdn?554287b51f0f'),
          title: '首次浏览爆品榜并添加橱窗',
          toolInfo: '选品必看榜单',
          is_show: 0,
          score: 10,
          taskFn: () => {
            uni.navigateTo({ url: '/pagesC/hotCake/index' })
          }
        },
        {
          key: 'subscribe_author',
          icon: require('@cdn?14cc8b1f66a9'),
          title: '首次添加盯对标达人',
          toolInfo: '了解同类趋势',
          is_show: 0,
          score: 10,
          taskFn: () => {
            uni.navigateTo({ url: '/pagesB/ding/index' })
          }
        },
        {
          key: 'download_material',
          icon: require('@cdn?cf363f02d87f'),
          title: '首次下载蝉选素材',
          toolInfo: '原创素材免费下载',
          is_show: 0,
          score: 10,
          taskFn: () => {
            uni.reLaunch({
              url: '/pages/materialLibrary/index'
            })
          }
        }
      ],
      makeTaskList: [
        {
          share: false,
          icon: require('@cdn?67c1c09005b8'),
          title: '每日一键替换高佣',
          toolInfo: '每日可完成一次',
          score: 5,
          is_used: false,
          taskFn: () => {
            uni.navigateTo({
              url: `/pagesA/displayWindow/newIndex?isAllSelectGoods=true`
            })
          }
        },
        {
          share: false,
          icon: require('@cdn?6eb7073dcd35'),
          title: '每日添加橱窗（0/3)',
          toolInfo: '每日可完成3次',
          score: 2,
          is_used: false,
          taskFn: () => {
            uni.navigateTo({
              url: `/pagesC/selectGoods/index`
            })
          }
        },
        {
          share: true,
          icon: require('@cdn?02ad03d98d6a'),
          title: '每日分享主页（0/2）',
          toolInfo: '每日可完成2次',
          score: 2,
          is_used: false
        },
        {
          share: false,
          icon: require('@cdn?336f639257b7'),
          title: '每日使用创作工具',
          toolInfo: '每日可完成一次',
          score: 5,
          is_used: false,
          taskFn: () => {
            uni.navigateToMiniProgram({
              appId: 'wx0de94807fae25a30',
              path: `pages/index/index`,
              envVersion: require('@/../get-version-env')(),
              extraData: {
                formCxWxapp: {
                  cx_token: this.token ?? ''
                }
              }
            })
          }
        },
        {
          share: false,
          icon: require('@cdn?e0ac8927d239'),
          title: '每日使用去水印工具',
          toolInfo: '每日可完成一次',
          score: 5,
          is_used: false,
          taskFn: () => {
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
          }
        },
        {
          share: false,
          icon: require('@cdn?989f014346da'),
          title: '邀请新人使用工具',
          toolInfo: '每日可完成一次',
          score: 5,
          is_used: false,
          taskFn: async () => {
            const {
              data: { data }
            } = await getPointInviteCode()
            const invite_code = data?.invite_code
            uni.navigateToMiniProgram({
              appId: 'wx0de94807fae25a30',
              path: `pages/index/index?pointsInviteCode=${invite_code}`,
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
    }
  },
  computed: {
    ...mapGetters('user', ['token']),
    showRookieTask() {
      let flag = false
      this.rookieTaskList.forEach((item) => {
        if (item.is_show !== 0) {
          flag = true
        }
      })
      return flag
    },
    shareScore() {
      return this.makeTaskList[2].score
    }
  },
  mounted() {
    // this.getList()
  },
  methods: {
    async getRookie() {
      const {
        data: { data }
      } = await newAccountTaskInfo()
      this.rookie_task_info = data
      this.rookieTaskList.forEach((item) => {
        Object.assign(item, this.rookie_task_info[item.key])
      })
    },
    async getDaily() {
      const {
        data: { data }
      } = await dailyTaskInfo()
      const {
        change_cx_product_info,
        add_showcase_info,
        share_home_info,
        use_tools_info,
        no_watermark_info,
        Invite_info
      } = data
      this.change_cx_product_info = change_cx_product_info
      this.add_showcase_info = add_showcase_info
      this.share_home_info = share_home_info
      Object.assign(this.makeTaskList[0], change_cx_product_info)
      Object.assign(this.makeTaskList[1], add_showcase_info)
      this.makeTaskList[1].title = `每日添加橱窗（${add_showcase_info.used}/${add_showcase_info.total})`
      this.makeTaskList[1].is_used = add_showcase_info.used === add_showcase_info.total
      Object.assign(this.makeTaskList[2], share_home_info)
      this.makeTaskList[2].title = `每日分享主页（${share_home_info.used}/${share_home_info.total})`
      this.makeTaskList[2].is_used = share_home_info.used === share_home_info.total
      Object.assign(this.makeTaskList[3], use_tools_info)
      Object.assign(this.makeTaskList[4], no_watermark_info)
      Object.assign(this.makeTaskList[5], Invite_info)
    },
    async getList() {
      await this.getRookie()
      await this.getDaily()
    },
    taskClick(item) {
      reportWxEvent('centerscore_click_tocomplete')
      trackEvent('CenterScore', 'Click', 'ToComplete', JSON.stringify({ name: item.title }))
      if (item?.taskFn) {
        item.taskFn()
      }
    },
    async shareSuccess() {
      reportWxEvent('centerscore_click_tocomplete')
      trackEvent('CenterScore', 'Click', 'ToComplete', JSON.stringify({ name: '每日分享主页' }))
      if (this.makeTaskList[2].is_used) {
        return
      }
      const {
        data: { code, msg }
      } = await shareHomeRecord()
      this.getDaily()
      updateScore()
    }
  }
}
</script>

<style scoped lang="scss">
button.shareBtn {
  &::after {
    border: none;
  }
}
</style>
