<template>
  <div>
    <div class="header flex justify-content-space-between align-items-center relative">
      <div
        class="tab ml136"
        :class="{
          active: tabIndex === 0
        }"
        @click="tabIndex = 0"
      >
        授权抖音号
      </div>
      <div
        v-if="isRelease"
        class="tab mr140"
        :class="{
          active: tabIndex === 1
        }"
        @click="tabIndex = 1"
      >
        复制链接
      </div>
      <div
        class="tab-bottom absolute"
        style="bottom: 8rpx"
        :style="{
          left: tabIndex === 0 ? '192rpx' : '526rpx'
        }"
      ></div>
    </div>
    <div v-if="isRelease" class="pl30 pr30 pb200">
      <template v-if="tabIndex === 0">
        <div class="c333 fs36 font-weight-600 mt50">授权抖音号</div>
        <div class="c666 fs28 mt6">授权后可在小程序内直接管理你的橱窗商品，</div>
        <div class="line mt50"></div>
        <div class="c333 fs36 font-weight-600 mt50">授权操作指南</div>
        <img src="@cdn?7ebe42f438c6" style="width: 710rpx; height: 150rpx" class="mt30" />
        <div class="flex mt32 =">
          <div class="ml26">
            <img src="@cdn?b37e2a8a9ac8" style="width: 50rpx; height: 2704rpx" />
          </div>
          <div class="ml50 mt4">
            <div class="c333 fs30 font-weight-600">截图二维码</div>
            <div class="c666 fs28 mt18">
              添加橱窗时点击添加抖音号按钮，将弹出的二维码页面截图。或在"<span class="c333">我的-Dou音号管理</span
              >"中找到对应按钮
            </div>
            <img src="@cdn?b5162f9fd35c" style="width: 450rpx; height: 580rpx" class="mt30" />
            <div class="c333 fs30 font-weight-600 mt72">扫描识别二维码</div>
            <div class="c666 fs28 mt18">
              <span>打开抖音App</span>，点击左上角按钮，<br />
              选择“扫一扫-相册”，扫描截图的二维码
            </div>
            <img src="@cdn?efd10607abd8" style="width: 450rpx; height: 670rpx" class="mt30" />
            <div class="c333 fs30 font-weight-600 mt64">同意授权</div>
            <div class="c666 fs28 mt18">点击同意授权按钮完成授权</div>
            <img src="@cdn?4db2a475720e" style="width: 450rpx; height: 670rpx" class="mt30" />
            <div class="c333 fs30 font-weight-600 mt60">授权成功，返回小程序添加橱窗</div>
            <div class="c666 fs28 mt18">
              注意：如果您是刚发布的公开视频，请等待 <br />
              1-3小时后重新授权，或联系平台客服
            </div>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="c333 fs36 font-weight-600 mt50">复制链接</div>
        <div class="c666 fs28 mt6">无需授权，但每添加一个商品，都需要复制商品链接后 至抖音App中添加橱窗</div>
        <div class="line mt50"></div>
        <div class="c333 fs36 font-weight-600 mt50">复制链接操作指南</div>
        <div class="flex mt32">
          <div class="ml26">
            <img src="@cdn?473c0033bd71" style="width: 50rpx; height: 3608rpx" />
          </div>
          <div class="ml50 mt4">
            <div class="c333 fs30 font-weight-600">复制商品链接</div>
            <div class="c666 fs28 mt18">点击商品详情页底部按钮即可复制链接</div>
            <img src="@cdn?c837ec0c6e1d" style="width: 450rpx; height: 580rpx" class="mt30" />
            <div class="c333 fs30 font-weight-600 mt72">打开抖音App</div>
            <div class="c666 fs28 mt18">
              从我的主页 <br />
              进入”商品橱窗”-进入“选品广场”
            </div>
            <img src="@cdn?b790f8a9c444" style="width: 450rpx; height: 670rpx" class="mt30" />
            <img src="@cdn?70002b778d3c" style="width: 450rpx; height: 670rpx" class="mt30" />
            <div class="c333 fs30 font-weight-600 mt34">点击右上角“链接”图标</div>
            <div v-if="isRelease" class="c666 fs28 mt18">
              抖音自动识别刚才复制的链接 <br />
              点击“查看详情”
            </div>
            <img src="@cdn?c079abb68235" style="width: 450rpx; height: 948rpx" class="mt30" />
            <div class="c333 fs30 font-weight-600 mt40">点击“加橱窗”按钮</div>
            <div class="c666 fs28 mt18">添加成功后就可以带货推广啦</div>
            <img src="@cdn?ca551865a7e8" style="width: 450rpx; height: 490rpx" class="mt30" />
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
import { isRelease } from '@/utils/env'

export default {
  name: 'Index',
  data() {
    return {
      isRelease,
      tabIndex: 0
    }
  }
}
</script>

<style scoped lang="scss">
.header {
  width: 750rpx;
  height: 88rpx;
  background: #fff;
  border: 2rpx solid #f2f2f2;

  .tab {
    font-size: 28rpx;
    color: #666;

    &.active {
      font-size: 32rpx;
      font-weight: 500;
      color: #333;
    }
  }

  .tab-bottom {
    width: 40rpx;
    height: 10rpx;
    background: #ff5628;
    border-radius: 5rpx;
  }
}

.line {
  width: 100%;
  height: 2rpx;
  background: #f1f1f1;
}
</style>
