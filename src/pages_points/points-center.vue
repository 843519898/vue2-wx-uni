<template>
  <div class="relative page overflow-x-hidden w-screen bg-#F5F5F5">
    <points-header ref="pointsHeaderRef" :is-mall="false" />
    <div class="w-full px-24 bg-#F5F5F5 box-border">
      <points-bubble-collection ref="pointsBubbleCollectionRef" @claimPoint="claimPoint" />
      <points-center-sign-in ref="pointsCenterSignInRef" />
      <points-task ref="pointsTaskRef" />
      <points-exchange-entrance ref="pointsExchangeEntranceRef" />
    </div>
    <get-points-dialog ref="getPointsDialogRef" @refresh="refresh" />
    <div class="pb-safe w-full h-50 bg-#F5F5F5"></div>
  </div>
</template>
<script>
import PointsHeader from '@/pages_points/components/points-header.vue'
import PointsBubbleCollection from '@/pages_points/components/points-bubble-collection.vue'
import PointsCenterSignIn from '@/pages_points/components/points-center-sign-in.vue'
import PointsTask from '@/pages_points/components/points-task.vue'
import PointsExchangeEntrance from '@/pages_points/components/points-exchange-entrance.vue'
import getPointsDialog from '@/pages_points/components/get-points-dialog.vue'
import { shareObj, updateScore } from '@/pages_points/points'
import { mapGetters } from 'vuex'

export default {
  components: {
    PointsExchangeEntrance,
    PointsTask,
    PointsCenterSignIn,
    PointsBubbleCollection,
    PointsHeader,
    getPointsDialog
  },
  data() {
    return {}
  },
  computed: {
    ...mapGetters('user', ['token'])
  },
  onShow() {
    if (this.token) {
      updateScore()
      this.$refs.pointsTaskRef.getList()
      this.$refs.pointsBubbleCollectionRef.getData(true)
      this.$refs.pointsCenterSignInRef.getList()
    }
  },
  onShareAppMessage() {
    this.$refs.pointsTaskRef.shareSuccess()
    return {
      ...shareObj,
      path: `pages_points/points-center`
    }
  },
  methods: {
    claimPoint() {
      this.$refs.getPointsDialogRef.onOpen()
    },
    refresh() {
      this.$refs.pointsBubbleCollectionRef.getData()
    }
  }
}
</script>

<style scoped lang="scss"></style>
