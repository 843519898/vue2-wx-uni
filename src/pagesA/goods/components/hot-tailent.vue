<template>
  <div v-if="hotPersonList.length > 0" class="details-card">
    <div class="details-title">30天热推达人</div>
    <div class="mt40">
      <table class="u-table w100p">
        <tr class="u-tr-th">
          <th>达人名称</th>
          <th>预估销量</th>
          <th>预估销售额</th>
        </tr>
        <tr v-for="(item, index) in hotPersonList" :key="index">
          <td class="table-ellipsis">
            <img :src="item.avatar" style="width: 44rpx; height: 44rpx; border-radius: 50%" />
            <div style="width: 150rpx" class="ellipsis-1 ml6">{{ item.nickname }}</div>
          </td>
          <td>{{ isWhiteUser ? getNumberShow(item.volume) : item.volume_value }}</td>
          <td>{{ isWhiteUser ? getNumberShow(keepTwoFloat(item.amount)) : item.amount_value }}</td>
        </tr>
      </table>
    </div>
  </div>
</template>

<script>
import { getIntelligentPerson } from '@/services/module/person'
import { lastNDay } from '@/utils/date.js'
import { getNumberShow, keepTwoFloat, showToast } from '@/utils/tools'
import { mapGetters } from 'vuex'

export default {
  name: 'HotTailent',
  props: {
    product_id: {
      type: String,
      default: () => {
        return ''
      }
    }
  },
  data() {
    return {
      hotPersonList: []
    }
  },
  computed: {
    ...mapGetters('user', ['isWhiteUser'])
  },
  mounted() {
    this.getIntelligentPerson()
  },
  methods: {
    // 获取热推达人列表
    async getIntelligentPerson() {
      try {
        const { product_id } = this
        const { start_date, end_date } = {
          start_date: lastNDay(30)[0],
          end_date: lastNDay(30)[1]
        }
        const {
          data: { data, errCode, errMsg }
        } = await getIntelligentPerson({
          product_id,
          start_date,
          end_date
        })
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
        this.hotPersonList = data.list ?? []
      } catch (e) {
        console.log(e)
      }
    },
    getNumberShow,
    keepTwoFloat
  }
}
</script>

<style scoped></style>
