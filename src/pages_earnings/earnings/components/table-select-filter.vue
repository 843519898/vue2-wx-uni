<template>
  <div
    class="flex text-24 align-items-center group"
    :class="{ check: currentObj.id && defaultObj.id !== currentObj.id }"
    @click="show = true"
  >
    <div v-if="!currentObj.id || defaultObj.id === currentObj.id" class="text-#86909C">
      按{{ defaultObj.label }}
    </div>
    <div v-else class="text-#ff5628">按{{ currentObj.label }}</div>
    <img
      v-show="!(currentObj.id && defaultObj.id !== currentObj.id)"
      src="@cdn?cb2aafcc9d03"
      class="ml-10 w-15 h-10"
    />
    <img
      v-show="currentObj.id && defaultObj.id !== currentObj.id"
      src="@cdn?4bc5e78867bb"
      class="ml-10 w-15 h-10"
    />
    <u-picker :show="show" :columns="tableFilterList" key-name="label" @confirm="confirm" @cancel="closePicker" />
  </div>
</template>

<script>
import { tableFilterList } from '../enum'
export default {
  props: {
    defaultObj: {
      default: () => {
        return {
          label: '',
          id: ''
        }
      },
      type: Object
    },
    filterList: {
      default: () => [],
      type: Array
    }
  },
  data() {
    return {
      currentObj: {
        label: '',
        id: ''
      },
      show: false
    }
  },
  computed: {
    tableFilterList() {
      console.log(this.filterList)
      return this.filterList.length > 0 ? this.filterList : tableFilterList
    }
  },
  methods: {
    confirm(val) {
      const chooseObj = val.value[0]
      this.currentObj = chooseObj
      this.$emit('change', chooseObj)
      this.show = false
    },
    closePicker() {
      this.show = false
    }
  }
}
</script>
