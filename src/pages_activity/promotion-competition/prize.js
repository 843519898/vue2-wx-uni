export function isRankPrize(currentTabs = 0, rank = 1, navKey = 0) {
  if (navKey === 1) {
    return '蝉妈妈7天会员'
  }
  const obj1 = {
    0: '飞天茅台',
    1: '飞天茅台',
    2: 'iPhone 15 1台',
    3: '飞天茅台'
  }
  const obj2 = {
    0: '666元现金',
    1: '888元现金',
    2: '1888元现金',
    3: '1888元现金'
  }
  if (rank === 1) {
    return obj1[currentTabs]
  } else if (rank === 2) {
    return obj2[currentTabs]
  } else if (rank === 3) {
    return '500元投流劵'
  } else if (rank > 3 && rank < 11) {
    return '200元投流劵'
  } else {
    return '-  '
  }
}
