import { shop_score_list, stock_num_list } from './selectList'

export function code2Api(formData) {
  // 价格
  let activity_price = ''
  if (formData.price_min || formData.price_max) {
    activity_price = `${formData.price_min}-${formData.price_max}`
  }
  //佣金率
  let cos_ratio = ''
  if (formData.cos_ratio_min || formData.cos_ratio_max) {
    cos_ratio = `${formData.cos_ratio_min}-${formData.cos_ratio_max}`
  }
  //7日销量
  let volume = ''
  if (formData.volume_min || formData.volume_max) {
    volume = `${formData.volume_min}-${formData.volume_max}`
  }
  //关联达人
  let author_count = ''
  if (formData.author_count_min || formData.author_count_max) {
    author_count = `${formData.author_count_min}-${formData.author_count_max}`
  }
  //出单率
  let day_order_rate = ''
  if (formData.day_order_rate_min || formData.day_order_rate_max) {
    day_order_rate = `${formData.day_order_rate_min}-${formData.day_order_rate_max}`
  }
  //7日浏览量
  let pv_count = ''
  if (formData.pv_count_min || formData.pv_count_max) {
    pv_count = `${formData.pv_count_min}-${formData.pv_count_max}`
  }
  let promotion_end_time = ''
  if (formData.promotion_end_time == 2 && formData.is_commission.includes(3)) {
    promotion_end_time = '7-'
  } else if (formData.promotion_end_time == 3 && formData.is_commission.includes(3)) {
    promotion_end_time = '30-'
  } else if (formData.promotion_end_time == 4 && formData.is_commission.includes(3)) {
    promotion_end_time = '60-'
  }
  return {
    id: formData.id ?? undefined,
    pallet_id: formData.pallet_id ?? undefined,
    pallet_name: formData.pallet_name || '',
    category_name: formData.category_name || '',
    category_id: formData.category_id || '',
    activity_price,
    cos_ratio,
    volume,
    promotion_end_time,
    has_flow_reward: formData.creative_services.includes(1) ? 1 : 0,
    has_ispiration: formData.creative_services.includes(2) ? 2 : 0,
    jx_material_status: formData.creative_services.includes(3) ? 2 : 0,
    author_count,
    search_str: formData.search_str ?? '',
    has_live: formData.commerce_type === 1 ? 2 : 1,
    has_video: formData.commerce_type === 2 ? 2 : 1,
    has_other: formData.commerce_type === 3 ? 2 : 1,
    presell_type: formData.presell_type,
    shop_score: shop_score_list.find((it) => it.key === formData.shop_score)?.value ?? '',
    day_order_rate,
    pv_count,
    free_sample_condition: formData.free_sample_condition,
    stock_num: stock_num_list.find((it) => it.key === formData.stock_num)?.value ?? '',
    is_highest_commission: formData.is_commission.includes(1) ? 1 : 0,
    // is_commission_stable: formData.is_commission.includes(2) ? 1 : 0,
    is_high_ratio_group: formData.is_commission.includes(2) ? 1 : 0,
    cx_high_commission: formData.is_commission.includes(3) ? 1 : 0,
    low_price: formData.quality.includes(1) ? 1 : 0,
    has_shop_brand_tag: formData.quality.includes(2) ? 1 : 0,
    has_douyin_goods_tag: formData.quality.includes(3) ? 1 : 0,
    reputation_select: formData.quality.includes(4) ? 1 : 0,
    has_subsidy_tag: formData.quality.includes(5) ? 1 : 0,
    post_free: formData.service_guarantee.includes(1) ? 1 : 0,
    insurance_freight: formData.service_guarantee.includes(2) ? 1 : 0,
    is_assured: formData.service_guarantee.includes(3) ? 1 : 0,
    has_sxt: formData.service_guarantee.includes(4) ? 1 : 0,
    banner_id: formData.custom_tag_id ? 0 : formData.banner_id,
    shareable: formData.shareable ?? 0,
    custom_tag_id: formData.custom_tag_id ?? 0
  }
}

