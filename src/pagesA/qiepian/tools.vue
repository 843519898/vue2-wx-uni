<template>
  <div class="page page-background-F5F5F5">
    <div class="pl24 pt24 pr24">
      <div
        v-for="(item, index) in showList"
        :key="index"
        class="item-card flex"
        @click="qiepianToolsClick(item.type)"
      >
        <u-image class="cover" width="280rpx" height="160rpx" radius="16rpx" :src="item.cover"></u-image>
        <div class="flex flex-direction-column justify-content-space-between ml20">
          <div class="c333 fs28 font-weight-600">{{ item.title }}</div>
          <div class="c999 fs24">{{ item.useFont }}</div>
        </div>
      </div>
    </div>
    <ChanjianDialog ref="ChanjianDialogRef" />
    <PeiyinDialog ref="PeiyinDialogRef" />
  </div>
</template>

<script>
import ChanjianDialog from './components/chanjian-dialog.vue'
import PeiyinDialog from './components/peiyin-dialog.vue'
import { trackEvent } from '@/common/event'
export default {
  components: { ChanjianDialog, PeiyinDialog },
  data() {
    return {
      isShowChanjian: false,
      list: [
        {
          title: '蝉剪·切片工具',
          cover: require('@cdn?272e794ad9d5'),
          useFont: '221人用过',
          type: 'chanjian'
        },
        {
          title: '配音工具',
          cover: require('@cdn?4075e64a5d89'),
          useFont: '221人用过',
          type: 'peiyin'
        }
      ]
    }
  },
  computed: {
    showList() {
      if (this.isShowChanjian) return this.list
      return [this.list[1]]
    }
  },
  onLoad(options) {
    this.isShowChanjian = options.showqiepian == 'true' ? true : false
  },
  methods: {
    qiepianToolsClick(type) {
      console.log({ type })
      this[type]()
    },
    chanjian() {
      trackEvent('SectionWorkbenchTool', 'Click', '', 1)
      this.$refs.ChanjianDialogRef.open()
    },
    peiyin() {
      trackEvent('SectionWorkbenchTool', 'Click', '', 2)
      this.$refs.PeiyinDialogRef.open()
    }
  }
}
</script>

<style lang="scss" scoped>
.item-card {
  &:not(:first-child) {
    margin-top: 24rpx;
  }
  // height: 208rpx;
  padding: 24rpx;
  background: #fff;
  border-radius: 24rpx;

  .cover {
    width: 280rpx;
    height: 160rpx;
    border-radius: 16rpx;
  }
}
</style>
