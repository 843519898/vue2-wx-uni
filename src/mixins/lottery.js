import { taskReport } from '@/services/module/activity'
import { showToast } from '@/utils/tools'
import {
  LOTTERY_SCROLL_TOP,
  TASK_REPORT_ACTION_ADD_WINDOW,
  TASK_REPORT_ACTION_MATERIAL,
  TASK_REPORT_ACTION_QIEPIAN,
  TASK_REPORT_ACTION_SHOUQUAN,
  TASK_REPORT_ACTION_WALFARE,
  TASK_REPORT_ACTION_WATCH_VIDEO
} from '@/utils/const/lottery-activity'
import { sls } from '@/utils/storage'

export const beforeTaskOn = { value: new Promise((resolve) => {}) }
export default {
  data() {
    return {
      myTimer: null,
      showActivityIcon: false
    }
  },
  onLoad(e) {
    console.log('onload e', e)
    if (e && e.scrollTop) {
      sls(LOTTERY_SCROLL_TOP, +e.scrollTop)
    }
    if (e && e.isLottery == 'true') {
      sls('isLottery', true)
    }
    if (e && +e.taskStatus === TASK_REPORT_ACTION_WATCH_VIDEO) {
      console.log('TASK_REPORT_ACTION_WATCH_VIDEO')
      this.myTimer = setTimeout(() => {
        this.finishTask(TASK_REPORT_ACTION_WATCH_VIDEO)
      }, 10 * 1000)
    }
    if (e && +e.taskStatus === TASK_REPORT_ACTION_QIEPIAN) {
      console.log('TASK_REPORT_ACTION_QIEPIAN')
      this.myTimer = setTimeout(() => {
        this.finishTask(TASK_REPORT_ACTION_QIEPIAN, () => {
          showToast('任务完成')
        })
      }, 10 * 1000)
    }
    if (e && +e.taskStatus === TASK_REPORT_ACTION_WALFARE) {
      console.log('TASK_REPORT_ACTION_WALFARE')
      this.myTimer = setTimeout(() => {
        this.finishTask(TASK_REPORT_ACTION_WALFARE)
      }, 10 * 1000)
    }
    if (e && +e.taskStatus === TASK_REPORT_ACTION_SHOUQUAN) {
      console.log('TASK_REPORT_ACTION_SHOUQUAN')
      sls('taskStatus', TASK_REPORT_ACTION_SHOUQUAN)
    }
    if (e && +e.taskStatus === TASK_REPORT_ACTION_ADD_WINDOW) {
      console.log('TASK_REPORT_ACTION_ADD_WINDOW')
      sls('taskStatus', TASK_REPORT_ACTION_ADD_WINDOW)
    }
  },
  async beforeCreate() {
    const res = await beforeTaskOn.value
    if (res === TASK_REPORT_ACTION_MATERIAL) {
      console.log('TASK_REPORT_ACTION_MATERIAL')
      this.myTimer = setTimeout(() => {
        this.finishTask(TASK_REPORT_ACTION_MATERIAL)
      }, 10 * 1000)
    }
  },
  beforeDestroy() {
    clearTimeout(this.myTimer)
    this.myTimer = null
  },
  methods: {
    async finishTask(
      action_id,
      cb = () => {
        this.$refs.taskFinishPopup.onOpen()
      }
    ) {
      try {
        console.log('finishTask', action_id)
        const {
          data: { data, errCode, errMsg }
        } = await taskReport({
          action: action_id
        })
        if (errCode !== 0) {
          showToast(errCode)
          return
        }
        cb()
      } catch (e) {
        console.log('e', e)
      }
    }
  }
}
