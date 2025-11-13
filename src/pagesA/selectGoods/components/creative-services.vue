<template>
  <div>
    <div class="text-28 text-#333 font-600 mt-40">创作服务</div>
    <div class="grid grid-cols-3 gap-20 mt-20">
      <div
        v-for="(item, index) in creative_services7_list"
        :key="index"
        class="rounded-40 bg-#F6F6F6 flex items-center justify-center text-#333 text-24 h-64 border-2 border-solid border-transparent"
        :class="[
          queryParams[item.keyValue] === item.value
            ? 'text-primary bg-#FFF1EE border-2 border-solid border-primary'
            : ''
        ]"
        @click="onClickPrice(item)"
      >
        {{ item.name }}
      </div>
    </div>
  </div>
</template>

<script>
import { creative_services7_list } from '../../myDirection/selectList'

export default {
  name: 'CreativeServices',
  data() {
    return {
      creative_services7_list,
      queryParams: {},
      filterParamsList: ['has_flow_reward', 'has_ispiration', 'jx_material_status']
    }
  },
  methods: {
    onClickPrice(item, onResetData = false, isGetDomHeight = false) {
      if (this.queryParams[item.keyValue] === item.value) {
        this.queryParams[item.keyValue] = undefined
      } else {
        this.queryParams[item.keyValue] = item.value
      }
      this.$forceUpdate()
      if (isGetDomHeight) {
        this.$emit('isGetDomHeight')
      }
      this.$emit('changeQueryParams', this.isShowRed(), 3)
    },
    setQueryParams(queryParams) {
      for (let key in queryParams) {
        if (this.filterParamsList.some((obj) => obj === key)) {
          this.queryParams[key] = queryParams[key]
        }
      }
      this.$forceUpdate()
      this.$emit('changeQueryParams', this.isShowRed(), 3)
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
