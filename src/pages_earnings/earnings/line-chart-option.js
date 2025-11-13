import { map, pluck } from 'ramda'

const circlePointSize = 5
export default function echartOption(data, dateType, isValid) {
  let time = data |> pluck('key')
  const legendData = isValid ? ['有效销售额', '有效订单', '有效佣金'] : ['总销售额', '总订单数', '总预估佣金']
  const divide = (x) => Math.round(x / 100)
  const amount = data |> pluck('efc_total_pay_amount') |> map(divide) // 有效销售额
  const orderCount = data |> pluck('efc_order_cnt') // 有效订单数
  const commission = data |> pluck('efc_estimated_total_commission') |> map(divide) // 有效预估佣金
  const total_amount = data |> pluck('total_pay_amount') |> map(divide) // 总销售额
  const total_order_count = data |> pluck('order_cnt') // 总订单数
  const estimated_commission = data |> pluck('estimated_commission') |> map(divide) // 总预估佣金
  const seriesData = isValid
    ? [amount, orderCount, commission]
    : [total_amount, total_order_count, estimated_commission]
  if (dateType == '时') {
    for (let i = 0; i < time.length; i++) {
      time[i] += ':00'
    }
  } else {
    for (let i = 0; i < time.length; i++) {
      let arr = time[i].split('').splice(4, 4)
      arr.splice(2, 0, '/')
      time[i] = arr.join('')
    }
  }
  return {
    option: {
      color: ['#ff5628', '#0c99ff', '#03d696'],
      legend: {
        data: legendData,
        show: false
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'line',
          lineStyle: {
            type: 'dashed'
          }
        }
      },
      grid: {
        top: '3%',
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: time,
        axisLabel: {
          color: '#999',
          fontSize: 10
        }
      },
      yAxis: {
        type: 'value',
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          color: '#999',
          fontSize: 10
        }
      },
      series: [
        {
          name: legendData[0],
          type: 'line',
          data: seriesData[0],
          symbol: 'circle',
          symbolSize: circlePointSize,
          showSymbol: false,
          itemStyle: {
            borderColor: '#ffffff', //拐点边框颜色
            borderWidth: 2, //拐点边框大小
            shadowColor: 'rgba(255, 119, 82, 0.2)',
            shadowBlur: 5,
            shadowOffsetY: 3
          }
        },
        {
          name: legendData[1],
          type: 'line',
          data: seriesData[1],
          symbol: 'circle',
          symbolSize: circlePointSize,
          showSymbol: false,
          itemStyle: {
            borderColor: '#ffffff', //拐点边框颜色
            borderWidth: 2, //拐点边框大小
            shadowColor: 'rgba(12, 153, 255, 0.2)',
            shadowBlur: 5,
            shadowOffsetY: 3
          }
        },
        {
          name: legendData[2],
          type: 'line',
          data: seriesData[2],
          symbol: 'circle',
          symbolSize: circlePointSize,
          showSymbol: false,
          itemStyle: {
            borderColor: '#ffffff', //拐点边框颜色
            borderWidth: 2, //拐点边框大小
            shadowColor: 'rgba(3, 214, 150, 0.2)',
            shadowBlur: 5,
            shadowOffsetY: 3
          }
        }
      ],
      graphic: [
        {
          type: 'image',
          right: '5%',
          bottom: '5%',
          style: {
            image: require('@cdn?9dd4541a30ff'),
            width: 107,
            height: 42
          }
        }
      ]
    }
  }
}
