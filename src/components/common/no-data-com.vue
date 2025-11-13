<template>
  <view>
    <view
      class="flex flex-direction-column text-align-center"
      :style="{ 'padding-top': paddingTop, 'padding-bottom': paddingBottom, backgroundColor: backgroundColor }"
    >
      <image class="box-img" :src="emptyImg" :style="imgStyle"></image>
      <view class="fs28 mt24" :class="subtitle.length ? 'c333' : 'c999'">{{ title }}</view>
      <view v-if="subtitle.length" class="c999 fs28 mt16">{{ subtitle }}</view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'NoDataCom',
  props: {
    title: {
      type: String,
      default: '暂无数据'
    },
    subtitle: {
      type: String,
      default: ''
    },
    paddingTop: {
      type: String,
      default: () => {
        return '120rpx'
      }
    },
    paddingBottom: {
      type: String,
      default: () => {
        return '120rpx'
      }
    },
    backgroundColor: {
      type: String,
      default: () => {
        return '#fff'
      }
    },
    emptyImg: {
      type: [String, Object],
      default: () => require('@cdn?05dfff74e227')
    },
    imgStyle: {
      type: [String, Object],
      default: () => ({})
    }
  }
}
</script>

<style lang="scss" scoped>
.box-img {
  margin: 0 auto;
  //width: 100%;
}
</style>
