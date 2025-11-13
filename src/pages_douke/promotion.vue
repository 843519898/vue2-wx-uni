<template>
  <div class="pb-120 page-bg-f5">
    <div class="top-fixed-box bg-[#fff] z-10">
      <div class="p-24 block flex justify-between items-center">
        <div class="text-[#333] text-[26px] font-400">授权抖客号：{{ doukeName }}</div>
        <div class="flex align-center" @click="chooseAcc">
          <img src="@cdn?d17921502bb7" class="w-32 h-32" alt="" />
          <div class="ml-8 text-[#FF5628] text-[22px]">切换</div>
        </div>
      </div>
    </div>
    <div class="pt-104 pb-120 pl-24 pr-24 relative">
      <template v-for="(item, index) in tableData">
        <PromotionListItems
          :key="index"
          :item="item"
          @refreshDefault="refreshDefault"
          @editPromotion="editPromotion"
        />
      </template>
      <no-data-com v-if="!loading && tableData.length === 0" title="暂无推广位"></no-data-com>
    </div>

    <bottom-fixed>
      <div class="pt-18 pb-18 pl-24 pr-24 block">
        <div
          class="h-86 bg-[#ff5628] rounded-[86px] text-center leading-[86px] text-[#fff] text-[32px] font-600"
          @click="addPromotion"
        >
          添加推广位
        </div>
      </div>
    </bottom-fixed>

    <ChooseAccreditPop ref="ChooseAccreditPopRef" :list="empowerList" @choose="chooseEmit" />
    <AddEditPromotePop ref="AddEditPromotePopRef" :empower-list="empowerList" @success="delaySuccessGetList" />
  </div>
</template>

<script>
import { doukePromotionList, doukeEmpowerList, doukePromotionEdit } from '@/services/module/douke.js'
import PromotionListItems from './components/promotion-list-items.vue'
import ChooseAccreditPop from './components/choose-accredit-pop.vue'
import bottomFixed from '@/components/common/bottom-fixed.vue'
import AddEditPromotePop from './components/add-edit-promotion-pop.vue'
export default {
  components: { PromotionListItems, ChooseAccreditPop, bottomFixed, AddEditPromotePop },
  data() {
    return {
      tableData: [],
      empowerList: [],
      pageInfo: {
        page: 1,
        size: 30,
        total_count: 0
      },
      formData: {
        identifying: ''
      },
      loading: true
    }
  },
  computed: {
    doukeName() {
      if (this.formData.identifying) {
        return this.empowerList.find((item) => item.identifying == this.formData.identifying).douke_name
      }
      return ''
    }
  },
  mounted() {
    this.getAccreditList()
  },
  async onPullDownRefresh() {
    console.log('refresh')
    await this.getList(true)
    uni.stopPullDownRefresh()
  },
  methods: {
    async getAccreditList() {
      try {
        this.loading = true
        const formData = {
          page: 1,
          size: 100
        }
        const {
          data: { data, errCode, errMsg }
        } = await doukeEmpowerList(formData)
        if (errCode === 0) {
          this.empowerList = data.list
          if (this.empowerList.length > 0) {
            const finItem = this.empowerList.find((item) => item.if_default == 1)
            this.formData.identifying = finItem.identifying
            this.getList(true)
          } else {
            this.loading = false
          }
        } else {
          this.loading = false
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
        }
      } catch (e) {
        console.log(e)
      } finally {
        // this.loading = false
      }
    },
    changGetList() {
      this.getList(true)
    },
    pageChange(page) {
      this.pageInfo.page = page
      this.getList()
    },
    async getList(isFirstPage = false) {
      try {
        this.loading = true
        this.tableData = []
        if (isFirstPage) {
          this.pageInfo.page = 1
        }
        const formData = {
          ...this.formData,
          ...this.pageInfo
        }
        const {
          data: { data, errCode, errMsg }
        } = await doukePromotionList(formData)
        if (errCode === 0) {
          this.tableData = data.list
          this.pageInfo.total_count = data.page_info.total_count
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          this.pageInfo.total_count = 0
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    matchDoukeName(identifying) {
      const idx = this.empowerList.find((item) => item.identifying == identifying)
      if (idx) {
        return idx.douke_name
      }
      return ''
    },
    addPromotion() {
      this.$refs.AddEditPromotePopRef.open()
    },
    editPromotion(rowInfo) {
      this.$refs.AddEditPromotePopRef.open(rowInfo)
    },
    deletePromotion(rowInfo) {
      this.$refs.DeletePromotionDialog.open(rowInfo)
    },
    async setDefault(rowInfo) {
      if (rowInfo.if_default == 1) return false
      let formData = clone(rowInfo)
      formData.if_default = true
      const {
        data: { data, errCode, errMsg }
      } = await doukePromotionEdit(formData)
      if (!errCode) {
        uni.showToast({
          title: '设置默认成功',
          icon: 'none'
        })
        this.getList()
      } else {
        uni.showToast({
          title: errMsg,
          icon: 'none'
        })
      }
    },
    delaySuccessGetList() {
      this.loading = true
      setTimeout(() => {
        this.changGetList()
      }, 1000)
    },
    refreshDefault(editRow) {
      this.tableData.forEach((item, index) => {
        if (item.pid == editRow.pid) {
          this.tableData[index].if_default = 1
        } else {
          this.tableData[index].if_default = 0
        }
      })
    },
    chooseAcc() {
      this.$refs.ChooseAccreditPopRef.open(this.formData.identifying)
    },
    chooseEmit(id) {
      if (this.formData.identifying == id) return false
      this.formData.identifying = id
      this.getList(true)
    }
  }
}
</script>

<style lang="scss" scoped>
.top-fixed-box {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  box-shadow: 0 3px 11px 5px rgb(147 147 147 / 15%);
}
</style>
