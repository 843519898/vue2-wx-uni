<template>
  <div class="table-container relative overflow-hidden">
    <div ref="tableHeaderRef" class="w-full overflow-y-auto flex">
      <div class="dynamic-scroller flex-1 relative">
        <!-- 头部 -->
        <div class="flex bg-#F2F3F5 rounded-4 relative items-stretch">
          <div
            v-for="(item, index) in dynamicColumns"
            :key="index"
            class="header-th text-24 leading-36 py-20 pr-32"
            :class="{
              'flex-1': !item.width && dynamicColumns.length <= 3,
              'pl-32 sticky left-0 bg-#F2F3F5': index === 0
            }"
            :style="{
              'text-align': item.align ? item.align : 'center',
              width: item.setWidth
            }"
          >
            {{ item.title }}
          </div>
        </div>
        <!-- 表格内容 -->
        <div
          v-for="(row, rowIndex) in tableData"
          :key="rowIndex"
          class="flex items-stretch"
          :class="[rowIndex % 2 === 0 ? 'odd-row' : 'even-row']"
          @click="$emit('click-item', row)"
        >
          <div
            v-for="(item, index) in dynamicColumns"
            :key="index"
            class="text-24 leading-36 py-24 pr-32 text-#333 overflow-x-hidden break-words content-center"
            :class="{
              'flex-1': !item.width && dynamicColumns.length <= 3,
              'pl-32': index == 0,
              'sticky left-0': index === 0,
              'odd-row': index === 0 && rowIndex % 2 === 0,
              'even-row': index === 0 && rowIndex % 2 !== 0
            }"
            :style="{
              'text-align': item.align ? item.align : 'center',
              width: item.setWidth,
              'font-weight': item.fontWeight ? item.fontWeight : 400
            }"
          >
            <div v-if="!item.isHtml">
              {{ row[item.field] }}
            </div>
            <div v-else v-html="row[item.field]"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// import { DynamicScroller, DynamicScrollerItem } from 'vue-virtual-scroller'

export default {
  components: {
    // DynamicScroller,
    // DynamicScrollerItem
  },
  props: {
    columns: {
      type: Array,
      required: true
    },
    tableData: {
      type: Array,
      required: true
    },
    fixedLeftCount: {
      type: Number,
      default: 0
    },
    fixedRightCount: {
      type: Number,
      default: 0
    },
    defRowWidth: {
      type: [Number, String],
      default: 100
    }
  },
  data() {
    return {
      tableWidth: 343 // 默认值，要计算
    }
  },
  computed: {
    dynamicColumns() {
      return this.columns.map((item, index) => {
        return {
          ...item,
          setWidth: this.getColumnWidth(item, index, this.columns.length)
        }
      })
    }
  },
  mounted() {
    const tableWidth = this.$refs.tableHeaderRef?.getBoundingClientRect().width
    this.tableWidth = tableWidth
  },
  methods: {
    getColumnWidth({ width = null }, itemIndex = 0, rowLength = 0) {
      // 有设置宽度返回宽度
      if (width) return width + 'px'
      //   下面是没有设置宽度的默认计算
      // 如果是最后一个元素且没有设置宽度，就自适应
      if (itemIndex && rowLength == itemIndex + 1 && rowLength === 3) {
        let hasWidthNum = 0
        let hasWidthCount = 0
        this.columns.forEach((element) => {
          if (element.width) {
            hasWidthNum++
            hasWidthCount = hasWidthCount + element.width
          }
        })
        if (hasWidthNum === 1) {
          if ((this.tableWidth - hasWidthCount) / 2 > this.defRowWidth) {
            return (this.tableWidth - hasWidthCount) / 2 + 'px'
          }
          return this.defRowWidth + 'px'
        }
      }
      // 有固定列 - 设置默认宽度
      if (this.fixedLeftCount) return this.defRowWidth + 'px'
      // 列表长度大于4，默认宽度设置固定值
      if (rowLength > 3) {
        return this.defRowWidth + 'px'
      }
      // 如果有固定元素且没有设置宽度，就默认宽度

      return Math.floor(this.tableWidth / rowLength - 20) + 'px'
    }
  }
}
</script>

<style lang="scss" scoped>
.table-container {
  display: flex;

  .header-th {
    color: #666;
  }
}

.fixed-left,
.fixed-right {
  flex: 0 0 auto;
  background-color: #f2f2f2;
}

.scrollable {
  overflow-x: auto;
}

table {
  border-collapse: collapse;
}

th,
td {
  padding: 8px;
  text-align: center;
}

th {
  background-color: #f2f2f2;
}

.even-row {
  background-color: #f9f9f9;
}

.odd-row {
  background-color: #fff;
}

.fix-row-shadow {
  border-right: 1px solid rgb(0 0 0 / 12%);
}
</style>
