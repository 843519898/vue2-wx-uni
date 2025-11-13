<template>
  <div v-if="notes.length > 0" class="p-24 bg-#fff m-24 rounded-20">
    <div class="details-title mb-32">商品相关热门笔记</div>
    <div class="mt-32">
      <div
        v-for="(item, index) in notes"
        :key="index"
        :class="{ 'mb-32': index !== notes.length - 1 }"
        @click="handleViewNote(item)"
      >
        <div class="flex">
          <!-- 左侧图片区域 -->
          <div class="relative w-180 h-220 shrink-0">
            <img v-if="item.images && item.images.length" :src="item.images[0]" class="w-full h-full rounded-16" />
            <img
              v-if="item.note_type === 'video'"
              src="@cdn?fe05feccfac3"
              class="w-40 h-40 absolute opacity-90"
              style="bottom: 14rpx; left: 14rpx"
            />
            <img
              v-else
              src="@cdn?bc9e985bca7c"
              class="w-40 h-40 absolute opacity-90"
              style="bottom: 14rpx; left: 14rpx"
            />
          </div>

          <div class="flex-1 ml-24 flex flex-col justify-between">
            <div>
              <div class="text-28 text-#1D2129 leading-36 line-clamp-2 font-500 ellipsis-2">{{ item.title }}</div>
              <div class="flex items-center mt-10">
                <img :src="item.author_avatar" class="w-40 h-40 rounded-full" />
                <div class="ml-12 text-26 text-#666">{{ item.author_nickname }}</div>
              </div>
            </div>

            <div class="flex justify-between items-baseline">
              <div class="text-24 text-#86909C">{{ item.publish_time }} 发布</div>
              <div class="h-56 w-144 bg-#FFF6F0 flex items-center justify-center rounded-96">
                <span class="text-24 text-#FF5628 font-500">查看笔记</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getProductHotNotes } from '@/services/module/xhs.js'
import { trackEvent, reportWxEvent } from '@/common/event'

export default {
  name: 'HotNotes',
  props: {
    product_id: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      notes: []
    }
  },
  async mounted() {
    const {
      data: { data, errCode, errMsg }
    } = await getProductHotNotes({ product_id: this.product_id })
    if (errCode === 0 && data.list) {
      this.notes = data.list.map((item) => ({
        id: item.note_id,
        author_avatar: item.author.avatar,
        author_nickname: item.author.nickname,
        publish_time: item.publish_time.split(' ')[0],
        title: item.title,
        images: [item.cover_images],
        note_type: item.note_type,
        like_count: item.like_count,
        collect_count: item.collect_count,
        comment_count: item.comment_count
      }))
    }
  },
  methods: {
    handleViewNote(item) {
      reportWxEvent('goodsdetail_click_viewnote')
      trackEvent('GoodsDetail', 'Click', 'ViewNote')
      uni.navigateTo({
        url: `/pages_xhs/goods/note-detail?note_id=${item.id}`
      })
    }
  }
}
</script>

<style lang="scss" scoped></style>