export function api2Code(apiData) {
  // 价格
  const priceArr = apiData.activity_price?.split('-') ?? ''
  const price_min = priceArr?.[0] ?? ''
  const price_max = priceArr?.[1] ?? ''
  // 佣金率
  const cosRatioArr = apiData.cos_ratio?.split('-') ?? ''
  const cos_ratio_min = cosRatioArr?.[0] ?? ''
  const cos_ratio_max = cosRatioArr?.[1] ?? ''
  // 7日销量
  const volumeArr = apiData.volume?.split('-') ?? ''
  const volume_min = volumeArr?.[0] ?? ''
  const volume_max = volumeArr?.[1] ?? ''
  // 关联达人
  const author_countArr = apiData.author_count?.split('-') ?? ''
  const author_count_min = author_countArr?.[0] ?? ''
  const author_count_max = author_countArr?.[1] ?? ''
  // 出单率
  const day_order_rateArr = apiData.day_order_rate?.split('-') ?? ''
  const day_order_rate_min = day_order_rateArr?.[0] ?? ''
  const day_order_rate_max = day_order_rateArr?.[1] ?? ''
  // 7日浏览量
  const pv_countArr = apiData.pv_count?.split('-') ?? ''
  const pv_count_min = pv_countArr?.[0] ?? ''
  const pv_count_max = pv_countArr?.[1] ?? ''
  //creative_services
  let creative_services = []
  if (apiData.has_flow_reward === 1) {
    creative_services.push(1)
  }
  if (apiData.has_ispiration === 2) {
    creative_services.push(2)
  }
  if (apiData.jx_material_status === 2) {
    creative_services.push(3)
  }
  // commerce_type
  let commerce_type = 0
  if (apiData.has_live === 2) {
    commerce_type = 1
  } else if (apiData.has_video === 2) {
    commerce_type = 2
  } else if (apiData.has_other === 2) {
    commerce_type = 3
  } else {
    commerce_type = 0
  }
  //service_guarantee
  let service_guarantee = []
  if (apiData.post_free === 1) {
    service_guarantee.push(1)
  }
  if (apiData.insurance_freight === 1) {
    service_guarantee.push(2)
  }
  if (apiData.is_assured === 1) {
    service_guarantee.push(3)
  }
  if (apiData.has_sxt === 1) {
    service_guarantee.push(4)
  }
  // is_commission
  let is_commission = []
  if (apiData.is_highest_commission === 1) {
    is_commission.push(1)
  }
  // if (apiData.is_commission_stable === 1) {
  //   is_commission.push(2)
  // }
  if (apiData.is_high_ratio_group === 1) {
    is_commission.push(2)
  }
  if (apiData.cx_high_commission === 1) {
    is_commission.push(3)
  }
  // quality
  let quality = []
  if (apiData.low_price === 1) {
    quality.push(1)
  }
  if (apiData.has_shop_brand_tag === 1) {
    quality.push(2)
  }
  if (apiData.has_douyin_goods_tag === 1) {
    quality.push(3)
  }
  if (apiData.reputation_select === 1) {
    quality.push(4)
  }
  if (apiData.has_subsidy_tag === 1) {
    quality.push(5)
  }
  let promotion_end_time = 1
  if (apiData.promotion_end_time == '7-') {
    promotion_end_time = 2
  } else if (apiData.promotion_end_time == '30-') {
    promotion_end_time = 3
  } else if (apiData.promotion_end_time == '60-') {
    promotion_end_time = 4
  }
  return {
    id: apiData.id ?? undefined,
    pallet_id: apiData.pallet_id ?? apiData.id ?? undefined,
    pallet_type: apiData.pallet_type,
    pallet_name: apiData.pallet_name || '',
    category_name: apiData.category_name || '',
    category_id: apiData.category_id || '',
    search_str: apiData.search_str || '',
    price_min,
    price_max,
    cos_ratio_min,
    cos_ratio_max,
    volume_min,
    volume_max,
    creative_services,
    author_count_min,
    author_count_max,
    commerce_type,
    promotion_end_time,
    presell_type: apiData.presell_type,
    service_guarantee,
    shop_score: shop_score_list.find((it) => it.value === apiData.shop_score)?.key ?? 0,
    day_order_rate_min,
    day_order_rate_max,
    pv_count_min,
    pv_count_max,
    free_sample_condition: apiData.free_sample_condition,
    stock_num: stock_num_list.find((it) => it.value === apiData.stock_num)?.key ?? 0,
    is_commission,
    quality,
    banner_id: apiData?.custom_tag_id || apiData.banner_id || 0,
    custom_tag_id: apiData?.custom_tag_id || 0,
    shareable: apiData.shareable || 0
  }
}
