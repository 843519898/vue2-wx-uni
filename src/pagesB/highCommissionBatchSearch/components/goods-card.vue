<template>
  <div class="h-184 mt-28 pt-32 pb-32 pl-24 pr-24 rounded-16 bg-white flex items-center box-border">
    <!--选择器-->
    <div class="mr-32" @click.stop="onCheckBox">
      <cx-a-checkbox
        ref="cxACheckboxRef"
        :list="isCheckValue"
        :check-id="item.id"
        :width="34"
        :height="34"
        :border-line="4"
        background-color="#FF3433"
      ></cx-a-checkbox>
    </div>
    <div class="m-0 w-full h-full flex justify-between">
      <!--商品图-->
      <img
        :src="item.product_image"
        alt=""
        class="w-120 h-120 rounded-8 flex-none flex-shrink-0"
        @click="onClickDetail(item)"
      />
      <!--商品标题及信息-->
      <div class="ml-16 w-full h-full flex flex-col justify-between" @click="onClickDetail(item)">
        <div class="text-24 text-[#111]">{{ item.product_title }}</div>
        <!--价格及佣金-->
        <div class="flex justify-between">
          <!--价格-->
          <div class="flex text-20 items-end">
            <span class="text-20 pb-5.3">¥</span>
            <span class="text-24 num-font text-[#333] font-bold ml-4">{{
              isShowSensitivePrice ? item.price : '??.?'
            }}</span>
          </div>
          <!--佣金-->
          <div class="flex">
            <span class="text-24 text-[#AAAAAA] flex items-center mr-8">公开{{ item.cos_ratio }}%</span>
            <div
              v-if="item.jx_status === 2"
              class="pl-12 pr-12 text-24 text-[#FF5628] flex items-center rounded-4 bg-gradient-to-r from-[#FFEDE3] to-[#FFF7F1] outline-4 outline-[#FFD9CC]"
            >
              蝉选高佣
              <span class="text-28 num-font font-bold ml-16">{{ item.activity_cos_ratio }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import CxACheckbox from './cxA-checkbox.vue'
import { findIndex, pluck, propEq, remove } from 'ramda'
import { mapGetters } from 'vuex'

export default {
  name: 'GoodsCard',
  components: { CxACheckbox },
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    isCheckAll: {
      type: Array,
      default: () => []
    },
    noSelectList: {
      type: Array,
      default: () => []
    },
    isClickAllCheckBox: {
      type: Number,
      default: () => 1
    },
    value: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    ...mapGetters('user', ['isShowSensitivePrice']),
    isCheckValue() {
      const idx = this.noSelectList |> pluck('id') //拿到未选中的商品id
      if (this.isClickAllCheckBox === 1) {
        const idxSelect = this.value |> pluck('id')
        if (idxSelect.indexOf(this.item.id) !== -1) {
          return [
            {
              id: this.item.id,
              product_id: this.item.product_id
            }
          ]
        }
        return []
      }
      if (this.isClickAllCheckBox === 2) {
        return [
          {
            id: this.item.id,
            product_id: this.item.product_id
          }
        ]
      } else if (idx.indexOf(this.item.id) === -1) {
        return [
          {
            id: this.item.id,
            product_id: this.item.product_id
          }
        ]
      } else {
        return []
      }
    }
  },
  methods: {
    onCheckBox() {
      if (this.isCheckValue.length > 0) {
        if (this.isClickAllCheckBox === 1) {
          const idx = this.value |> findIndex(propEq('id', this.item.id))
          this.$emit('input', this.value |> remove(idx, 1))
        } else if (this.isClickAllCheckBox === 3 || this.isClickAllCheckBox === 2) {
          this.$emit('onNoSelectGoods', this.item)
          this.$emit('onChangeIsClickAllCheckBox', 3)
        }
      } else {
        // 要勾选上
        if (this.isClickAllCheckBox === 1) {
          this.$emit('input', [...this.value, this.item])
        } else if (this.isClickAllCheckBox === 3) {
          this.$emit('onNoDelSelectGoods', this.item)
          this.$emit('onChangeIsClickAllCheckBox', 3)
        }
      }
    },
    onClickDetail() {
      this.$emit('onClickDetail', this.item)
    }
  }
}
</script>
<style scoped lang="scss"></style>
