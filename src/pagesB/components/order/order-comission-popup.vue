<template>
  <div class="u-popup-zindex-10100">
    <u-popup :show="show" mode="bottom" round="16rpx" @close="onClose">
      <div class="flex-between pt44 pl32 pr32 pb40">
        <div class="flex-center c333 fs34 font-weight-600">
          <div style="width: 400rpx" class="flex-shrink-0 ellipsis-1">{{ title }}</div>
          <div>的佣金信息</div>
        </div>
        <img src="@cdn?0ab140cda14f" style="width: 32rpx; height: 32rpx" @click="onClose" />
      </div>
      <div class="pl32 pr32 br4 overflow-hidden">
        <table class="u-table w100p">
          <tr class="u-tr-th">
            <th>抖音名称</th>
            <th>佣金比例</th>
            <th>最新出单时间</th>
          </tr>
          <tr v-for="(item, index) in table" :key="index">
            <td class="table-ellipsis">
              <div style="width: 150rpx" class="ellipsis-1">{{ item.nickname }}</div>
            </td>
            <td>{{ item.is_jx_product ? '蝉选高佣' : '佣金比例' }}{{ item.cos_ratio / 100 }}%</td>
            <td>{{ item.pay_success_time_str }}</td>
          </tr>
        </table>
      </div>
    </u-popup>
  </div>
</template>

<script>
export default {
  name: 'OrderComissionPopup',
  data() {
    return {
      show: false,
      title: '',
      table: []
    }
  },
  methods: {
    onOpen(item) {
      this.title = item?.title ?? ''
      this.table = item?.cos_ratio_detail ?? []
      this.show = true
    },
    onClose() {
      this.show = false
    }
  }
}
</script>

<style scoped></style>
