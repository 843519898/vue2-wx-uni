import request from '@/utils/request'

const getEnv = require('@/../get-env')
/*
  报名达人成长计划
 */
export function activity_signup(data) {
  return request('v1/activity/signup', {
    method: 'POST',
    data
  })
}
/*
  单个达人本周gmv统计
 */
export function getmyweekgmv(data) {
  return request('v1/activity/getmyweekgmv', {
    method: 'GET'
  })
}
/*
    活动状态信息
   */
export function getActivityInfo(data) {
  return request('v1/activity/info', {
    method: 'GET'
  })
}
/*
    账号达人状态
   */
export function getActivityAuthor(data) {
  return request('v1/activity/author', {
    method: 'GET'
  })
}
/*
  1周年庆活动报名
 */
export function applyAnniversaryActivity(data) {
  return request('v1/activity/applyAnniversaryActivity', {
    method: 'POST',
    data
  })
}

/*
  获取积分排行榜
 */
export function getActivityRank(data) {
  return request('v1/signup/getRank', {
    method: 'POST',
    data
  })
}

/*
    判断是否需要确认授权
   */
export function getHasConfirmAuth(data) {
  return request('v1/signup/has_confirm_auth', {
    method: 'GET'
  })
}

/*
    百应授权二维码
   */
export function byAuthQrCode(data) {
  return request('v1/jx/auth/byAuthQrCode', {
    method: 'GET'
  })
}
/*
    百应授权校验
   */
export function byAuthCheckCode(data) {
  return request('v1/jx/auth/byAuthCheckCode', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
  手动确认授权
 */
export function getConfirmAuth(data) {
  return request('v1/signup/confirm_auth', {
    method: 'POST',
    data
  })
}
/*
    获取个人战绩
   */
export function getIndividualachievements(data) {
  return request('v1/signup/individualachievements', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
    获取日期信息
   */
export function getRankDate(data) {
  return request('v1/signup/getRankDate', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
/*
    百应授权信息
   */
export function getAuthInfo(data) {
  return request('v1/jx/auth/getOauth', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
 * 抽奖： 用户完成任务上报
 *  */
export function taskReport(data) {
  return request('v1/lottery/task_report', {
    method: 'POST',
    data
  })
}

// 视频号配置信息

export function videoConfig(data) {
  return request('v1/lottery/config', {
    method: 'GET',
    params: { ...data }
  })
}

// 抽奖活动配置信息
export function lotteryConfig(data) {
  return request('v1/lottery/config', {
    method: 'GET',
    params: { ...data }
  })
}

const testSid = '479ea468-e726-45d4-86fa-30884fb4090d'
const LAXIN_SID = () => {
  let isTestEnv = getEnv() == 'test' || 'dev'
  let sid = isTestEnv ? testSid : ''
  return sid
}
// 拉新 0已累计发放奖励
export function accumulateGmv(data) {
  return request('v1/laxin/accumulateGmv', {
    method: 'GET',
    params: { sid: LAXIN_SID() }
  })
}
// 拉新 - 我的奖励
export function myRewardStat(data) {
  return request('v1/laxin/myRewardStat', {
    method: 'GET',
    params: { sid: LAXIN_SID() }
  })
}
// 拉新 - 我的邀请
export function myInviteUserStat(data) {
  return request('v1/laxin/myInviteUserStat', {
    method: 'GET',
    params: { sid: LAXIN_SID(), ...data }
  })
}
// 拉新 - 奖励排行榜
export function rewardRank(data) {
  return request('v1/laxin/rewardRank', {
    method: 'GET',
    params: { sid: LAXIN_SID(), ...data }
  })
}
// 拉新 - 二维码
export function laxinQrcode(data) {
  return request('v1/laxin/qrcode', {
    method: 'GET',
    params: data
  })
}
// 拉新 - 检查用户在某活动下是否需要弹窗促活提醒
export function checkLaxinNotice(data) {
  return request('v1/laxin/checkLaxinNotice', {
    method: 'GET',
    params: { sid: LAXIN_SID(), ...data }
  })
}

// 双11 - 用户的活动成绩
export function doubleEleven_statistics(data) {
  return request('v1/douke/cf/statistics', {
    method: 'GET',
    params: data
  })
}

// 双11 - 转链
export function doubleEleven_code(data) {
  return request('v1/douke/cf/share/activity', {
    method: 'GET',
    params: data
  })
}

// 电商学院晋级赛  个人赛报名
export function competition_selfSignup(data) {
  return request('v1/activity/promotion/signUp', {
    method: 'POST',
    data
  })
}
// 电商学院晋级赛  获取用户的报名信息
export function competition_getUserParticipant(data) {
  return request('v1/activity/promotion/getUserParticipant', {
    method: 'GET',
    params: data
  })
}

// 电商学院晋级赛  团队信息
export function competition_getTeamInfo(data) {
  return request('v1/activity/promotion/teamInfo', {
    method: 'GET',
    params: data
  })
}

// 电商学院晋级赛  团队报名
export function competition_teamSignup(data) {
  return request('v1/activity/promotion/teamSignUp', {
    method: 'POST',
    data
  })
}

// 晋级赛 - 3. 获取活动的总榜单数据
export function getSummaryRankList(data) {
  return request('v1/activity/promotion/getSummaryRankList', {
    method: 'GET',
    params: data
  })
}

// 晋级赛 - 2. 获取用户的报名信息
export function getUserParticipant(data) {
  return request('v1/activity/promotion/getUserParticipant', {
    method: 'GET',
    params: data
  })
}

// 晋级赛 - 1. 获取参赛人员的轮播信息
export function getParticipant(data) {
  return request('v1/activity/promotion/getParticipant', {
    method: 'GET',
    params: data
  })
}

// 晋级赛 - 4. 获取活动的每日榜单数据
export function getDailyRankList(data) {
  return request('v1/activity/promotion/getDailyRankList', {
    method: 'GET',
    params: data
  })
}

// 晋级赛 - 7. 获取活动的配置信息
export function getPromotionConfig(data) {
  return request('v1/activity/promotion/config', {
    method: 'GET',
    params: data
  })
}

// 晋级赛 - 团队邀请二维码
export function getTeamInviteQrCode(data) {
  return request('v1/activity/promotion/teamInviteQrCode', {
    method: 'GET',
    params: data
  })
}
// 晋级赛 - 7. 获取附加赛货盘
export function getAdditionGoods(data) {
  return request('v1/activity/promotion/getAdditionGoods', {
    method: 'GET',
    params: data
  })
}
export function getPartnershipPlanData(params) {
  return request('v1/activity/partner/plan/checkWhetherApply', {
    method: 'GET',
    params
  })
}
// 用户报名
export function partnershipPlanApply(data) {
  return request('v1/activity/partner/plan/apply', {
    method: 'POST',
    data
  })
}
//  获取会员
export function getMemberClaim(params) {
  return request('v1/activity/partner/plan/memberClaim', {
    method: 'GET',
    params
  })
}
//  首次数据同步完成状态查询
export function checkFirstDataSync(params) {
  return request('v1/activity/partner/plan/checkFirstDataSync', {
    method: 'GET',
    params
  })
}
//  排名
export function getRewardsRank(params) {
  return request('v1/activity/2024/rank', {
    method: 'GET',
    params
  })
}
// 用户报名
export function Activity2024Apply(data) {
  return request('v1/activity/2024/apply', {
    method: 'POST',
    data
  })
}
//  个人奖励
export function getRewardsUser(params) {
  return request('v1/activity/2024/user', {
    method: 'GET',
    params
  })
}
