<template>
  <div>
    <div>头部详情</div>
    <u-tabs :list="tabList" :current="current" line-color="#FF5628" :height="45" @change="change"></u-tabs>
    <storyboard-material v-if="current === 0"></storyboard-material>
    <creative-inspiration v-if="current === 2"></creative-inspiration>
    <flow-guide v-if="current === 1"></flow-guide>
  </div>
</template>

<script>
import CreativeInspiration from './components/creative-inspiration'
import FlowGuide from './components/flow-guide'
import StoryboardMaterial from './components/storyboard-material'

export default {
  name: 'Detail',
  components: { StoryboardMaterial, FlowGuide, CreativeInspiration },
  data() {
    return {
      current: 0,
      tabList: [
        {
          name: '分镜素材'
        },
        {
          name: '创意灵感'
        },
        {
          name: '投流指导'
        }
      ]
    }
  },
  methods: {
    change({ index }) {
      this.current = index
    }
  }
}
</script>

<style scoped></style>
