<template>
  <div class="px-30">
    <div class="mt-32">
      <div class="flex items-center text-#333 text-28">
        <div>新人成长赛参赛要求：</div>
        <div class="font-500">抖音达人带货等级L0~L2</div>
      </div>
      <div class="flex items-center text-#333 text-28">
        <div>达人冲刺赛参赛要求：</div>
        <div class="font-500">抖音达人带货等级L3~L4</div>
      </div>
      <div class="flex items-center text-#333 text-28">
        <div>大神赛参赛要求：</div>
        <div class="font-500">抖音达人带货等级L5及以上</div>
      </div>
      <div class="text-#666 text-28 mt-24">报名信息一经填写无法更改，带货等级不符合要求将无法领奖。</div>
      <div class="bg-#f1f1f1 h-2 w-full my-32"></div>
      <div class="text-#333 text-36">操作指南</div>
      <div class="flex mt-52">
        <img src="@cdn?41f99213f58a" class="w-110 h-110" />
        <div
          class="w-558 h-156 bg-white rounded-16 ml-22 pt-16 pr-10 pb-20 pl-30 text-#666 text-28 flex flex-direction-column justify-between box-border"
          style="box-shadow: 0 0 10px 0 rgb(0 0 0 / 8%)"
        >
          <div>您可以在抖音</div>
          <div class="flex items-center">
            【我-右上角“<img src="@cdn?f16c2162ff4d" class="w-40 h-40 mx-8" />”-
            <span class="#333">抖音创作者中心</span>】
          </div>
          <div>页面中，查看并核对带货等级。</div>
        </div>
      </div>
      <div class="mt-26 flex">
        <img src="@cdn?e77e13558b61" class="w-50 h-2000 mr-50 ml-30" />
        <div class="flex-1">
          <img src="@cdn?f99819a4f921" class="mt-22 w-560 h-518" />
          <img src="@cdn?3e36ebb79912" class="mt-48 w-560 h-672" />
          <img src="@cdn?dd4daef39dc5" class="mt-48 w-560 h-546" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Guide',
  onLoad(e) {
    console.log('e', e)
  }
}
</script>

<style scoped lang="scss"></style>
