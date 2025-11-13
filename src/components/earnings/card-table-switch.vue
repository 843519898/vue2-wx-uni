<template>
  <div class="bg-#F7F8FA rounded-8 p-4 flex group" :class="[tableType === 'card' ? 'card' : 'table-list']">
    <img v-show="tableType === 'card'" src="@cdn?c783480c2cfd" class="w-72 h-48" @click="chooseListType('card')" />
    <img
      v-show="tableType === 'table-list'"
      src="@cdn?c3f104fd8a6a"
      class="w-72 h-48"
      @click="chooseListType('card')"
    />
    <img
      v-show="tableType === 'card'"
      src="@cdn?e3e1c4aa1307"
      class="w-72 h-48"
      @click="chooseListType('table-list')"
    />
    <img
      v-show="tableType === 'table-list'"
      src="@cdn?bbdd7cc39e7f"
      class="w-72 h-48"
      @click="chooseListType('table-list')"
    />
  </div>
</template>

<script>
export default {
  props: {
    defType: {
      default: 'card',
      type: String
    }
  },
  data() {
    return {
      tableType: 'card'
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.tableType = this.defType
    })
  },
  methods: {
    chooseListType(listType) {
      if (listType === this.tableType) return false
      this.tableType = listType
      this.$emit('change', listType)
    }
  }
}
</script>

<style></style>
