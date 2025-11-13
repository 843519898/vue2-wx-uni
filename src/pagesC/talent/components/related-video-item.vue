<template>
  <div class="bg-f br24 flex p24 mb24" @click="onClickDetail(item)">
    <div class="relative flex-shrink-0">
      <u--image
        :src="item.aweme_cover | cdnImgResize(240)"
        width="240rpx"
        height="320rpx"
        radius="16rpx"
      ></u--image>
      <div class="absolute" style="bottom: 0rpx; left: 8rpx">
        <img src="@cdn?f7b853e2faff" style="width: 36rpx; height: 36rpx" />
      </div>
    </div>
    <div class="flex-1 flex-column-between ml16">
      <div>
        <div class="ellipsis-2 c333 fs28 font-weight-600">{{ item.aweme_title }}</div>
        <div class="c666 fs24 mt24">发布时间：{{ item.create_time }}</div>
      </div>
      <div class="flex align-items-center">
        <div class="flex-1">
          <div class="c666 fs24">销量</div>
          <div class="c333 num-font fs32 font-weight-500">
            {{ isWhiteUser ? getNumberShow(item.volume) : item.volume_value }}
          </div>
        </div>
        <div class="flex-1">
          <div class="c666 fs24">销售额</div>
          <div class="c333 num-font fs32 font-weight-500">
            {{ isWhiteUser ? getNumberShow(item.amount) : item.amount_value }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getNumberShow } from '@/utils/tools'
import { mapGetters } from 'vuex'

export default {
  name: 'RelatedVideoItem',
  props: {
    item: {
      type: Object,
      default: () => {}
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser'])
  },
  methods: {
    getNumberShow,
    onClickDetail({ aweme_id }) {
      uni.navigateTo({
        url: '/pagesC/material/detail?aweme_id=' + aweme_id
      })
    }
  }
}
</script>

<style scoped></style>
