<template>
  <div class="h-400 w-full flex-center bg-black">
    <image class="max-w-full max-h-full" :src="coverImage" alt="" mode="heightFix" />
    <!--    <div v-show="loading">-->
    <!--      <u-loading-icon mode="circle" color="#FF7752" />-->
    <!--    </div>-->
    <!--    <cx-video-->
    <!--      video-id="myVideo"-->
    <!--      class="h-full w-full"-->
    <!--      video-class="h-full w-full video"-->
    <!--      vslide-gesture-->
    <!--      :src="videoSrc"-->
    <!--      show-center-play-btn-->
    <!--      show-play-btn-->
    <!--      show-mute-btn-->
    <!--      :show-progress="false"-->
    <!--      controls-->
    <!--      muted-->
    <!--      :autoplay="true"-->
    <!--      @error="videoErrorCallback"-->
    <!--    />-->
    <!--    <div-->
    <!--      class="w100p h100p flex justify-content-center"-->
    <!--      style="overflow: hidden; background-color: black"-->
    <!--      @click="onClickVideo"-->
    <!--    >-->
    <!--      <u-image :src="videoCover" width="100%" mode="heightFix" />-->
    <!--    </div>-->
  </div>
</template>

<script>
export default {
  name: 'DetailVideoPlayer',
  props: {
    coverImage: {
      type: String,
      required: true
    }
  },
  data() {
    return {}
  },
  computed: {},
  methods: {}
}
</script>
