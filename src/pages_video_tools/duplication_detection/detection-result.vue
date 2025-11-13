<template>
  <div
    :class="[load ? 'bg-#fff items-center' : 'bg-#F8F9FA']"
    class="detect-box h-screen overflow-hidden bg-#F8F9FA flex flex-col"
  >
    <u-navbar
      bg-color="transparent"
      :title="load ? '' : '蝉选视频检测'"
      :title-style="{
        color: '#fff',
        fontSize: '34rpx',
        fontWeight: 500
      }"
      left-icon-color="#fff"
      :auto-back="false"
      @leftClick="leftClick"
    />
    <template v-if="load">
      <div class="absolute top-0 w-full h-960 bg-load"></div>
      <img class="w-532 h-512 mt-300" src="@cdn?9fab27755ebf" alt="" />
      <div class="mt-30 text-64 font-400 flex items-center relative">
        <div>违禁词 <span class="c-primary font-600">比对中</span></div>
        <div class="absolute loadpos c-primary font-600 right-0 translate-x-100% -bottom-10"></div>
      </div>
      <div class="mt-16 c-#666 text-32 opacity-60">生成需要时间，请耐心等待</div>
    </template>
    <template v-else>
      <div
        :style="{ backgroundImage: topBackGroundImage }"
        class="top-bg h-560 w-screen pl-48 flex flex-col c-#fff pt-240 box-border"
      >
        <div class="text-32 font-500 c-#fff">{{ hasRepeat ? '重复率' : '违禁词' }}</div>
        <div class="relative font-700 flex h-90 leading-90 w-fit items-baseline mt-8">
          <div class="w-full h-28 absolute bottom-0 opacity-90" :style="{ background: bottomTextBg }"></div>
          <div class="text-96 relative num-font">
            {{
              hasRepeat ? Math.round(repeat_check_info.score * 10000) / 100 : sensitive_word_info.sensitive_count
            }}
          </div>
          <div class="text-56 relative font-900">{{ hasRepeat ? '%' : '个' }}</div>
        </div>
        <div class="mt-26 w-368 text-24 opacity-90">
          {{ hasRepeat ? repeat_check_info.guide : '只要有违禁词，抖音将进行限流、警告、扣分、处罚' }}
        </div>
        <img class="w-348 h-348 absolute right-0 top-250" :src="rightChanImg" alt="" />
      </div>
      <div class="flex-1 h-0 rounded-t-40 bg-#F5F5F5 p-24 overflow-y-auto -mt-48 z-1 relative">
        <div class="bg-#fff rounded-24 p-24 mb-16">
          <div class="c-#333 text-32 font-600 mb-16">
            违禁词<span class="c-#F53F3F">{{ sensitive_word_info.sensitive_count }}</span
            >个
          </div>
          <expand-text
            ref="expandTextRef"
            :text="sensitive_word_info.content"
            :sensitive-list="sensitive_word_info.sensitive_list"
          />
        </div>
        <!--        <div v-if="hasRepeat" class="bg-#fff rounded-24 p-24 mb-16">-->
        <!--          <div v-if="repeat_check_info.repeat_aweme_list.length > 0" class="c-#333 text-32 font-600">相似作品</div>-->
        <!--          <div v-if="repeat_check_info.repeat_aweme_list.length > 0" class="mt-16 grid grid-cols-5 gap-16">-->
        <!--            <div-->
        <!--              v-for="item in repeat_check_info.repeat_aweme_list"-->
        <!--              :key="item.aweme_id"-->
        <!--              class="relative"-->
        <!--              @click="goMItem(item)"-->
        <!--            >-->
        <!--              <img class="w-50 h-50 absolute z-1 top-50% left-50% -translate-50%" src="@cdn?805625d530e0" alt="" />-->
        <!--              <u&#45;&#45;image width="120rpx" height="150rpx" radius="10rpx" :src="item.aweme_image">-->
        <!--                <template #error>-->
        <!--                  <img-->
        <!--                    class="w-full h-full"-->
        <!--                    src="https://cdn-static.chanmama.com/sub-module/static-file/0/b/9fb9622472"-->
        <!--                    alt=""-->
        <!--                  />-->
        <!--                </template>-->
        <!--              </u&#45;&#45;image>-->
        <!--            </div>-->
        <!--            &lt;!&ndash;            <img&ndash;&gt;-->
        <!--            &lt;!&ndash;              v-for="item in repeat_check_info.repeat_aweme_list"&ndash;&gt;-->
        <!--            &lt;!&ndash;              :key="item.aweme_id"&ndash;&gt;-->
        <!--            &lt;!&ndash;              class="w-120 h-150 rounded-10 overflow-hidden"&ndash;&gt;-->
        <!--            &lt;!&ndash;              :src="item.aweme_image"&ndash;&gt;-->
        <!--            &lt;!&ndash;              alt=""&ndash;&gt;-->
        <!--            &lt;!&ndash;              @click="goMItem(item)"&ndash;&gt;-->
        <!--            &lt;!&ndash;            />&ndash;&gt;-->
        <!--          </div>-->

        <!--          <div class="mt-24 w-full box-border rounded-10">-->
        <!--            <img class="w-full h-700" src="@cdn?fc22af4267ca" alt="" />-->
        <!--          </div>-->
        <!--        </div>-->
        <!--        <div v-else class="bg-works rounded-24 overflow-hidden relative flex-center flex-col w-full h-500 mb-16">-->
        <!--          <div class="c-#333 text-32 font-600 absolute left-24 top-24">相似作品</div>-->
        <!--          <img class="w-72 h-72" src="@cdn?d928868dd865" alt="" />-->
        <!--          <div class="mt-16 text-26 c-#333">将为您找到重复度较高的作品</div>-->
        <!--          <img class="w-200 h-64 mt-32" src="@cdn?83dba9cd3bae" alt="" @click="openChooseGood" />-->
        <!--        </div>-->
        <div v-if="hasPlayCount" class="bg-#fff rounded-24 p-24 mb-16">
          <div class="c-#333 text-32 font-600 flex items-center" @click="openPlayCount">
            <div>预估播放量</div>
            <img class="ml-8 w-28 h-28" src="@cdn?0b23fe0b5e9f" alt="" />
          </div>
          <div class="mt-16 c-#999 text-28">
            {{ play_count_info.suggestion }}
          </div>
          <img class="mt-24 h-560 w-full" :src="play_count_img" alt="" />
        </div>
        <div
          v-else
          class="bg-forecast rounded-24 overflow-hidden relative flex-center flex-col w-full h-780 mb-16"
        >
          <div
            class="c-#333 text-32 font-600 flex items-center absolute left-24 top-24"
            @click.stop="openPlayCount"
          >
            <div>预估播放量</div>
            <img class="ml-8 w-28 h-28" src="@cdn?0b23fe0b5e9f" alt="" />
          </div>
          <img class="w-72 h-72" src="@cdn?d928868dd865" alt="" />
          <div class="mt-16 text-26 c-#333">将为您更精准评估播放量，请授权抖音号后查看</div>
          <img class="w-200 h-64 mt-32" src="@cdn?83dba9cd3bae" alt="" @click.stop="openChooseDy" />
        </div>
        <div v-if="relate_aweme_list.length > 0" class="bg-#fff rounded-24 p-24 mb-16">
          <div class="c-#333 text-32 font-600">优秀作品</div>
          <div class="mt-16 grid grid-cols-4 gap-16">
            <div v-for="item in relate_aweme_list" :key="item.aweme_id" class="relative" @click="goMItem(item)">
              <img class="w-64 h-64 absolute z-1 top-50% left-50% -translate-50%" src="@cdn?805625d530e0" alt="" />
              <u--image width="152rpx" height="192rpx" radius="20rpx" :src="item.aweme_image">
                <template #error>
                  <img
                    class="w-full h-full"
                    src="https://cdn-static.chanmama.com/sub-module/static-file/0/b/9fb9622472"
                    alt=""
                  />
                </template>
              </u--image>
            </div>
            <!--            <img-->
            <!--              v-for="item in relate_aweme_list"-->
            <!--              :key="item.aweme_id"-->
            <!--              class="w-152 h-192 rounded-10 overflow-hidden"-->
            <!--              :src="item.aweme_image"-->
            <!--              alt=""-->
            <!--              @click="goMItem(item)"-->
            <!--            />-->
          </div>
        </div>
      </div>
      <!--    底部-->
      <div
        style="box-shadow: 0 0.5px 0 0 #e3e4e5 inset"
        class="bottom-box pt-20 bg-white shadow-[0_-3px_11px_-5px_rgba(147,147,147,0.15)] flex-center self-stretch px-30"
      >
        <div
          style="border: 2rpx solid #e3e4e5"
          class="h-80 w-340 flex-center bg-#fff c-#333 font-500 text-28 rounded-40 mr-22"
          @click="goM"
        >
          更多素材
        </div>
        <button
          open-type="share"
          class="from-#FF5147 w-340 h-80 to-#FF8B55 bg-gradient-to-r font-600 text-32 text-#fff flex-center rounded-40"
        >
          分享
        </button>
      </div>
      <play-count-popup ref="playCountPopupRef" />
      <choose-good-popup ref="chooseGoodPopupRef" @reGoodTask="reGoodTask" />
      <choose-dy-popup ref="chooseDyPopupRef" @reDyTask="reDyTask" />
    </template>
  </div>
