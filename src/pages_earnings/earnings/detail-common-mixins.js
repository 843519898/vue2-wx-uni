import { dateList } from '@/pages_earnings/earnings/enum.js'
import { lastNDay, todayday } from '@/utils/date'
export default {
  data() {
    return {
      dateList,
      minDate: lastNDay(90)[0],
      maxDate: todayday()[0],
      currentDate: 0,
      defaultDate: [],
      chooseDateShow: false,
      pageInfo: {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      },
      loadStatus: 'loading'
    }
  },
  methods: {
    // 初始化数据并请求接口
    async onResetData(queryParams = {}) {
      this.pageInfo = {
        page: 1,
        size: 10,
        total_count: 0,
        total_page: 1
      }
      this.goodsList = []
      this.getApiList(queryParams)
    },
    startDateFunc() {
      return this.currentDate === -1 ? this.defaultDate[0] : this.dateList[this.currentDate].value[0]
    },
    endDateFunc() {
      return this.currentDate === -1
        ? this.defaultDate[this.defaultDate.length - 1]
        : this.dateList[this.currentDate].value[1]
    },
    async confirmDate(e) {
      this.defaultDate = e
      this.chooseDateShow = false
      setTimeout(() => {
        uni.showTabBar()
      }, 500)
      this.currentDate = -1
      let obj = {
        time: [this.startDateFunc(), this.endDateFunc()],
        index: this.currentDate
      }
      await this.getApiTopData()
      this.$refs.orderDetailRef.initEchart()
      this.onResetData()
    }
  }
}
