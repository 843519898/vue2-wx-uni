<template>
  <div>
    <category-search
      :show-search="showSearch"
      @onFocusSearch="onFocusSearch"
      @onCustomSearch="showSearch = false"
      @onSearchCategory="onSearchCategory"
    ></category-search>
    <template v-if="!showSearch">
      <div style="height: 24rpx; background: #f5f5f5"></div>
      <scroll-view :scroll-x="true" style="height: 100rpx">
        <div class="flex nowrap p24" style="border-bottom: 2rpx solid #f2f2f2">
          <div
            v-for="(item, index) in tabList"
            :key="index"
            :class="['fs28 mr26 font-weight-500 relative', 'c999']"
            @click="onClickTab(item, index)"
          >
            {{ item.cat_name }}
            <img src="@cdn?2dd921a02333" style="width: 10rpx; height: 16rpx" class="ml10" />
          </div>
          <div :class="['fs28 mr26 font-weight-500 relative', 'c333']">
            {{ getTabLastName }}
            <div
              class="absolute br4 bg-FF5628"
              style="bottom: -24rpx; left: 50%; width: 60rpx; height: 8rpx; transform: translateX(-50%)"
            ></div>
          </div>
        </div>
      </scroll-view>
      <div>
        <div
          v-for="item in currentCategory"
          :key="item.id"
          class="flex justify-content-space-between align-items-center pl24 pr24 relative"
          style="height: 88rpx"
        >
          <div class="flex align-items-center flex-shrink-0" @click="groupChange(item)">
            <cx-checkbox :list="selectCategory" :check-id="item.id"></cx-checkbox>
            <div :class="['fs28', 'ml20', isColorActive(item) ? 'cff5628' : 'c333']">
              {{ item.cat_name }}
            </div>
          </div>
          <div v-if="item.sub_categories.length > 0" class="flex-center" @click="onNext(item)">
            <div style="width: 2rpx; height: 40rpx; background: #f2f2f2"></div>
            <div class="c999 fs28 ml22 mr22">下级</div>
            <img src="@cdn?2dd921a02333" style="width: 10rpx; height: 16rpx" />
          </div>
        </div>
      </div>
      <div style="height: 170rpx"></div>
      <div class="bottom-button safe-area-padding bg-f">
        <div class="flex justify-content-space-between align-items-center pt20 pb20 pl24 pr24">
          <div class="fs28 c333 ellipsis-1" @click="onClickText">带货方向：{{ showSelectText || '--' }}</div>
          <div>
            <u-button
              type="primary"
              shape="circle"
              color="#FF5628"
              style="font-weight: 600"
              :custom-style="{
                width: '180rpx'
              }"
              @click="onFuncButton()"
              >确定
            </u-button>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import { filter, flatten, indexOf, join, map, pluck, remove, split, tail, take } from 'ramda'
import { getFiveCategoryList } from '@/services/module/column'
import CxCheckbox from '../components/cx-checkbox'
import { batchSaveMyPreferenceCategory, saveMyPreferenceCategory } from '@/services/module/person'
import CategorySearch from './components/category-search'

