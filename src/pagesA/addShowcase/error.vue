<template>
  <div class="p24">
    <div v-for="(item, index) in list" :key="index">
      <div class="flex align-items-center">
        <u--image :src="item.avatar_medium || item.avatar" :width="52" :height="52" radius="50%"></u--image>
        <span class="c333 font-weight-500 fs28 ml16">{{ item.author_name }}</span>
      </div>
      <div style="color: #888; background: #f9f9f9" class="br16 p24 fs26 mb32 mt30">
        {{ item.error_msg }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Error',
  data() {
    return {
      list: []
    }
  },
  onLoad() {
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('acceptDataFromOpenerPage', (data) => {
      console.log(data)
      this.list = data?.list
      this.list.map((i) => {
        data?.dataList.some((t) => {
          if (i.access_id === t.access_id) {
            i.avatar_medium = t?.info?.avatar_medium
          }
        })
        return i
      })
    })
  }
}
</script>

<style scoped></style>
