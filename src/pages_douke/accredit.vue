<template>
  <div class="pb-120 page-bg-f5">
    <div class="p-24 relative">
      <template v-for="(item, index) in tableData">
        <AccreditItem
          :key="index"
          :item="item"
          @refreshList="getList(true)"
          @refreshDefault="refreshDefault"
          @showAddAccredit="addAccredit"
          @editAccredit="editAccredit"
        />
      </template>
      <no-data-com v-if="!loading && tableData.length === 0" title="暂无授权"></no-data-com>
    </div>
    <bottom-fixed>
      <div class="pt-18 pb-18 pl-24 pr-24 block">
        <div
          class="h-86 bg-[#ff5628] rounded-[86px] text-center leading-[86px] text-[#fff] text-[32px] font-600"
          @click="addAccredit(0)"
        >
          添加授权
        </div>
      </div>
    </bottom-fixed>
    <AddAccreditPop ref="AddAccreditPopRef" />
    <EditAccreditPop ref="EditAccreditPopRef" @success="getList(true)" />
  </div>
</template>

<script>
import { doukeEmpowerList, doukeEmpowerDefault } from '@/services/module/douke.js'
import AccreditItem from './components/accredit-list-items.vue'
import bottomFixed from '@/components/common/bottom-fixed.vue'
import AddAccreditPop from './components/add-accredit-pop.vue'
import EditAccreditPop from './components/edit-accredit-pop.vue'
export default {
  components: { AccreditItem, bottomFixed, AddAccreditPop, EditAccreditPop },
  data() {
    return {
      tableData: [],
      pageInfo: {
        page: 1,
        size: 30,
        total_count: 0
      },
      formData: {
        douke_name: ''
      },
      loading: true
    }
  },
  mounted() {
    this.getList()
  },
  async onPullDownRefresh() {
    console.log('refresh')
    await this.getList(true)
    uni.stopPullDownRefresh()
  },
  methods: {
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
        if (isFirstPage) {
          this.tableData = []
          this.pageInfo.page = 1
        }
        const formData = {
          ...this.formData,
          ...this.pageInfo
        }
        const {
          data: { data, errCode, errMsg }
        } = await doukeEmpowerList(formData)
        if (errCode === 0) {
          this.tableData = data.list
          this.pageInfo.total_count = data.page_info.total_count
        } else {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.loading = false
      }
    },
    addAccredit(addOrEdit = 0) {
      this.$refs.AddAccreditPopRef.open(addOrEdit)
    },
    editAccredit(row) {
      this.$refs.EditAccreditPopRef.open(row)
    },
    refreshDefault(editRow) {
      this.tableData.forEach((item, index) => {
        if (item.identifying == editRow.identifying) {
          this.tableData[index].if_default = 1
        } else {
          this.tableData[index].if_default = 0
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped></style>
