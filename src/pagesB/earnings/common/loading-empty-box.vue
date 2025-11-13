<template>
  <div :class="{ 'pt-10 pb-80': !isEmptyList }">
    <no-data-com
      v-if="isEmptyList"
      :padding-top="emptyPaddingTop"
      :empty-img="emptyImg"
      :background-color="backgroundColor"
      img-style="width: 240rpx; height: 240rpx"
    ></no-data-com>
    <u-loadmore
      v-if="!isEmptyList && showMore"
      :status="loadingStatus"
      icon-color="#FF7752"
      @loadmore="loadmore"
    />
  </div>
</template>

<script>
export default {
  props: {
    loading: {
      default: false,
      type: Boolean
    },
    total: {
      default: -1,
      type: Number
    },
    listLength: {
      default: -1,
      type: Number
    },
    showMore: {
      default: true,
      type: Boolean
    },
    emptyPaddingTop: {
      default: '20rpx',
      type: [String]
    },
    backgroundColor: {
      default: '#f5f5f5',
      type: [String]
    }
  },
  computed: {
    loadingStatus() {
      if (this.loading) return 'loading'
      if (this.listLength < this.total && this.total > 0) return 'loadmore'
      return 'nomore'
    },
    isEmptyList() {
      return this.loadingStatus === 'nomore' && this.listLength == 0
    },
    emptyImg() {
      return require('@cdn?9f19b2d4a979')
    }
  },
  methods: {
    loadmore() {
      this.$emit('loadmore')
    }
  }
}
</script>

<style></style>
