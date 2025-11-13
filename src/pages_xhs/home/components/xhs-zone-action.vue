<template>
  <div class="relative h-230 -mt-52" style="background: #f6f6f6">
    <div class="m-20 absolute left-0 right-0 z-99 rounded-24 bg-white py-32">
      <div
        class="grid grid-cols-[1fr_1fr_1fr_1fr_1fr] grid-gap-y-30"
        :class="isInMiniProgram ? 'grid-cols-[1fr_1fr_1fr_1fr]' : 'grid-cols-[1fr_1fr_1fr_1fr_1fr]'"
      >
        <template v-for="(item, i) in commonList">
          <div v-if="item.show" :key="i" class="flex-center-col relative" @click="onClickList(item)">
            <img v-if="item.extImg" :src="item.extImg" class="absolute right-[-14px] top-[-2px] w-54 h-32" />
            <img
              v-if="item.newIcon"
              class="absolute right-22 top-0 w-44 h-22 z-1 animate-head-shake animate-duration-2500"
              style="animation-iteration-count: infinite"
              :style="item.newIconStyle"
              src="@cdn?23a3f2004ef7"
              alt=""
            />
            <img :src="item.image" class="w-52 h-52" :style="item.imageStyle" />
            <span class="text-#111 text-24 mt10">{{ item.name }}</span>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
<script>
import Vue from 'vue'
import { mapGetters } from 'vuex'
import { myCache } from '@/utils/storage'
import { goToolCxMiniPage, throttle } from '@/utils/tools'
import { trackEvent, reportWxEvent } from '@/common/event'
import { openRouteLink } from '@/utils/js-bridge'

export default {
  name: 'XhsZoneAction',
  props: {
    result: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      commonList: [
        // {
        //   name: '热销榜',
        //   image: require('@cdn?9553c339c925'),
        //   imageStyle: 'height:84rpx;width:84rpx',
        //   onClick: () => {
        //     uni.navigateTo({ url: '/pages_xhs/hotCake/index?index=3' })
        //   },
        //   weText: 'homevajrazone_click_hotlist',
        //   eventText: 'HotList',
        //   show: true
        // },
        {
          name: '选品库',
          image: require('@cdn?6507819c50f3'),
          imageStyle: 'height:84rpx;width:84rpx',
          onClick: () => {
            uni.navigateTo({ url: '/pages_xhs/selectGoods/index' })
          },
          weText: 'selectionlibrary',
          eventText: 'Selectionlibrary',
          show: true
        },
        {
          name: '去水印',
          image: require('@cdn?ac70da2f30c0'),
          imageStyle: 'height:84rpx;width:84rpx',
          onClick: () => {
            const token = this.token || ''
            const user_id = myCache('user_id') ? myCache('user_id') - 0 : ''
            // #ifdef MP-WEIXIN
            uni.navigateToMiniProgram({
              appId: 'wx356ebceeaabf57ec',
              path: `package-tools/watermark/index`,
              envVersion: require('@/../get-version-env')(),
              extraData: {
                formCxWxapp: {
                  cx_token: token,
                  user_id: user_id
                }
              }
            })
            // #endif
            // #ifdef H5
            openRouteLink(
              `cxapp://wxmini?path=/package-tools/watermark/index?id=gh_480a46834f3d&isLogin=1&cx_token=${token}&user_id=${user_id}`
            )
            // #endif
          },
          weText: 'removewatermark',
          eventText: 'Removewatermark',
          show: !Vue.prototype.isInMiniProgram
        },
        // {
        //   name: '买手榜',
        //   image: require('@cdn?7ece8f0f7f8a'),
        //   imageStyle: 'height:84rpx;width:84rpx',
        //   onClick: () => {
        //     uni.navigateTo({ url: '/pages_xhs/hotCake/index?currentTabs=3' })
        //   },
        //   weText: 'emerginglist',
        //   eventText: 'EmergingList',
        //   show: true
        // },
        {
          name: '审词大师',
          image: require('@cdn?d043f94a7e32'),
          imageStyle: 'height:84rpx;width:84rpx',
          onClick: () => {
            // #ifdef MP-WEIXIN
            goToolCxMiniPage('package-tools/wordReview/index')
            // #endif
            // #ifdef H5
            openRouteLink(`cxapp://wxmini?path=/package-tools/wordReview/index?id=gh_2f85b36640b6&isLogin=1`)
            // #endif
          },
          weText: 'potentiallist',
          eventText: 'PotentialList',
          show: !Vue.prototype.isInMiniProgram
        },
        // {
        //   name: '笔记榜',
        //   image: Vue.prototype.isInMiniProgram ? require('@cdn?a769eebb2d15') : require('@cdn?775924fd3545'),
        //   imageStyle: Vue.prototype.isInMiniProgram ? 'height:84rpx;width:84rpx' : 'height:52rpx;width:52rpx',
        //   onClick: () => {
        //     uni.navigateTo({ url: '/pages_xhs/hotCake/index?currentTabs=1' })
        //   },
        //   show: true
        // },
        // {
        //   name: '高佣榜',
        //   image: require('@cdn?0d671ce3c7ce'),
        //   imageStyle: 'height:52rpx;width:52rpx',
        //   onClick: () => {
        //     uni.navigateTo({ url: '/pages_xhs/hotCake/index' })
        //   },
        //   show: true
        // },
        // {
        //   name: '新兴榜',
        //   image: require('@cdn?b7ee713f7ed8'),
        //   imageStyle: 'height:52rpx;width:52rpx',
        //   onClick: () => {
        //     uni.navigateTo({ url: '/pages_xhs/hotCake/index?index=1' })
        //   },
        //   show: Vue.prototype.isInMiniProgram
        // },
        {
          name: 'AI文案',
          image: require('@cdn?1b6b26ba83ea'),
          imageStyle: 'height:84rpx;width:84rpx',
          onClick: () => {
            uni.navigateTo({ url: '/pages_xhs/text-generate/index' })
          },
          newIcon: false,
          newIconStyle: Vue.prototype.isInMiniProgram ? 'right: 40rpx' : 'right: 22rpx',
          show: true
        },
        {
          name: '文案提取',
          image: require('@cdn?b5f341309595'),
          imageStyle: 'height:84rpx;width:84rpx',
          onClick: () => {
            // #ifdef MP-WEIXIN
            goToolCxMiniPage('package-tools/copywriting/index')
            // #endif
            // #ifdef H5
            openRouteLink(`cxapp://wxmini?path=/package-tools/copywriting/index?id=gh_2f85b36640b6&isLogin=1`)
            // #endif
          },
          show: !Vue.prototype.isInMiniProgram
        }
        // {
        //   name: '直播榜',
        //   image: require('@cdn?d0d144c8417e'),
        //   imageStyle: 'height:52rpx;width:52rpx',
        //   onClick: () => {
        //     uni.navigateTo({ url: '/pages_xhs/hotCake/index?currentTabs=2' })
        //   },
        //   show: true
        // }
      ],
      isInMiniProgram: Vue.prototype.isInMiniProgram
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  methods: {
    onClickList: throttle(function (item) {
      const { weText, eventText, onClick } = item
      if (weText) {
        reportWxEvent(weText)
      }
      if (eventText) {
        trackEvent('HomeVajraZone', 'Click', eventText)
      }
      if (onClick) {
        onClick?.()
      }
    }, 1000)
  }
}
</script>

<style scoped lang="scss"></style>
