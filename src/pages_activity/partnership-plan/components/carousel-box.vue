<template>
  <div class="z-9 h-64 overflow-hidden mt-20">
    <ul id="carousel-list-view" :class="{ 'carousel-animated': isAnimated }">
      <li v-for="(item, index) in showCarouselList" :key="index" class="text-24 text-#333 h-64 leading-64">
        {{ item.replace('报名成功', '领取成功') }}
      </li>
    </ul>
  </div>
</template>

<script>
import { getParticipant } from '@/services/module/activity'
import { showToast } from '@/utils/tools'

export default {
  data() {
    return {
      timeOutList: [],
      animateTime: 0,
      isAnimated: false,
      showCarouselList: [],
      waitCarouseFlag: false,
      stopFlag: false
    }
  },
  destroyed() {
    this.clearAll()
  },
  methods: {
    async carouseTimeInterval() {
      await this.getCarouselList()
      this.showCarouselList.push(...this.carouselList)
      await this.getCarouselList()
      this.showCarouselList.push(this.carouselList[0])
      this.carouselInterval && clearInterval(this.carouselInterval)
      this.carouselInterval = setInterval(this.animationScroll, 3000)
    },
    async getCarouselList() {
      const {
        data: { data, errCode, errMsg }
      } = await getParticipant()
      if (errCode !== 0) {
        showToast(errMsg)
        return
      }
      this.carouselList = data
      // this.carouselList = [
      //   '粗*****法 1分钟前 报名成功 🎉',
      //   '机*****e 1分钟前 报名成功 🎉',
      //   '顺*****长 1分钟前 报名成功 🎉'
      // ]
    },
    animationScroll() {
      if (this.stopFlag) return
      if (this.waitCarouseFlag) return
      // 开启动画
      this.isAnimated = true
      // 倒计时动画时间
      const timeOut = setTimeout(async () => {
        this.animateTime++
        // 将数组第一个元素添加到数组尾部
        this.showCarouselList.push(this.showCarouselList[0])
        // 移除数组第一个元素
        this.showCarouselList.shift()
        // 关闭动画
        this.isAnimated = false
        if (this.animateTime % 3 == 0) {
          this.waitCarouseFlag = true
          try {
            await this.getCarouselList()
            this.showCarouselList.splice(this.showCarouselList.length - 3, 3)
            this.showCarouselList.push(...this.carouselList)
          } catch (e) {
            console.log(e)
          } finally {
            this.waitCarouseFlag = false
          }
        }
        // 动画时间需要与 .carousel-animated 中设置的时间一致
      }, 2000)
      this.timeOutList.push(timeOut)
    },
    clearAll() {
      clearInterval(this.carouselInterval)
      this.timeOutList.forEach((item) => {
        clearTimeout(item)
      })
    }
  }
}
</script>

<style scoped lang="scss">
#carousel-view {
  width: 100%;
  height: 64rpx;
  overflow: hidden;
  background-color: red;
}

#carousel-list-view {
  padding: 0;
  margin: 0;
  list-style: none;
}

#carousel-list-view li {
  height: 64rpx;
  line-height: 64rpx;
}

.carousel-animated {
  transform: translateY(-64rpx);
  animation-fill-mode: forwards;
  transition: transform 2s;
}
</style>
