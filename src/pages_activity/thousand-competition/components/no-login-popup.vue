<template>
  <div>
    <div v-if="!token" class="fixed bottom-0 left-0 right-0 z-100">
      <div class="safe-area-padding">
        <div class="p-16" :style="{ paddingBottom: bottom + 'px' }">
          <div
            class="border-2 border-solid border-#FFD9CC rounded-24 bg-gradient-to-r from-[#FAEAE5] to-[#FAF4F1] p-24 flex justify-between"
          >
            <div class="flex items-center">
              <img src="@cdn?40046d7ecace" class="w-48 h-48" />
              <span class="text-#333 font-500 text-24 ml-16">{{ title }}</span>
            </div>
            <div class="bg-#FF5628 text-#fff py-10 px-20 text-24 rounded-40" @click="onLogin">立即登录</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'

export default {
  name: 'NoLoginPopup',
  props: {
    bottom: {
      type: Number,
      default: () => 20
    },
    title: {
      type: String,
      default: () => '登录后，看看你排名第几？'
    }
  },
  data() {
    return {
      showLogin: false
    }
  },
  computed: {
    ...mapGetters('user', ['info', 'token'])
  },
  methods: {
    onLogin() {
      this.$emit('login')
    },
    openKefu() {
      this.$emit('openKefu')
    }
  }
}
</script>

<style scoped lang="scss"></style>
