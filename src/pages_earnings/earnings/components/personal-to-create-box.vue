<template>
  <div class="create-box">
    <image class="background-image" :src="backgroundImageUrl" mode="aspectFill" />
    <div class="content-wrapper">
      <img class="import-icon" :src="importIconSrc" alt="导入图标" />
      <p class="mt-32 text-24 text-#333 leading-40">创建团队即可解锁员工、小组排行，关注团队动态</p>
      <p class="text-24 text-#333 leading-40">(请前往PC端创建团队)</p>
      <!-- <div
        class="border-1 border-#FF6B35 border-solid rounded-8 w-168 h-48 mt-32 flex justify-center items-center"
        @click="handleContact"
      >
        <p class="text-24 text-#FF6B35">联系客服</p>
        <img src="@cdn?6f40b3420c03" class="w-24 h-24 ml-1" alt="" />
      </div> -->
    </div>
    <customer-service-popup ref="customerServicePopup"></customer-service-popup>
  </div>
</template>

<script>
import CustomerServicePopup from '@/components/common/customer-service-popup'
export default {
  name: 'PersonalToCreateBox',
  components: {
    CustomerServicePopup
  },
  data() {
    return {
      backgroundImageUrl: require('@cdn?879d7b0e8663'),
      importIconSrc: require('@cdn?cfffb786476b')
    }
  },
  mounted() {
    uni.showToast({
      title: '联系团队负责人，前往蝉选web端-成员管理页面操作',
      icon: 'none',
      duration: 3000,
      position: 'bottom'
    })
  },
  methods: {
    handleContact() {
      this.$refs.customerServicePopup.onOpen({
        title: '联系小蝉同学',
        img: require('@cdn?b1e8967cf55c'),
        desc: '长按二维码联系'
      })
      // 这里添加联系客服的处理逻辑
      console.log('联系客服')
    }
  }
}
</script>

<style scoped>
.create-box {
  position: relative;
  width: 100%;
  height: 100%;
}

.background-image {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
}

.content-wrapper {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  height: 100%;
  padding-top: 200rpx;
  padding-bottom: 500rpx;
}

.import-icon {
  width: 72px;
  height: 72px;
  object-fit: contain;
}

.description {
  margin-top: 16px;
  text-align: center;
}

.sub-description {
  margin-top: 8px;
  text-align: center;
}

.contact-btn:hover {
  background-color: rgb(255 107 53 / 10%);
}
</style>
