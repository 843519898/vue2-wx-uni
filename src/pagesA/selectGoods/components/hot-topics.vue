<template>
  <div>
    <div class="text-28 text-#333 font-600 mt-40">热门专题</div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in hotList"
        :key="index"
        class="rounded-40 bg-#F6F6F6 flex items-center justify-center text-#333 text-24 h-64 border-2 border-solid border-transparent"
        :class="[
          queryParams[item.keyName] === item.value.toString()
            ? 'text-primary bg-#FFF1EE border-2 border-solid border-primary'
            : ''
        ]"
        @click="onClickHot(item)"
      >
        <div class="ellipsis-1">{{ item.name }}</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HotTopics',
  inject: ['getHotList'],
  data() {
    return {
      queryParams: {},
      filterParamsList: ['banner_id']
    }
  },
  computed: {
    hotList() {
      return this.getHotList?.() ?? []
    }
  },
  methods: {
    onClickHot(item) {
      this.queryParams[item.keyName] = this.queryParams[item.keyName] === item.value ? '' : item.value + ''
      this.$forceUpdate()
      this.$emit('changeQueryParams', this.isShowRed(), 4)
    },
    setQueryParams(queryParams) {
      for (let key in queryParams) {
        if (this.filterParamsList.some((obj) => obj === key)) {
          this.queryParams[key] = queryParams[key]
        }
      }
      this.$forceUpdate()
      this.$emit('changeQueryParams', this.isShowRed(), 4)
    },
    getQueryParams() {
      return Object.keys(this.queryParams)
        .filter((key) => this.queryParams[key] !== undefined)
        .reduce((result, key) => {
          result[key] = this.queryParams[key]
          return result
        }, {})
    },
    isShowRed() {
      let show = false
      for (let key in this.queryParams) {
        if (this.queryParams[key]) {
          show = true
        }
      }
      return show
    },
    onReset() {
      this.queryParams = {}
    }
  }
}
</script>
<style scoped lang="scss"></style>
