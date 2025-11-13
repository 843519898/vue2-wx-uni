import request from '@/utils/request'

/*
  生成货盘
 */
export function generatePallet(data) {
  return request(
    'v1/pallet/generate',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

/*
  添加货盘车
 */
export function addPalletCart(data) {
  return request(
    'v1/pallet_cart/add',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

/*
  删除货盘车商品
 */
export function removePallet(data) {
  return request(
    'v1/pallet_cart/remove',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

/*
  清空货盘车
 */
export function clearPallet(data) {
  return request(
    'v1/pallet_cart/clear',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

/*
  货盘车商品列表
 */
export function getPalletList(data) {
  return request(
    'v1/pallet_cart/list',
    {
      method: 'GET',
      data
    },
    {
      serviceType: 2
    }
  )
}

/*
  达人日志-媒介维度统计信息
 */
export function getMediaCount(params) {
  return request(
    'v1/author/log/media_count',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

/*
  达人日志-日志列表
 */
export function getLogList(params) {
  return request(
    'v1/author/log/op_record_list',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

// 取消收藏货盘
export function cancelPalletFav(data) {
  return request(
    'v1/palletfav/canclefav',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

// 收藏货盘
export function PalletFav(data) {
  return request(
    'v1/palletfav/fav',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

// 货盘收藏列表
export function getPalletFav(data) {
  return request(
    'v1/palletfav/list',
    {
      method: 'GET',
      data
    },
    {
      serviceType: 2
    }
  )
}

// 编辑货盘标题

export function editPalletTitle(data) {
  return request(
    'v1/palletfav/edit_title',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

// 收藏详情
export function palletFavDetail(data) {
  return request(
    'v1/palletfav/detail',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

// 删除货盘商品
export function editPalletFavProduct(data) {
  return request(
    'v1/palletfav/edit_product',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

// 取消收藏
export function canclefav(data) {
  return request(
    'v1/palletfav/canclefav',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

//分页查询货盘推送配置
export function palletConfigList(params) {
  return request(
    'v1/pallet_config/list',
    {
      method: 'GET',
      params
    },
    {
      serviceType: 2
    }
  )
}

// 添加货盘推送配置
export function palletConfigAdd(data) {
  return request(
    'v1/pallet_config/add',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}

// 编辑货盘推送配置
export function palletConfigEdit(data) {
  return request(
    'v1/pallet_config/edit',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}
// 删除货盘推送配置
export function palletConfigRemove(data) {
  return request(
    'v1/pallet_config/remove',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 2
    }
  )
}
