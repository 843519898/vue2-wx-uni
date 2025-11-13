// 价格快捷筛选
export const priceQuickFilter = [
  {
    key: 1,
    name: '0-10',
    value: '0-10',
    keyValue: 'activity_price'
  },
  {
    key: 2,
    name: '10-30',
    value: '10-30',
    keyValue: 'activity_price'
  },
  {
    key: 3,
    name: '30-50',
    value: '30-50',
    keyValue: 'activity_price'
  },
  {
    key: 4,
    name: '50-100',
    value: '50-100',
    keyValue: 'activity_price'
  },
  {
    key: 5,
    name: '100-300',
    value: '100-300',
    keyValue: 'activity_price'
  },
  {
    key: 6,
    name: '300以上',
    value: '300-',
    keyValue: 'activity_price'
  }
]

// 佣金率快捷筛选
export const cosRatioQuickFilter = [
  {
    key: 1,
    name: '0-5%',
    value: '0-5',
    keyValue: 'cos_ratio'
  },
  {
    key: 2,
    name: '5-10%',
    value: '5-10',
    keyValue: 'cos_ratio'
  },
  {
    key: 3,
    name: '10-20%',
    value: '10-20',
    keyValue: 'cos_ratio'
  },
  {
    key: 4,
    name: '20-30%',
    value: '20-30',
    keyValue: 'cos_ratio'
  },
  {
    key: 5,
    name: '30-40%',
    value: '30-40',
    keyValue: 'cos_ratio'
  },
  {
    key: 6,
    name: '40-50%',
    value: '40-50',
    keyValue: 'cos_ratio'
  }
]

// 佣金选项
export const is_commission_List = [
  {
    key: 1,
    name: '蝉选高佣',
    keyValue: 'cx_high_commission',
    value: 1
  },
  {
    key: 2,
    name: '最高佣',
    keyValue: 'is_highest_commission',
    value: 1
  },
  {
    key: 3,
    name: '佣金稳定',
    keyValue: 'is_commission_stable',
    value: 1
  },
  {
    key: 3,
    name: '高佣团',
    keyValue: 'is_high_ratio_group',
    value: 1
  }
]

export const promotion_end_time_list = [
  {
    key: 1,
    name: '不限',
    keyValue: 'promotion_end_time',
    value: '0'
  },
  {
    key: 2,
    name: '≥7天',
    keyValue: 'promotion_end_time',
    value: '7-'
  },
  {
    key: 3,
    name: '≥30天',
    keyValue: 'promotion_end_time',
    value: '30-'
  },
  {
    key: 4,
    name: '≥60天',
    keyValue: 'promotion_end_time',
    value: '60-'
  }
]

// 7日销量
export const volumeQuickFilter = [
  {
    key: 1,
    name: '≥100',
    value: '100-',
    keyValue: 'volume'
  },
  {
    key: 2,
    name: '≥300',
    value: '300-',
    keyValue: 'volume'
  },
  {
    key: 3,
    name: '≥500',
    value: '500-',
    keyValue: 'volume'
  },
  {
    key: 4,
    name: '≥1000',
    value: '1000-',
    keyValue: 'volume'
  },
  {
    key: 5,
    name: '≥2000',
    value: '2000-',
    keyValue: 'volume'
  },
  {
    key: 6,
    name: '≥3000',
    value: '3000-',
    keyValue: 'volume'
  },
  {
    key: 7,
    name: '≥5000',
    value: '5000-',
    keyValue: 'volume'
  },
  {
    key: 8,
    name: '≥1万',
    value: '10000-',
    keyValue: 'volume'
  }
]

// 品质优选
export const quality_List = [
  {
    key: 1,
    name: '低价好卖',
    value: 1,
    keyValue: 'low_price'
  },
  {
    key: 2,
    name: '抖音旗舰',
    value: 1,
    keyValue: 'has_shop_brand_tag'
  },
  {
    key: 3,
    name: '抖in好物',
    value: 1,
    keyValue: 'has_douyin_goods_tag'
  },
  {
    key: 4,
    name: '口碑优选',
    value: 1,
    keyValue: 'reputation_select'
  },
  {
    key: 5,
    name: '超值购',
    value: 1,
    keyValue: 'has_subsidy_tag'
  }
]

export const service_guarantee_list = [
  {
    key: 1,
    name: '包邮',
    value: 1,
    keyValue: 'post_free'
  },
  {
    key: 2,
    name: '运费险',
    value: 1,
    keyValue: 'insurance_freight'
  },
  {
    key: 3,
    name: '安心购',
    value: 1,
    keyValue: 'is_assured'
  },
  {
    key: 4,
    name: '随心推资质',
    value: 1,
    keyValue: 'has_sxt'
  }
]

// 商家体验分
export const shop_score_list = [
  {
    key: 1,
    name: '5.0',
    value: '5.0',
    keyValue: 'shop_score'
  },
  {
    key: 2,
    name: '≥4.9',
    value: '4.9-',
    keyValue: 'shop_score'
  },
  {
    key: 3,
    name: '≥4.8',
    value: '4.8-',
    keyValue: 'shop_score'
  },
  {
    key: 4,
    name: '≥4.7',
    value: '4.7-',
    keyValue: 'shop_score'
  },
  {
    key: 5,
    name: '≥4.6',
    value: '4.6-',
    keyValue: 'shop_score'
  }
]

// 商品模式
export const presell_type_list = [
  {
    key: 1,
    name: '现货',
    value: 1,
    keyValue: 'presell_type'
  },
  {
    key: 2,
    name: '预售',
    value: 2,
    keyValue: 'presell_type'
  }
]

// 带货方式
export const commerce_type_list = [
  {
    key: 1,
    name: '直播为主',
    value: 2,
    keyValue: 'has_live'
  },
  {
    key: 2,
    name: '短视频为主',
    value: 2,
    keyValue: 'has_video'
  },
  {
    key: 3,
    name: '商品卡为主',
    value: 2,
    keyValue: 'has_other'
  }
]

// 分享赚
export const shareableQuickFilter = [
  {
    key: 1,
    name: '分享赚',
    value: 2,
    keyValue: 'shareable'
  }
]

// 创作服务
export const creative_services7_list = [
  {
    key: 1,
    name: '投流奖励',
    value: 1,
    keyValue: 'has_flow_reward'
  },
  {
    key: 2,
    name: '创作灵感',
    value: 2,
    keyValue: 'has_ispiration'
  },
  {
    key: 3,
    name: '免费素材',
    value: 2,
    keyValue: 'jx_material_status'
  }
]

// 领样销量门槛
export const free_sample_condition_list = [
  {
    key: 1,
    name: '500以下',
    value: 1,
    keyValue: 'free_sample_condition'
  },
  {
    key: 2,
    name: '1千以下',
    value: 2,
    keyValue: 'free_sample_condition'
  },
  {
    key: 3,
    name: '5千以下',
    value: 3,
    keyValue: 'free_sample_condition'
  }
]

// 样品库存
export const stock_num_list = [
  {
    key: 1,
    name: '≥500',
    value: '500-',
    keyValue: 'stock_num'
  },
  {
    key: 2,
    name: '≥1000',
    value: '1000-',
    keyValue: 'stock_num'
  },
  {
    key: 3,
    name: '≥2000',
    value: '2000-',
    keyValue: 'stock_num'
  },
  {
    key: 4,
    name: '≥5000',
    value: '5000-',
    keyValue: 'stock_num'
  },
  {
    key: 5,
    name: '≥1万',
    value: '10000-',
    keyValue: 'stock_num'
  }
]
