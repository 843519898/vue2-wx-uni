class QueueManagement {
  constructor(priorityTable, inOrder = false) {
    this.priorityTable = priorityTable
    // 是否正在工作
    this.isOnWork = false
    this.workPriority = null
    this.workId = null
    this.workList = []
    // TODO 严格按照优先级顺序工作
    this.inOrder = inOrder
  }

  get shouldWork() {
    return this.inOrder ? this.shouldWorkInorder : true
  }

  get shouldWorkInorder() {
    // TODO
    return Object.keys(this.priorityTable).length == this.workList
  }

  // 推入工作列表并排列优先级
  pushWork([id, execute, hideTabbar]) {
    this.workList.push([id, execute, hideTabbar])
    this.workList.sort((a, b) => {
      const priority1 = this.priorityTable[a[0]]
      const priority2 = this.priorityTable[b[0]]
      return priority1 - priority2
    })
  }

  // 推入队列
  pushQueue([id, execute, hideTabbar = false, priority = 0, immediate = false]) {
    // 检查是否已经存在相同的弹窗
    const existingIndex = this.workList.findIndex((item) => item[0] === id)
    if (existingIndex > -1) {
      return
    }

    // 如果没有传入priority，尝试从预设的优先级表中获取
    if (priority === 0) {
      // 尝试精确匹配
      if (this.priorityTable[id] !== undefined) {
        priority = this.priorityTable[id]
      } else {
        // 尝试前缀匹配
        for (const key in this.priorityTable) {
          if (id.startsWith(key)) {
            priority = this.priorityTable[key]
            break
          }
        }
      }
    }

    this.priorityTable[id] = priority
    this.pushWork([id, execute, hideTabbar])

    // 立即执行逻辑
    if (immediate) {
      // 如果当前有弹窗在工作，需要判断是否可以中断
      if (this.isOnWork) {
        const currentPriority = this.priorityTable[this.workId] || 999
        const newPriority = priority

        // 只有新弹窗优先级更高（数字更小）或者当前弹窗是低优先级弹窗时才中断
        if (newPriority < currentPriority || currentPriority > 5) {
          // 可以中断当前弹窗
        } else {
          // 当前弹窗优先级更高，新弹窗加入队列等待
          return
        }
      }

      this.executePopup(id, execute, hideTabbar)
    } else if (!this.isOnWork) {
      // 非立即执行，但当前没有弹窗工作，则执行队列中优先级最高的
      this.executePopup(id, execute, hideTabbar)
    }
    // 否则加入队列等待
  }

  // 执行弹窗的统一方法
  executePopup(id, execute, hideTabbar) {
    this.isOnWork = true
    if (hideTabbar) {
      // uni.hideTabBar() 暂时先注释
    }
    this.shouldWork && execute()
    this.workPriority = this.priorityTable[id]
    this.workId = id
  }

  // 移出队列
  shiftQueue(id) {
    id = id ?? this.workId
    const workIndex = this.workList.findIndex((v) => v[0] == id)
    if (workIndex > -1) {
      this.isOnWork = false
      const isIdOnWork = this.workId == this.workList[workIndex][0]

      this.workList.splice(workIndex, 1)
      if (this.workList.length > 0) {
        // 如果注销的是当前正在运行的work并且还有队列事件，那么进行下一个事件
        if (isIdOnWork) {
          this.isOnWork = true
          const [workId, execute, hideTabbar] = this.workList[0]
          if (hideTabbar) {
            // uni.hideTabBar() 暂时先注释
          } else {
            uni.showTabBar()
          }
          this.workPriority = this.priorityTable[workId]
          this.workId = workId
          execute()
        }
      } else {
        uni.showTabBar()
        this.workPriority = null
        this.workId = null
      }
    }
  }
}

// 定义弹窗优先级，数字越小优先级越高
const popupPriorityTable = {
  // 认证相关弹窗 - 最高优先级
  'auth-expired-popup': 1,
  'auth-dou-popup': 2,
  'no-auth-dou-popup': 3,
  // 营销活动弹窗 - 中等优先级
  IndexRegularPopupKEY: 10,
  'lottery-popup': 11,
  'material-popup': 12,
  'show-high-commission-popup': 13
  // 积分活动提醒弹窗 - 最低优先级
  // 'points-activity-reminder-popup': 20,
  // pointsActivity: 20
}

export const queueManagement = new QueueManagement(popupPriorityTable)

// queueManagement.pushQueue(['test-dialog', testDialog.open, 1])
// queueManagement.shiftQueue()
