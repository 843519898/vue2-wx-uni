export default function echartOption(data = [], data1 = [], key = 'order_num', typeName = '商品总订单量') {
  const date = []

  const count1 = []
  data.forEach((item) => {
    date.push(formatDate(item.date))
    count1.push(item.volume)
  })

  const count2 = []
  data1.forEach((item) => {
    // date.push(formatDate(item.date))
    count2.push(item[key])
    if (!data.length) {
      date.push(formatDate(item.date))
    }
  })
  const option = {
    grid: {
      left: '0',
      right: '6%',
      top: '10%',
      bottom: '20%',
      containLabel: true
    },
    tooltip: {
      trigger: 'axis',
      formatter: function (params) {
        let res = ''
        res += params[0].marker + params[0].seriesName + ': ' + params[0].data
        return res
      }
    },
    axisPointer: {
      lineStyle: {
        color: '#FFE5DF'
      }
    },
    color: ['#CC97FF', '#88DB36', '#60BFFF', '#FF7C89'],
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: date,
      axisTick: {
        show: false
      },
      axisLabel: {
        color: '#999',
        fontSize: 12
      },
      axisLine: {
        lineStyle: {
          color: '#E8EBF1'
        }
      }
    },
    yAxis: [
      {
        nameTextStyle: {
          color: '#999',
          fontWeight: '400',
          padding: [0, 40, 0, 0]
        },
        type: 'value',
        axisLabel: {
          color: '#999',
          fontSize: 12
        },
        axisTick: {
          show: false
        },
        axisLine: {
          lineStyle: {
            color: '#E8EBF1'
          }
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: '#F2F4F8'
          }
        }
      }
    ],
    series: []
  }
  option.series = [
    {
      name: typeName,
      itemStyle: {
        color: '#FF8260',
        opacity: 0.5
      },
      // lineStyle: {
      //   width: 4,
      //   color: '#FF8260',
      //   shadowColor: '#FF8260', //默认透明
      //   shadowBlur: 10
      // },
      data: count2,
      // data: data.length > 0 ? zip(data |> map(it.date) |> map(formatShowTime(_, 'MM/DD')), data |> map(it.total_user)) : [],
      type: 'line',
      smooth: false,
      areaStyle: {
        color: '#FFE2D4'
      }
    }
  ]
  option.legend = {
    show: true,
    type: 'plain',
    data: [typeName],
    x: 'center',
    y: 'bottom'
  }
  if (key === 'order_num') {
    option.series.push({
      name: `我的${typeName}`,
      itemStyle: {
        color: '#4FD1BB',
        opacity: 0.5
      },
      // lineStyle: {
      //   width: 4,
      //   color: '#FF8260',
      //   shadowColor: '#FF8260', //默认透明
      //   shadowBlur: 10
      // },
      data: count1,
      // data: data.length > 0 ? zip(data |> map(it.date) |> map(formatShowTime(_, 'MM/DD')), data |> map(it.total_user)) : [],
      type: 'line',
      smooth: false,
      areaStyle: {
        color: '#FFE2D4'
      }
    })
    option.legend.data.push('我的' + typeName)
  }
  return {
    option
  }
}
function formatDate(val) {
  return val.replace(/^(\d{4})(\d{2})(\d{2})$/, '$2/$3')
}
