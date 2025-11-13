<template>
  <web-view v-if="url" :src="url"></web-view>
</template>

<script>
import { getAppInlineH5Url } from '@/utils/tools'

export default {
  name: 'Rules',
  data() {
    return {
      url: ''
    }
  },
  mounted() {
    this.url = `${getAppInlineH5Url()}/wx/lottery-rules`
  }
}
</script>

<style scoped></style>
