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
            <th>佣金变化类型</th>
            <th>时间</th>
            <th>操作</th>
          </tr>
          <tr>
            <td class="table-ellipsis">
              <div class="flex items-center">
                {{ detailItem.title }} <img src="@cdn?b4f96032025c" class="w-32 h-32 ml-4" />
              </div>
            </td>
            <td>{{ detailItem.push_time }}</td>
            <td>
              <span class="text-primary" @click.stop="onGoDetail">查看详情</span>
            </td>
          </tr>
          <tr>
            <td class="table-ellipsis">
              <div class="flex items-center">
                <span>商品可提佣</span>
                <img src="@cdn?d5775a186efe" alt="" class="w-12 h-10" />
                <span class="text-primary">{{ item.activity_cos_ratio }}%</span>
              </div>
            </td>
            <td>-</td>
            <td>
              <span class="text-primary" @click.stop="onChangeCommission">立即提佣</span>
            </td>
          </tr>
        </table>
      </div>
    </u-popup>
  </div>
</template>

<script>
import { monitorDetail } from '@/services/module/product'
import { addStoreChangeAuthorV3 } from '@/services/module/store'
import { clone } from 'ramda'

export default {
  name: 'ErrorCommissionPopup',
  data() {
    return {
      show: false,
      detailItem: {},
      title: '',
      item: {}
    }
  },
  methods: {
    onOpen(item) {
      this.item = clone(item)
      this.title = this.item?.product_name?.substring(0, 8) + '...的佣金信息'
      this.getTable(item)
      this.show = true
    },
    onClose() {
      this.show = false
    },
    async getTable({ snapshot_id }) {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await monitorDetail({
          id: snapshot_id + ''
        })
        this.detailItem = data ?? {}
      } catch (e) {
        console.log(e)
      }
    },
    onGoDetail() {
      uni.navigateTo({
        url: `/pagesB/notice/index?id=${this.item?.snapshot_id}`
      })
    },
    async onChangeCommission() {
      try {
        const {
          data: { data, errCode, errMsg }
        } = await addStoreChangeAuthorV3({
          add_source: 4,
          from_index: 1108,
          products: [
            {
              access_ids: [this.item.access_id],
              cx_activity_url: this.item.cx_activity_url,
              product_id: this.item.product_id
            }
          ]
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '提佣成功',
          icon: 'none'
        })
      } catch (e) {
        console.log('e', e)
      }
    }
  }
}
</script>

<style scoped></style>
