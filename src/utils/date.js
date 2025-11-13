import dayjs from 'dayjs'

/***
 * 今天
 * @returns {*[]}
 */
export function todayday() {
  let start = dayjs().format('YYYY-MM-DD')
  let end = dayjs().format('YYYY-MM-DD')
  return [start, end]
}

/***
 * 昨天
 * @returns {*[]}
 */
export function yesterday() {
  let start = dayjs().subtract(1, 'days').format('YYYY-MM-DD')
  let end = dayjs().subtract(1, 'days').format('YYYY-MM-DD')
  return [start, end]
}

/***
 *
 * @param n 最近n天
 * @param today 是否包含今天
 * @returns {*[]}
 */
export function lastNDay(n, today = false, first = true, format = 'YYYY-MM-DD') {
  let end = dayjs()
    .subtract(today ? 0 : 1, 'days')
    .format(format)
  let start = dayjs()
    .add(first ? 0 : 1, 'days')
    .subtract(n, 'days')
    .format(format)
  return [start, end]
}

/***
 *
 * @param n 第n天的第1秒
 * @returns {*[]}
 */
export function startDaySecond(n) {
  let start = dayjs(n).hour(0).minute(0).second(0)
  return start
}

/***
 *
 * @param n 第n天的最后1秒
 * @returns {*[]}
 */
export function endDaySecond(n) {
  let end = dayjs(n).hour(23).minute(59).second(59)
  return end
}

/***
 *
 * @param 返回的是时间戳
 * @param n 最近n天
 * @param today 是否包含今天
 * @returns {*[]}
 */
export function lastNDayStamp() {
  let [start, end] = lastNDay(...arguments)
  return [startDaySecond(start), endDaySecond(end)]
}

/***
 *
 * @param n 未来近n天
 * @param today 是否包含今天
 * @returns {*[]}
 */
export function featureNDay(n) {
  let end = dayjs().add(n, 'day').format('YYYY-MM-DD HH:mm:ss')
  let start = dayjs().format('YYYY-MM-DD HH:mm:ss')
  return [start, end]
}

export function secondToHourMinuteSecond(sec, hours = true) {
  if (typeof sec == 'number') {
    let hasHour = 0
    let hasMinute = 0
    let hasSecond = 0
    let remainder = sec
    if (hours) {
      hasHour = Math.floor(sec / 3600)
      remainder = sec - hasHour * 3600
    }
    hasMinute = Math.floor(remainder / 60)
    remainder = remainder - hasMinute * 60
    return {
      h: hasHour,
      m: hasMinute,
      s: remainder
    }
  }
  return {
    h: 0,
    m: 0,
    s: 0
  }
}
/*
 * 获取当前月数组形式
 */
export function getNowMonthList() {
  let date = new Date()
  let year = date.getFullYear()
  let month = date.getMonth() + 1
  month = month > 9 ? month : '0' + month
  let nowMonth = year + '-' + month + '-01'
  return [nowMonth, dayjs().format('YYYY-MM-DD')]
}

/*
 * 获取上一个月数组形式
 */
export function getPreMonthList() {
  return [
    dayjs().add(-1, 'month').startOf('month').format('YYYY-MM-DD'),
    dayjs().add(-1, 'month').endOf('month').format('YYYY-MM-DD')
  ]
}

/*
 * 获取当前月
 */
export function getNowMonth() {
  let date = new Date()
  let year = date.getFullYear()
  let month = date.getMonth() + 1
  month = month > 9 ? month : '0' + month
  let nowMonth = year + '-' + month
  return nowMonth
}

/*
 * 获取上一个月
 */
export function getPreMonth() {
  let arr = getNowMonth().split('-')
  let year = arr[0] //获取当前日期的年份
  let month = arr[1] //获取当前日期的月份

  let year2 = year
  let month2 = parseInt(month) - 1
  if (month2 == 0) {
    //1月的上一月是前一年的12月
    year2 = parseInt(year2) - 1
    month2 = 12
  }

  if (month2 < 10) {
    //10月之前都需要补0
    month2 = '0' + month2
  }
  let preMonth = year2 + '-' + month2
  return preMonth
}

/*
 * 获取下一个月
 */
export function getNextMonth() {
  let arr = getNowMonth().split('-')
  let year = arr[0] //获取当前日期的年份
  let month = arr[1] //获取当前日期的月份
  let day = arr[2] //获取当前日期的日

  let year2 = year
  let month2 = parseInt(month) + 1
  if (month2 == 13) {
    //12月的下月是下年的1月
    year2 = parseInt(year2) + 1
    month2 = 1
  }
  if (month2 < 10) {
    //10月之前都需要补0
    month2 = '0' + month2
  }

  let nextMonth = year2 + '-' + month2
  return nextMonth
}

// 根据参数日期获取具体日期信息
export const formatDate = function (date = new Date()) {
  let year = date.getFullYear()
  let month = date.getMonth() + 1
  let day = date.getDate()
  let week = ['天', '一', '二', '三', '四', '五', '六'][date.getDay()]

  const dateInfo = {
    date: new Date(date),
    dateStr: `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`,
    year,
    month,
    day,
    week,
    isToday: false
  }

  const today = new Date()
  // 判断是否为当天
  if (today.getFullYear() === year && today.getMonth() + 1 === month && today.getDate() === day) {
    dateInfo['isToday'] = true
  }
  return dateInfo.dateStr
}

// 根据基准日期，获取长度为dayLenth的日期数组
export const setDate = function (date = new Date(), step = 7) {
  let weekData = []
  const week = date.getDay() - 1
  date = getDateByDate(date, week * -1)
  for (let i = 0; i < step; i++) {
    weekData.push(formatDate(i == 0 ? date : getDateByDate(date, 1)))
  }
  return [weekData[0], weekData[weekData.length - 1]]
}

// 根据基准日期获取前后某天的日期对象
export const getDateByDate = function (date = new Date(), range = 0) {
  date.setDate(date.getDate() + range)
  return date
}

/*
  获取以baselineDate所在周的一周、前一周、下一周的日期和星期信息(切换周期也可通过参数dayLenth自行设置)
  baselineDate: 设置的基准日期(返回的日期列表的第一个日期)
  range: 以 baselineDate 为基准日期的前后天数范围(如基准日期的range为0，需要返回前7天日期，则range为-7，后7天则range为7)
  step: 需要获取的日期信息周期天数，默认获取baselineDate所在周的一周日期信息
 */
export const getWeekDate = ({ baselineDate = new Date(), range = 0, step = 7 }) => {
  return setDate(getDateByDate(baselineDate, range), step)
}
