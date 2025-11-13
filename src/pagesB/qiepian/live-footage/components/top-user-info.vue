<template>
  <div class="flex justify-content-space-between align-items-center">
    <div class="flex align-items-center">
      <img :src="detailsInfo.cooperation_author_avatar" class="w-60 h-60 rounded-[50%]" />
      <div class="ml-16 flex text-26 font-600">
        <div class="max-w-200 text-ellipsis overflow-hidden">{{ detailsInfo.cooperation_author_name }}</div>
        <div class="ml-4">切片素材</div>
      </div>
    </div>
    <div class="flex align-items-center" @click="videoFootage">
      <div class="text-26 font-400 c333">全部视频素材</div>
      <img src="@cdn?bc94a33da488" class="ml-8 w-6 h-12" />
    </div>
  </div>
</template>

<script>
export default {
  props: {
    detailsInfo: {
      default: () => {},
      type: Object
    }
  },
  methods: {
    videoFootage() {
      this.$emit('videoFootage')
    }
  }
}
</script>

<style></style>
