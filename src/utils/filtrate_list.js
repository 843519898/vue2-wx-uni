// 创作素材
export const creativeMaterialsList = [
  { value: 2, name: '免费素材', isSelected: false, keyName: 'jx_material_status' }
]

// 商品模式
export const productModeList = [
  { value: 1, name: '现货', isSelected: false, keyName: 'presell_type' },
  { value: 2, name: '预售', isSelected: false, keyName: 'presell_type' }
]

// 服务保障
export const serviceGuaranteeList = [
  { value: 1, name: '抖in好物', isSelected: false, keyName: 'has_douyin_goods_tag' },
  { value: 1, name: '安心购', isSelected: false, keyName: 'is_assured' },
  { value: 1, name: '品牌', isSelected: false, keyName: 'has_shop_brand_tag' }
]

// 商家体验分
export const businessExperienceScoreList = [
  { value: '5.0-', name: '5.0', isSelected: false, keyName: 'shop_score' },
  { value: '4.9-', name: '4.9以上', isSelected: false, keyName: 'shop_score' },
  { value: '4.8-', name: '4.8以上', isSelected: false, keyName: 'shop_score' },
  { value: '4.7-', name: '4.7以上', isSelected: false, keyName: 'shop_score' },
  { value: '4.6-', name: '4.6以上', isSelected: false, keyName: 'shop_score' }
]

// 佣金率
export const commissionRateList = [
  { value: '10-20', name: '10%~20%', isSelected: false, keyName: 'cos_ratio' },
  { value: '20-30', name: '20%~30%', isSelected: false, keyName: 'cos_ratio' },
  { value: '30-', name: '30%以上', isSelected: false, keyName: 'cos_ratio' }
]

// 价格
export const priceList = [
  { value: '0-10', name: '0~10元', isSelected: false, keyName: 'activity_price' },
  { value: '11-50', name: '11~50元', isSelected: false, keyName: 'activity_price' },
  { value: '51-100', name: '51~100元', isSelected: false, keyName: 'activity_price' }
]

// 样品库存
export const sampleInventoryList = [
  { value: '500-', name: '500以上', isSelected: false, keyName: 'stock_num' },
  { value: '1000-', name: '1000以上', isSelected: false, keyName: 'stock_num' },
  { value: '2000-', name: '2000以上', isSelected: false, keyName: 'stock_num' },
  { value: '5000-', name: '5000以上', isSelected: false, keyName: 'stock_num' },
  { value: '10000-', name: '10000以上', isSelected: false, keyName: 'stock_num' }
]

// 领样门槛
export const libraryFreeAampleList = [
  { value: 1, name: '橱窗销量≤500', isSelected: false, keyName: 'free_sample_condition' },
  { value: 2, name: '橱窗销量≤1000', isSelected: false, keyName: 'free_sample_condition' },
  { value: 3, name: '橱窗销量≤2000', isSelected: false, keyName: 'free_sample_condition' },
  { value: 4, name: '橱窗销量≤5000', isSelected: false, keyName: 'free_sample_condition' },
  { value: 5, name: '橱窗销量>5000', isSelected: false, keyName: 'free_sample_condition' }
]

// 7天关联达人
export const relateAuthorList = [
  { value: '0-100', name: '0~100人', isSelected: false, keyName: 'author_count' },
  { value: '101-500', name: '101~500人', isSelected: false, keyName: 'author_count' },
  { value: '501-1000', name: '501~1000人', isSelected: false, keyName: 'author_count' },
  { value: '1001-5000', name: '1001~5000人', isSelected: false, keyName: 'author_count' },
  { value: '5000-', name: '5000人以上', isSelected: false, keyName: 'author_count' }
]

// 7日浏览量
export const countList = [
  { value: '0-1000', name: '0~1000', isSelected: false, keyName: 'pv_count' },
  { value: '1001-10000', name: '1001~1W', isSelected: false, keyName: 'pv_count' },
  { value: '10000-100000', name: '1W~10W', isSelected: false, keyName: 'pv_count' },
  { value: '100000-200000', name: '10W~20W', isSelected: false, keyName: 'pv_count' },
  { value: '200000-', name: '20W以上', isSelected: false, keyName: 'pv_count' }
]

// 7日销量
export const saleList = [
  { value: '0-1000', name: '0~1000', isSelected: false, keyName: 'volume' },
  { value: '1001-5000', name: '1001~5000', isSelected: false, keyName: 'volume' },
  { value: '5001-10000', name: '5001~1W', isSelected: false, keyName: 'volume' },
  { value: '10000-50000', name: '1W~5W', isSelected: false, keyName: 'volume' },
  { value: '50000-', name: '5W以上', isSelected: false, keyName: 'volume' }
]

export default {
  serviceGuaranteeList,
  businessExperienceScoreList,
  commissionRateList,
  priceList,
  libraryFreeAampleList,
  relateAuthorList,
  countList,
  saleList
}
