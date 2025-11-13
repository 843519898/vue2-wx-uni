<template>
  <div class="flex justify-content-space-between">
    <div class="flex">
      <cmm-image
        :src="staffInfo.avatar"
        width="128rpx"
        height="128rpx"
        class="rounded-full shrink-0"
        border-radius="50%"
      />
      <div class="flex-1 ml-22">
        <div class="text-#333 ellipsis-2 text-32 leading-44">
          {{ staffInfo.nick_name }}
        </div>
        <div class="mt-16 flex text-24 leading-36 align-items-center">
          <div class="text-#86909C text-24 leading-36">账号绑定数：</div>
          <div class="text-#000 text-28 font-600 ml-4">{{ staffInfo.author_bind_count }}</div>
          <div v-if="staffInfo.member_bind_time" class="text-#86909C text-24 leading-36 ml-48">加入时间：</div>
          <div v-if="staffInfo.member_bind_time" class="text-#4E5969 text-24 ml-4">
            {{ removeChinese(staffInfo.member_bind_time) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { amountNumSplit, ratioFormat } from '../enum'
import { getNumberShow, formatPenny, removeChinese } from '@/utils/tools.js'
export default {
  props: {
    staffInfo: {
      default: () => {},
      type: Object
    }
  },
  methods: {
    amountNumSplit,
    ratioFormat,
    getNumberShow,
    formatPenny,
    removeChinese
  }
}
</script>

<style lang="scss" scoped>
.tag-bg {
  background: linear-gradient(265deg, #fff7f1 -14.93%, #ffe0d5 89.95%, #ffede3 89.95%);
  border: 0.5px solid #ffd9cc;
  opacity: 0.5;
}
</style>
