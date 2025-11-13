<template>
  <u-popup
    :show="show"
    mode="bottom"
    :safe-area-inset-bottom="false"
    round="16rpx"
    :overlay-style="{
      zIndex: 10090
    }"
    :z-index="10090"
    @close="onClose"
  >
    <div class="flex justify-content-space-between p32">
      <span class="c333 fs36 font-weight-500">商品类目</span>
      <img src="@cdn?0d6e33b999d5" style="width: 48rpx; height: 48rpx" @click="onClose" />
    </div>
    <div style="height: 16rpx; background: #f2f2f2"></div>
    <scroll-view :scroll-x="true" style="height: 100rpx">
      <div class="flex nowrap p24" style="border-bottom: 2rpx solid #f2f2f2">
        <div
          v-for="(item, index) in tabList"
          :key="index"
          :class="['fs28 mr26 font-weight-500 relative', index === tabList.length - 1 ? 'c333' : 'c999']"
          @click="onClickTab(item, index)"
        >
          {{ item.name }}
          <img
            v-if="index !== tabList.length - 1"
            src="@cdn?2dd921a02333"
            style="width: 10rpx; height: 16rpx"
            class="ml10"
          />
          <div
            v-if="index === tabList.length - 1"
            class="absolute br4 bg-FF5628"
            style="bottom: -24rpx; left: 50%; width: 60rpx; height: 8rpx; transform: translateX(-50%)"
          ></div>
        </div>
      </div>
    </scroll-view>
    <scroll-view :scroll-y="true" style="height: 600rpx" class="u-radio-category">
      <u-checkbox-group
        v-model="checkBoxCategory"
        name="id"
        placement="column"
        active-color="#FF5628"
        shape="circle"
      >
        <div
          v-for="item in currentCategory"
          :key="item.id"
          class="flex justify-content-space-between align-items-center pl24 pr24 relative"
          style="height: 88rpx"
        >
          <div
            class="absolute"
            style="top: 0; bottom: 0; left: 0; z-index: 10; width: 500rpx"
            @click="groupChange(item)"
          ></div>
          <div class="flex align-items-center flex-shrink-0">
            <u-checkbox :name="item.id" size="17px"></u-checkbox>
            <div
              :class="[
                'fs28',
                'ml20',
                hasPath(['id'], currentCategoryId[tabList.length - 1])
                  ? currentCategoryId[tabList.length - 1].id === item.id
                    ? 'cff5628'
                    : 'c333'
                  : 'c333'
              ]"
              @click="groupChange(item)"
            >
              {{ item.cat_name }}
            </div>
          </div>
          <div v-if="item.sub_categories.length > 0" class="flex-center" @click="onNext(item)">
            <div style="width: 2rpx; height: 40rpx; background: #f2f2f2"></div>
            <div class="c999 fs28 ml22 mr22">下级</div>
            <img src="@cdn?2dd921a02333" style="width: 10rpx; height: 16rpx" />
          </div>
        </div>
      </u-checkbox-group>
    </scroll-view>
    <div class="pt24 pl24 pr24 safe-area-padding" style="border-top: 2rpx solid #f2f2f2">
      <div class="fs24 c333">
        <span style="color: #babbbc">已选：</span
        >{{
          hasPath(['name'], currentCategoryId[currentCategoryId.length - 1])
            ? currentCategoryId[currentCategoryId.length - 1].name
            : '--'
        }}
      </div>
      <div class="flex-center mt40 pb24">
        <div
          style="width: 252rpx; height: 82rpx; border: 0.7px solid #999"
          class="br44 flex-center fs28 c333 font-weight-600"
          @click="onResetData"
        >
          重置
        </div>
        <div
          style="width: 252rpx; height: 82rpx; border: 2rpx solid #ff5628"
          class="br44 flex-center fs28 cff5628 font-weight-600 ml30"
          @click="onClickSubmit"
        >
          确定
        </div>
      </div>
    </div>
  </u-popup>
</template>

<script>
import { clone, find, hasPath, init, prop, propEq, tail, take } from 'ramda'

