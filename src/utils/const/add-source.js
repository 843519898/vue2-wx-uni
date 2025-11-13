// 出单位置
/* add_source对应情况：
 1: 精选PC商品详情页
 2: 精选小程序商品详情页
 3: 蝉妈妈 pc 替换精选商品
 4: 精选PC橱窗管理换高佣
 5: 精选小程序橱窗管理换高佣
 6: 精选PC首页独家商品添加橱窗
 7: 精选PC首页商品推荐添加橱窗
 8: 精选PC实时榜单添加橱窗
 9: 精选PC选品库添加橱窗
 10: 精选PC查高佣添加橱窗
 11: 精选PC商品收藏添加橱窗
 12: 精选小程序商品收藏添加橱窗
 13: 精选小程序查高佣添加橱窗
 19: 小程序免费领样添加橱窗
 * */
// 精选PC商品详情页
export const SOURCE_PC_GOOD_DETAIL = 1
// 精选小程序商品详情页
export const SOURCE_MINIPROGRAM_GOOD_DETAIL = 2
// 精选小程序商品详情页
export const SOURCE_MINIPROGRAM_GOOD_DETAIL_CJ = 134
// 蝉妈妈PC替换精选商品，这个是主站添加的
export const SOURCE_PC_GOOD_REPLACE = 3
// 精选PC橱窗管理换高佣
export const SOURCE_PC_SHOWCASE_REPLACE = 4
// 精选小程序橱窗管理换高佣
export const SOURCE_MINIPROGRAM_SHOWCASE_REPLACE = 5
// 精选PC首页独家商品添加橱窗
export const SOURCE_PC_EXCLUSIVE_GOOD_SHOWCASE_ADD = 6
// 精选PC首页商品推荐添加橱窗
export const SOURCE_PC_RECOMMEND_SHOWCASE_ADD = 7
// 精选PC实时榜单添加橱窗
export const SOURCE_PC_REAL_TIME_LIST_SHOWCASE_ADD = 8
// 精选PC选品库添加橱窗
export const SOURCE_PC_LIBRARY_SHOWCASE_ADD = 9
// 精选PC查高佣添加橱窗
export const SOURCE_PC_HIGH_SHOWCASE_ADD = 10
// 精选PC商品收藏添加橱窗
export const SOURCE_PC_COLLECT_SHOWCASE_ADD = 11
// 精选小程序商品收藏添加橱窗
export const SOURCE_MINIPROGRAM_COLLECT_SHOWCASE_ADD = 12
// 精选小程序查高佣添加橱窗
export const SOURCE_MINIPROGRAM_HIGH_SHOWCASE_ADD = 13
// 小程序免费领样添加橱窗
export const SOURCE_MINIPROGRAM_FREE_SAMPLE_SHOWCASE_ADD = 15
// 小程序首页推品官添加橱窗
export const SOURCE_MINIPROGRAM_INDEX_SHOWCASE_ADD = 26
// 精选PC个关注达人添加橱窗
export const SOURCE_PC_PALLET_TALENT_SHOWCASE_ADD = 24
// 小程序复制链接add_source
export const SOURCE_COPY_LINK = 4
// 小程序免费领样复制链接add_source
export const SAMPLE_SOURCE_COPY_LINK = 9
// 小精选小程序橱窗置顶
export const SOURCE_MINIPROGRAM_SHOWCASE_TOP = 5
// 精选小程序货盘分享
export const SOURCE_PALLET_COPY = 6
// 精选小程序商品详情页-相似高佣添加橱窗
export const SOURCE_GOODS_DETAIL_SIMILAR = 43
// 精选小程序商品详情页-获得更多权益弹窗-相似高佣添加橱窗
export const SOURCE_MORE_POPUP_SIMILAR = 42
// 精选小程序-带货简报-商品-批量添加橱窗
export const SOURCE_SELL_GOODS_ADD_ALL = 49
// 精选小程序-带货简报-视频-批量添加橱窗
export const SOURCE_SELL_VIDEO_ADD_ALL = 48
// 精选小程序-带货简报-直播-批量添加橱窗
export const SOURCE_SELL_LIVE_ADD_ALL = 47
// 精选小程序-带货简报-商品-添加橱窗
export const SOURCE_SELL_GOODS_ADD = 46
// 精选小程序-带货简报-视频-添加橱窗
export const SOURCE_SELL_VIDEO_ADD = 45
// 精选小程序-带货简报-直播-添加橱窗
export const SOURCE_SELL_LIVE_ADD = 44
// 精选小程序-电商晋级赛附加赛-货盘列表-添加橱窗
export const SOURCE_PLUS_PALLET_ADD = 70
/* 切片开始 */
// 视频切片-复制链接
export const SOURCE_PC_VIDEO_CLIP_COPY = 7
// 视频切片-复制链接-新版
export const SOURCE_PC_VIDEO_CLIP_COPY_GOODS_DETAIL_NEW = 58
// 精选PC短视频授权添加橱窗
export const SOURCE_PC_VIDEO_CLIP_SHOWCASE_ADD = 27
// 精选PC短视频授权添加橱窗-新版
export const SOURCE_PC_VIDEO_CLIP_SHOWCASE_ADD_GOODS_DETAIL_NEW = 134
/* 切片结束 */

