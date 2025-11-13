// 埋点信息统计，用于记录 pages_activity/promotion-competition/index?from=cqxx
// 中的from参数，会在指定的页面访问和点击事件埋点将这个from的值上报
// from的有效期是小程序生命周期，所以用这个方式
export const promotionCompetitionFromData = { value: '' }