export default {
  name: 'SelectCategoryPopup',
  data() {
    return {
      show: false,
      tabList: [
        {
          name: '一级类目',
          id: 0
        }
      ],
      categoryList: [],
      currentCategory: [],
      radioCategory: [],
      currentCategoryId: '',
      checkBoxCategory: []
    }
  },
  computed: {
    // currentCategoryText() {
    //   return this.currentCategory |> find(propEq('id', this.radioCategory)) |> prop('cat_name')
    // }
  },
  watch: {
    currentCategory(newVal) {
      this.checkBoxCategory = [newVal |> find(propEq('id', this.radioCategory[0] ?? 0)) |> prop('id')]
    }
  },
  methods: {
    hasPath,
    onOpen(tabList, selectedCategory) {
      if (tabList[0].cat_name === '全部') {
        this.categoryList = tabList |> tail()
      } else {
        this.categoryList = tabList
      }
      this.currentCategoryId = clone(selectedCategory) ?? []
      this.radioCategory = [selectedCategory[selectedCategory.length - 1]?.id] ?? []
      if (selectedCategory.length > 1) {
        this.funcSelectCategory(
          this.categoryList,
          selectedCategory[selectedCategory.length - 2],
          selectedCategory[selectedCategory.length - 1]
        )
        const num = {
          1: '二级类目',
          2: '三级类目',
          3: '四级类目',
          4: '五级类目'
        }
        this.tabList = [...(selectedCategory |> init()), { id: 0, name: num[selectedCategory.length - 1] }]
      } else {
        this.currentCategory = this.categoryList
      }
      this.show = true
      console.log(this.categoryList, 'categoryList')
    },
    onClose() {
      this.show = false
      this.onResetData()
      this.$emit('onClose')
    },
    groupChange(n) {
      if (this.radioCategory[0] === n.id) {
        this.radioCategory = []
        this.checkBoxCategory = []
        this.currentCategoryId = []
      } else {
        this.radioCategory = [n.id]
        this.checkBoxCategory = [n.id]
        this.currentCategoryId = [
          ...(clone(this.tabList) |> init()),
          { name: this.currentCategory |> find(propEq('id', n.id)) |> prop('cat_name'), id: n.id }
        ]
      }
      console.log(this.currentCategoryId, 'ss11')
    },
    onNext(item) {
      this.currentCategory = item.sub_categories
      const num = {
        1: '二级类目',
        2: '三级类目',
        3: '四级类目',
        4: '五级类目'
      }
      this.tabList[this.tabList.length - 1] = {
        name: item.cat_name,
        id: item.id
      }
      this.tabList.push({
        name: num[this.tabList.length],
        id: item.id
      })
    },
    onClickTab(item, index) {
      if (index === this.tabList.length - 1) return
      if (index === 0) {
        this.currentCategory = this.categoryList
        this.tabList = [
          {
            name: '一级类目',
            id: this.tabList[0].id ?? 0
          }
        ]
        return
      } else {
        this.funcCategoryList(this.categoryList, this.tabList[index - 1])
      }
      const num = {
        1: '二级类目',
        2: '三级类目',
        3: '四级类目',
        4: '五级类目'
      }
      this.tabList = this.tabList |> take(index + 1)
      this.tabList[this.tabList.length - 1].name = num[this.tabList.length - 1]
    },
    funcCategoryList(arr, obj) {
      arr.some((i) => {
        if (i.id === obj.id) {
          this.currentCategory = i.sub_categories
          return true
        } else {
          this.funcCategoryList(i.sub_categories, obj)
        }
      })
    },
    onResetData() {
      this.tabList = [
        {
          name: '一级类目',
          id: 0
        }
      ]
      this.currentCategory = this.categoryList
      this.radioCategory = []
      this.checkBoxCategory = []
      this.currentCategoryId = []
    },
    onClickSubmit() {
      this.$emit('ok', this.currentCategoryId)
      this.onClose()
    },
    funcSelectCategory(arr, select, list) {
      arr.forEach((item, index) => {
        if (select.name === item.cat_name) {
          this.currentCategory = item.sub_categories
        } else {
          this.funcSelectCategory(item.sub_categories, select, list)
        }
      })
    }
  }
}
</script>

<style scoped></style>