// 团长小程序-商品
export const SOURCE_MINIPROGRAM_INSTOOL_GOOD = '10023j'
// 团长小程序-达人详情页
export const SOURCE_MINIPROGRAM_INSTOOL_TALENT = '10022j'
export const SOURCE_MINIPROGRAM_INSTOOL_PALLET_ADD = '10027j'
export const SOURCE_MINIPROGRAM_INSTOOL_PALLET_COPY = '10026j'
export const mapAddSource = {
  [SOURCE_MINIPROGRAM_INSTOOL_GOOD]: 22,
  [SOURCE_MINIPROGRAM_INSTOOL_TALENT]: 23,
  [SOURCE_MINIPROGRAM_INSTOOL_PALLET_ADD]: 25
}
// 高佣团-卡片 -> 商品详情
export const SOURCE_HIGH_COMMISSION_TO_DETAIL = 2
// 高佣团-卡片
export const SOURCE_HIGH_COMMISSION_GROUP_TO_DETAIL = 66
// 高佣团-详情页复制链接
export const SOURCE_HIGH_COMMISSION_GROUP_TO_COPY = 13
// 新首页-添加橱窗
export const SOURCE_NEW_HOME_CARD = 71
// 蝉选小程序-商品投流-复制链接：add_source:16
export const SOURCE_INVESTMENT_COPY = 16
// 蝉选小程序-商品投流-复-添加橱窗：add_source:81
export const SOURCE_INVESTMENT_CARD = 81
// 蝉选小程序-订单收益-申请提佣金：add_source:97
export const SOURCE_ORDER_COMMISSION_CARD = 97
// 小程序可换高佣弹窗-立即换高佣
export const SOURCE_ORDER_HIGH_COMMISSION_GOODS = 99
// 蝉选小程序-选品库批量-复制链接
export const SOURCE_SELECTION_BATCH_COPY = 45
// 蝉选小程序-榜单批量-复制链接
export const SOURCE_RANK_BATCH_COPY = 44
// 蝉选小程序-专题批量-复制链接
export const SOURCE_COLUMN_BATCH_COPY = 43
// 蝉选小程序-选品库批量-添加橱窗
export const SOURCE_SELECTION_BATCH_ADD = 115
// 蝉选小程序-榜单批量-添加橱窗
export const SOURCE_RANK_BATCH_ADD = 114
// 蝉选小程序-专题批量-添加橱窗
export const SOURCE_COLUMN_BATCH_ADD = 113
// 蝉选小程序-收益看板换高佣
export const ADD_SOURCE_139 = 139
