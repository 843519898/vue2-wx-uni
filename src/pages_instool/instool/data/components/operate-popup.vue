<template>
  <u-popup :show="show" mode="bottom" :round="8" safe-area-inset-bottom closeable @open="onOpen" @close="onClose">
    <view v-if="item" class="pt32 pb32 pl32 pr32">
      <view class="c333 fs36 flex align-items-center">
        {{ actionName(item) }}
        <img
          class="ml4 relative"
          :src="require('@cdn?360ef959f704')"
          style="width: 36rpx; height: 36rpx"
          @click.stop="onCopy(text)"
        />
      </view>
      <view v-if="item.related_type == 2 && type == 2 && item.action == 1" class="c333 pt32 pb32 border-bottom-1">
        <view>在{{ formatTime(recommendTime, 'YYYY-MM-DD HH:mm:ss') }}推荐出去的货盘，</view>
        <view>在{{ formatTime(item.created_at, 'YYYY-MM-DD HH:mm:ss') }}被[{{ item.nickname }}]查看了</view>
      </view>
      <view v-else class="c333 pt32 pb32 border-bottom-1">
        <view>{{ formatTime(item.created_at) }}</view>
        <view>[{{ item.nickname }}]对[商品ID:{{ item.related_id }}]</view>
        <view v-if="item.product_name">[{{ item.product_name }}]</view>
        <view>操作了{{ actionName(item) }}</view>
        <view class="mt32">
          来源于{{
            type == 1 ? formatTime(recommendTime, 'YYYY-MM-DD') : formatTime(recommendTime, 'YYYY-MM-DD HH:mm:ss')
          }}
          推荐的{{ type == 1 ? '单品' : '货盘' }}
        </view>
        <view v-if="type == 1">{{ item.related_type == 1 ? '单品' : '货盘' }}：{{ item.product_name }}</view>
        <view v-if="type == 2">ID：{{ item.related_help_id }}</view>
      </view>
    </view>
  </u-popup>
</template>

<script>
import { copyToClipboard, formatTime } from '@/utils/tools'

export default {
  props: {
    type: {
      type: [Number, String],
      default: 1
    },
    recommendTime: {
      type: String,
      default: ''
    },
    item: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      show: false
    }
  },
  computed: {
    text() {
      return `
      ${
        this.item.related_type === 2 && this.type === 2 && this.item.action === 1
          ? `
        在${this.formatTime(this.recommendTime, 'YYYY-MM-DD HH:mm:ss')}推荐出去的货盘,
        在${formatTime(this.item.created_at, 'YYYY-MM-DD HH:mm:ss')}被[${this.item.nickname}]查看了
      `
          : `
        ${formatTime(this.item.created_at)}
        [${this.item.nickname}]对[商品ID:${this.item.related_id}]
        [{${this.item.product_name ? this.item.product_name : ''}}]操作了${this.actionName(this.item)}
        来源于${
          this.type === 1
            ? formatTime(this.recommendTime, 'YYYY-MM-DD')
            : formatTime(this.recommendTime, 'YYYY-MM-DD HH:mm:ss')
        }推荐的${this.type === 1 ? '单品' : '货盘'}
        ${
          this.type === 1
            ? `${this.item.related_type === 1 ? '单品' : '货盘'}：${this.item.product_name}`
            : `ID：${this.item.related_help_id}`
        }
      `
      }
      `
    }
  },
  methods: {
    onOpen(item) {
      this.show = true
    },
    onCopy(t) {
      copyToClipboard(t, '内容已复制')
    },
    actionName({ action, related_type }) {
      let str = '查看商品详情'
      if (action == 1) {
        str = related_type == 1 ? '查看商品详情' : '查看推荐货盘'
      } else if (action == 2) {
        str = '添加橱窗'
      } else if (action == 3) {
        str = '复制链接'
      } else if (action == 4) {
        str = '免费领样'
      } else if (action == 5) {
        str = '收藏'
      } else if (action == 6) {
        str = '分享赚'
      } else if (action == 7) {
        str = '成本购样'
      }
      return str
    },
    onClose() {
      this.show = false
    },
    formatTime
  }
}
</script>

<style lang="scss" scoped></style>