</template>

<script>
import chooseDyPopup from '@/pages_video_tools/duplication_detection/components/choose-dy-popup.vue'
import chooseGoodPopup from '@/pages_video_tools/duplication_detection/components/choose-good-popup.vue'
import playCountPopup from '@/pages_video_tools/duplication_detection/components/play-count-popup.vue'
import ExpandText from '@/pages_video_tools/duplication_detection/components/expand-text.vue'
import { createTask, getTaskInfo } from '@/pages_video_tools/duplication_detection/duplication_detection_request'
import timeout from '@/utils/timeout'
import showMixin from '@/mixins/show-status'
import { cmmRoutes } from '@/routes'
import { showToast } from '@/utils/tools'
import { mapGetters } from 'vuex'
import { trackEvent } from '@/common/event'

export default {
  components: { ExpandText, playCountPopup, chooseGoodPopup, chooseDyPopup },
  mixins: [showMixin],
  onShareAppMessage() {
    return {
      title: '视频「免费去重检测」，带货作品不限流！',
      imageUrl: require('@cdn?cdf723973ee0'),
      path: `/pages_video_tools/duplication_detection/index`
    }
  },
  data() {
    return {
      task_id: '',
      load: true,
      taskData: {},
      isCreatingTask: false,
      productId: '',
      author_id: '',
      playCountLevelMap: new Map([
        [1, { img: require('@cdn?40b68b0b2a36') }],
        [2, { img: require('@cdn?51542d141a41') }],
        [3, { img: require('@cdn?81f7e04c148d') }],
        [4, { img: require('@cdn?be40d80b2922') }],
        [5, { img: require('@cdn?42faf0c70ddc') }],
        [6, { img: require('@cdn?cb8eb0eb229c') }],
        [7, { img: require('@cdn?df91a027788f') }],
        [8, { img: require('@cdn?e411f74a214e') }]
      ]),
      resultLevelMap: new Map([
        [1, 'green'],
        [2, 'green'],
        [3, 'blue'],
        [4, 'yellow'],
        [5, 'red'],
        [6, 'red']
      ]),
      resultTypeMap: new Map([
        [
          'word-red',
          {
            backgroundImage: `url(${require(`@cdn?ae821a31cce5`)})`,
            background: 'linear-gradient(90deg, #f03030 0%, rgba(240, 48, 48, 0) 100%)',
            chanImg: require('@cdn?11516c8358a4')
          }
        ],
        [
          'word-green',
          {
            backgroundImage: `url(${require(`@cdn?3dc957c172c5`)})`,
            background: 'linear-gradient(90deg, #00B42A 0%, rgba(0, 180, 42, 0.00) 100%)',
            chanImg: require('@cdn?62e7aaa60a3d')
          }
        ],
        [
          'repeat-red',
          {
            backgroundImage: `url(${require(`@cdn?ae821a31cce5`)})`,
            background: 'linear-gradient(90deg, #f03030 0%, rgba(240, 48, 48, 0) 100%)',
            chanImg: require('@cdn?c231975f8b38')
          }
        ],
        [
          'repeat-green',
          {
            backgroundImage: `url(${require(`@cdn?3dc957c172c5`)})`,
            background: 'linear-gradient(90deg, #00B42A 0%, rgba(0, 180, 42, 0.00) 100%)',
            chanImg: require('@cdn?17c7335bd99e')
          }
        ],
        [
          'repeat-yellow',
          {
            backgroundImage: `url(${require(`@cdn?ede0bcf8123d`)})`,
            background: 'linear-gradient(90deg, #F90 0%, rgba(255, 153, 0, 0.00) 100%);',
            chanImg: require('@cdn?cbfe99ec3b96')
          }
        ],
        [
          'repeat-blue',
          {
            backgroundImage: `url(${require(`@cdn?775e19140a92`)})`,
            background: 'linear-gradient(90deg, #4682FA 0%, rgba(70, 130, 250, 0.00) 100%)',
            chanImg: require('@cdn?d2c3bb61166e')
          }
        ]
      ]),
      timePromise: null
    }
  },
  onLoad(e) {
    console.log(e)
    if (e?.product_id) this.productId = e.product_id
    if (e?.author_id) this.author_id = e.author_id
    if (e?.task_id) {
      this.task_id = e.task_id
      this.timePromise = timeout(5 * 1000)
      this.workTime()
    }
  },
  computed: {
    ...mapGetters('user', ['token']),
    resultItem() {
      let resultKey = ''
      const repeatLevel = this.taskData?.repeat_check_info?.level ?? 1
      resultKey += this.hasRepeat ? 'repeat-' : 'word-'
      if (!this.hasRepeat) {
        if (this.sensitive_word_info.sensitive_count > 0) {
          resultKey += 'red'
        } else {
          resultKey += 'green'
        }
      } else {
        resultKey += this.resultLevelMap.get(repeatLevel)
      }
      return this.resultTypeMap.get(resultKey)
    },
    hasRepeat() {
      const isRepeat = (this.taskData?.repeat_check_info?.has_data ?? 0) === 1
      return isRepeat
    },
    hasPlayCount() {
      const isPlayCount = (this.taskData?.play_count_info?.has_data ?? 0) === 1
      return isPlayCount
    },
    topBackGroundImage() {
      return this.resultItem.backgroundImage
    },
    bottomTextBg() {
      return this.resultItem.background
    },
    rightChanImg() {
      return this.resultItem.chanImg
    },
    sensitive_word_info() {
      return this.taskData?.sensitive_word_info ?? {}
    },
    repeat_check_info() {
      return this.taskData?.repeat_check_info ?? {}
    },
    relate_aweme_list() {
      return this.taskData?.relate_aweme_list ?? []
    },
    play_count_info() {
      return this.taskData?.play_count_info ?? {}
    },
    play_count_img() {
      return this.playCountLevelMap.get(this.play_count_info?.level ?? 1)?.img ?? ''
    }
  },
  methods: {
    leftClick() {
      const pages = getCurrentPages()
      if (pages.length === 1) {
        uni.reLaunch({
          url: '/pages/index/index'
        })
      } else {
        uni.navigateBack({
          delta: 1
        })
      }
    },
    goM() {
      uni.reLaunch({
        url: '/pages/materialLibrary/index'
      })
    },
    goMItem(item) {
      uni.navigateTo({
        url: `/pagesC/material/detail?aweme_id=${item.aweme_id}`
      })
    },
    // 轮询检查
    async getTaskCheck() {
      try {
        const {
          data: { data, code }
        } = await getTaskInfo({
          task_id: this.task_id
        })
        return data
      } catch (e) {
        console.log(e)
      }
    },
    // 轮询
    async workTime() {
      if (this._isDestroyed) {
        return false
      }
      if (this._show_status_promise_) {
        await this._show_status_promise_
      }
      const data = await this.getTaskCheck()
      if (data.status === 1) {
        await this.timePromise
        this.load = false
        this.dealData(data)
      } else {
        await timeout(2 * 1000)
        await this.workTime()
      }
    },
    dealData(data) {
      this.taskData = data
      trackEvent(
        'VideoDetection',
        'Click',
        'DetectionResult',
        JSON.stringify({
          Project: [
            data?.sensitive_word_info?.sensitive_list,
            data?.repeat_check_info?.score,
            data?.play_count_info?.paly_count_str
          ]
        })
      )
    },
    openPlayCount() {
      this.$refs.playCountPopupRef.open()
    },
    openChooseGood() {
      this.$refs.chooseGoodPopupRef.open()
    },
    openChooseDy() {
      this.$refs.chooseDyPopupRef.open()
    },
    async reDyTask(author_id) {
      this.author_id = author_id
      await this.createTask()
      await this.workTime()
    },
    async reGoodTask(product_id) {
      this.productId = product_id
      await this.createTask()
      await this.workTime()
    },
    async createTask() {
      try {
        if (this.isCreatingTask) {
          return
        }
        if (!this.token) {
          cmmRoutes.nav2_login()
          return
        }
        this.load = true
        this.isCreatingTask = true
        const query = { task_id: this.task_id }
        if (this.productId) {
          query.product_id = this.productId
        }
        if (this.author_id) {
          query.author_id = this.author_id.toString()
        }
        const {
          data: { errCode, data, errMsg }
        } = await createTask(query)
        if (errCode !== 0) {
          showToast(errMsg)
          return
        }
      } catch (e) {
        console.log(e)
        return
      } finally {
        this.isCreatingTask = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.top-bg {
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.bg-works {
  background-image: url('~@cdn?0cc306fd5b7c');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.bg-forecast {
  background-image: url('~@cdn?f2d380dab823');
  background-repeat: no-repeat;
  background-size: 100% 100%;
}

.bg-load {
  background: linear-gradient(
    180deg,
    rgb(255 112 40 / 60%) 0%,
    rgb(255 112 40 / 9%) 33.5%,
    rgb(255 112 40 / 8%) 48.08%,
    rgb(255 112 40 / 0%) 100%
  );
}

.detect-box {
  .progress-bar {
    height: 16rpx;
    background-color: #f3f3f3;
    border-radius: 20rpx;
  }

  .progress {
    height: 100%;
    background-color: #ff420e;
    border-radius: 20rpx;
  }
}

.loadpos::after {
  display: inline-block;
  width: 0;
  overflow: hidden;
  vertical-align: bottom;
  content: '\2026'; /* ascii code for the ellipsis character */
  animation: ellipsis steps(4, end) 1.5s infinite;
}

@keyframes ellipsis {
  to {
    width: 1.25em;
  }
}

@keyframes ellipsis {
  to {
    width: 1.25em;
  }
}

.bottom-box {
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
}
</style>