export default {
  name: 'AddDirection',
  components: { CategorySearch, CxCheckbox },
  data() {
    return {
      tabList: [], // 控制类目当前菜单，最后一级不缓存
      categoryList: [], // 缓存5级类目全部数据
      currentCategory: [], // 当前数据展示控制
      selectCategory: [], // 当前选中数据格式（同接口数据格式）
      showSearch: false, // 控制列表展示状态
      idKey: 0,
      search_str: ''
    }
  },
  computed: {
    getTabLastName() {
      const j = {
        0: '一级类目',
        1: '二级类目',
        2: '三级类目',
        3: '四级类目',
        4: '五级类目'
      }
      return j[this.tabList.length]
    },
    showSelectText() {
      return this.selectCategory |> pluck('cat_name') |> join('、')
    }
  },
  async onLoad(options) {
    console.log('onLoad options', options)
    try {
      this.search_str = options?.search_str ? JSON.parse(decodeURIComponent(options?.search_str)) : ''
      await this.getType()
      const category_id = options?.category_id ? JSON.parse(decodeURIComponent(options?.category_id)) : ''
      console.log('category_id', category_id)
      if (category_id.indexOf('|') === -1) {
        this.funcEditSelect(category_id, options?.id - 0)
      } else {
        this.funcEditMultiple(category_id, options?.id - 0)
      }
    } catch (e) {
      console.log(e)
    }
  },
  methods: {
    funcEditSelect(category_id = '', id = 0) {
      this.idKey = id ?? 0
      if (!category_id) return
      const arr = category_id |> split('、') |> tail() |> map((i) => i - 0)
      const ids = (category_id |> split('、'))[0] |> split('-') |> map((i) => i - 0)
      this.funcInitCategory(0, this.categoryList, ids)
      this.currentCategory.forEach((item) => {
        arr.forEach((t) => {
          if (item.id === t) {
            this.groupChange(item)
          }
        })
      })
    },
    funcEditMultiple(category_id = '', id = 0) {
      this.idKey = id ?? 0
      if (!category_id) return
      category_id.split('|').forEach((item) => {
        this.funcInitMultipleCategory(0, this.categoryList, item |> split('-'), [], [])
      })
    },
    funcInitMultipleCategory(index, list, arr, categoryFather = [], categoryFatherId = []) {
      const idx = arr[index] |> split('、') |> map((i) => i - 0)
      idx.forEach((tId) => {
        list.forEach((item) => {
          if (item.id === tId) {
            if (index < arr.length - 1) {
              categoryFather.push(item.cat_name)
              categoryFatherId.push(item.id)
              this.funcInitMultipleCategory(index + 1, item.sub_categories, arr, categoryFather)
            } else {
              this.selectCategory.push({
                ...item,
                categoryFather: categoryFather,
                categoryFatherId: categoryFatherId
              })
            }
          }
        })
      })
    },
    onClickTab(item, index) {
      console.log(item)
      this.tabList = this.tabList |> take(index)
      this.currentCategory = index === 0 ? this.categoryList : this.tabList[index - 1].sub_categories
    },
    async getType() {
      try {
        const {
          data: { data, errCode }
        } = await getFiveCategoryList({
          deep: 2
        })
        this.currentCategory = data
        this.categoryList = data
      } catch (e) {
        console.log(e)
      }
    },
    onNext(item) {
      this.tabList.push(item)
      this.currentCategory = item.sub_categories
    },
    groupChange(item) {
      if (this.tabList.length === 0) {
        this.selectCategory = this.selectCategory[this.selectCategory.length - 1]?.id === item.id ? [] : [item]
        return
      }
      const idx = this.selectCategory |> pluck('id') |> indexOf(item.id)
      if (idx === -1) {
        this.selectCategory.push({
          ...item,
          categoryFather: this.tabList |> pluck('cat_name'),
          categoryFatherId: this.tabList |> pluck('id')
        })
        const isEven = (n) => (this.currentCategory |> pluck('id') |> indexOf(n.id)) !== -1
        this.selectCategory = this.selectCategory |> filter(isEven)
        console.log(this.selectCategory)
        return
      }
      this.selectCategory = this.selectCategory |> remove(idx, 1)
    },
    async onFuncButton() {
      // if (this.selectCategory.length === 0) {
      //   uni.showToast({
      //     title: '请至少选择一个类目',
      //     icon: 'none'
      //   })
      //   return
      // }
      if (this.idKey) {
        await this.commitEdit()
        return
      }
      if (this.search_str) {
        await this.commitEdit(true)
        return
      }
      try {
        const a = this.selectCategory |> pluck('cat_name') |> join('、')
        const b = this.selectCategory[0]?.categoryFather ?? []
        const fId = this.selectCategory |> pluck('id') |> join('、')
        const fId1 = this.selectCategory[0]?.categoryFatherId ?? []
        uni.$emit('changeCategory', {
          category_name: (b |> join('-')) + (b.length > 0 ? '-' : '') + a,
          category_id: (fId1 |> join('-')) + (fId1.length > 0 ? '-' : '') + fId
        })
        uni.navigateBack({
          delta: 1
        })
      } catch (e) {
        console.log(e)
      }
    },
    async commitEdit(isSearchStr = false) {
      try {
        const a = this.selectCategory |> pluck('cat_name') |> join('、')
        const b = this.selectCategory[0]?.categoryFather ?? []
        const fId = this.selectCategory |> pluck('id') |> join('、')
        const fId1 = this.selectCategory[0]?.categoryFatherId ?? []
        const {
          data: { data, errCode, errMsg }
        } = await saveMyPreferenceCategory({
          id: isSearchStr ? 0 : this.idKey,
          category_name: (b |> join('-')) + (b.length > 0 ? '-' : '') + a,
          category_id: (fId1 |> join('-')) + (fId1.length > 0 ? '-' : '') + fId,
          preference_key: this.search_str
        })
        if (errCode !== 0) {
          uni.showToast({
            title: errMsg,
            icon: 'none'
          })
          return
        }
        uni.showToast({
          title: '编辑成功',
          icon: 'none'
        })
        setTimeout(() => {
          uni.navigateBack({
            delta: 1
          })
        }, 2000)
      } catch (e) {
        console.log(e)
      }
    },
    isColorActive(item) {
      const index = this.selectCategory |> pluck('categoryFatherId') |> flatten() |> indexOf(item.id)
      return index !== -1
    },
    onFocusSearch() {
      this.showSearch = true
    },
    onSearchCategory({ id_path }) {
      this.showSearch = false
      this.tabList = []
      const arr = id_path |> split(',') |> map((i) => i - 0)
      this.funcInitCategory(0, this.categoryList, arr)
    },
    funcInitCategory(index, list, arr) {
      list.forEach((item) => {
        if (item.id === arr[index]) {
          if (index === arr.length - 2) {
            this.currentCategory = item.sub_categories
          }
          if (arr.length === 1) {
            this.currentCategory = this.categoryList
          }
          if (index < arr.length - 1) {
            this.tabList.push(item)
            this.funcInitCategory(index + 1, item.sub_categories, arr)
          } else {
            this.groupChange(item)
          }
        }
      })
    },
    onClickText() {
      console.log(this.selectCategory, 'selectCategory')
      if (this.selectCategory.length === 0) return
      let i = 0
      this.selectCategory.forEach((item) => {
        if (!item.categoryFatherId) {
          i++
        }
      })
      if (i > 1) return
      this.tabList = []
      const list = this.selectCategory[0]?.categoryFatherId ?? []
      if (list.length === 0) {
        this.currentCategory = this.categoryList
      } else {
        this.funcInitList(0, list, this.categoryList)
      }
    },
    funcInitList(index = 0, list, categoryList) {
      categoryList.forEach((item) => {
        if (item.id === list[index]) {
          this.tabList.push(item)
          if (index < list.length - 1) {
            this.funcInitList(index + 1, list, item.sub_categories)
          } else {
            this.currentCategory = item.sub_categories
          }
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.bottom-button {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  box-shadow: 0 -3px 11px -5px rgb(147 147 147 / 15%);
}
</style>
