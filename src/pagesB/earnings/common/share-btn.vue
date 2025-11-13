<template>
  <div class="relative rouded-40 overflow-hidden" @click="onClick">
    <img src="@cdn?96aa922d1013" class="w-152 h-52 table" alt="" />
    <img src="@cdn?df04b1e67bf2" class="absolute top-7 left-5/100 w-44 h-38 translate-x-1/2 light-mask" alt="" />
  </div>
</template>
<script>
export default {
  name: 'ShareBtn',
  methods: {
    onClick() {
      this.$emit('click')
    }
  }
}
</script>
<style scoped>
.light-mask {
  left: 0;
  animation: lightMove 1.8s ease-out infinite;
}

@keyframes lightMove {
  0% {
    left: 5%;
    opacity: 1;
  }

  44.4% {
    left: 80%;
    opacity: 1;
  }

  72.2% {
    left: 80%;
    opacity: 0;
  }

  72.3% {
    left: 5%;
    opacity: 0;
  }

  100% {
    left: 5%;
    opacity: 0;
  }
}
</style>
