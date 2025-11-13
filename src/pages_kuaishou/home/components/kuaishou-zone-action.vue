<template>
  <div class="relative h-230 -mt-34" style="background: #f6f6f6">
    <div class="m-20 absolute left-0 right-0 z-99 rounded-24 bg-white py-32">
      <div class="grid grid-cols-[1fr_1fr_1fr_1fr_1fr] grid-gap-y-30">
        <div v-for="(item, i) in commonList" :key="i" class="flex-center-col relative" @click="onClickList(item)">
          <img v-if="item.extImg" :src="item.extImg" class="absolute right-[-14px] top-[-2px] w-54 h-32" />
          <div class="w-84 h-84 flex-center">
            <img :src="item.image" class="w-52 h-52" :style="item.imageStyle" />
          </div>
          <span class="text-#111 text-24 mt10">{{ item.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import { myCache } from '@/utils/storage'
import { reportWxEvent, trackEvent } from '@/common/event'
import { throttle } from '@/utils/tools'

export default {
  name: 'KuaishouZoneAction',
  props: {
    result: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      commonList: [
        {
          name: '选品库',
          image: require('@cdn?6507819c50f3'),
          imageStyle: 'height:84rpx;width:84rpx',
          onClick: () => {
            uni.navigateTo({ url: '/pages_kuaishou/selectGoods/index' })
          },
          weText: 'selectionlibrary',
          eventText: 'Selectionlibrary'
        },
        {
          name: '热销榜',
          image: require('@cdn?9553c339c925'),
          imageStyle: 'height:84rpx;width:84rpx',
          onClick: () => {
            uni.navigateTo({ url: '/pages_kuaishou/hotCake/index?index=0' })
          },
          weText: 'homevajrazone_click_hotlist',
          eventText: 'HotList'
        },
        {
          name: '新兴榜',
          image: require('@cdn?75239f38c070'),
          imageStyle: 'height:84rpx;width:84rpx',
          onClick: () => {
            uni.navigateTo({ url: '/pages_kuaishou/hotCake/index?index=1' })
          },
          weText: 'emerginglist',
          eventText: 'EmergingList'
        },
        {
          name: '潜力榜',
          image: require('@cdn?d4fd33a37ebc'),
          imageStyle: 'height:84rpx;width:84rpx',
          onClick: () => {
            uni.navigateTo({ url: '/pages_kuaishou/hotCake/index?index=2' })
          },
          weText: 'potentiallist',
          eventText: 'PotentialList'
        },
        {
          name: '去水印',
          image: require('@cdn?ac70da2f30c0'),
          imageStyle: 'height:84rpx;width:84rpx',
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
          weText: 'removewatermark',
          eventText: 'Removewatermark'
        }
      ]
    }
  },
  computed: {
    ...mapGetters('user', ['token', 'info'])
  },
  methods: {
    onClickList: throttle(function (item) {
      const { weText, eventText, onClick } = item
      reportWxEvent(weText)
      trackEvent('HomeVajraZone', 'Click', eventText)
      if (onClick) {
        onClick?.()
      }
    }, 1000)
  }
}
</script>

<style scoped lang="scss"></style>
