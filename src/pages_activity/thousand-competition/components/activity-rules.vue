<template>
  <div class="px-32 py-40 rounded-24 bg-#fff box-border activity-rules-content mb-88">
    <!-- 活动规则标题 -->
    <div class="text-28 font-bold text-#333 mb-40">活动规则</div>

    <!-- 规则内容 -->
    <div class="text-24 text-#666 leading-relaxed">
      <!-- 1. 统计标准 -->
      <div class="mb-6">
        <span class="font-bold">1. 统计标准：</span>
        活动期间（09月25日-10月25日），按您通过蝉选团长链接售出的最终结算GMV进行排名（剔除退款、刷单等异常订单）。
      </div>

      <!-- 2. 中途报名 -->
      <div class="mb-6">
        <span class="font-bold">2. 中途报名：</span>
        若活动中途报名，统计的仍是活动期间(09月25日-10月25日)通过蝉选链接产出的结算GMV，不影响统计。
      </div>

      <!-- 例子 -->
      <div class="text-#FF8D20 mb-6">例：您9月30日报名活动，活动数据统计仍从9月25日开始计算。</div>

      <!-- 3. 无效订单 -->
      <div class="mb-6">
        <span class="font-bold">3. 无效订单：</span>
        通过"分享赚"和"切片渠道"产生的订单，不计入本次活动。
      </div>

      <!-- 4. 多账号说明 -->
      <div class="mb-6">
        <span class="font-bold">4. 多账号说明：</span>
        奖励按单个账号的GMV计算。若多个账号均达标，均可按规则获得相应奖励。
      </div>

      <!-- 5. 奖励发放原则 -->
      <div>
        <div class="font-bold mb-6">5. 奖励发放原则：</div>
        <div class="pl-16">
          <div class="flex items-center mb-8">
            <div class="w-8 h-8 bg-#4E5969 rounded-full mr-12 flex-shrink-0"></div>
            <div>奖励名额有限，按最终结算GMV排名由高至低发放。</div>
          </div>
          <div class="flex items-center">
            <div class="w-8 h-8 bg-#4E5969 rounded-full mr-12 flex-shrink-0"></div>
            <div>成绩并列时，按单个抖音号出单订单数由高至低排名。</div>
          </div>
        </div>
      </div>

      <!-- 6. 数据与排行榜 -->
      <div>
        <span class="font-bold">6. 数据与排行榜：</span>
        页面排行榜为实时预估数据，最终排名以活动结束后23天蝉选公布的结算GMV排行榜为准。
      </div>

      <!-- 7. 奖励发放 -->
      <div>
        <div class="font-bold mb-6">7. 奖励发放：</div>
        <div>所有奖励将在活动结束后23个工作日内发放。</div>
        <div class="pl-16 mt-12">
          <div class="flex items-center mb-6">
            <div class="w-8 h-8 bg-#4E5969 rounded-full mr-12 flex-shrink-0"></div>
            <div>积分 → 发放至您的参赛【蝉选账号】。</div>
          </div>
          <div class="flex items-center mb-6">
            <div class="w-8 h-8 bg-#4E5969 rounded-full mr-12 flex-shrink-0"></div>
            <div>会员 → 充值至您【报名手机号】。</div>
          </div>
          <div class="flex items-center mb-6">
            <div class="w-8 h-8 bg-#4E5969 rounded-full mr-12 flex-shrink-0"></div>
            <div>实物 → 统一安排寄出。</div>
          </div>
          <div class="flex items-center">
            <div class="w-8 h-8 bg-#4E5969 rounded-full mr-12 flex-shrink-0"></div>
            <div>请确保您的蝉选账号与会员手机号一致且状态正常。</div>
          </div>
        </div>
      </div>

      <!-- 8. 注意事项 -->
      <div>
        <span class="font-bold">8. 注意事项：</span>
        严禁刷单、虚假交易等行为，一经发现将取消资格。本活动最终解释权归蝉选所有。
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ActivityRules'
}
</script>

<style lang="scss" scoped>
.activity-rules-content {
  background: #fff;
}
</style>
