import { getNumberShow } from '@/utils/tools'

export default function echartOption(
  data = [],
  key = 'order_num',
  typeName = '小店商家体验分',
  tooltipEndSymbol = ''
) {
  const date = []
  const count1 = []
  data.forEach((item) => {
    date.push(formatDate(item.day))
    count1.push(item.expr_score)
  })
  return {
    option: {
      grid: {
        left: '0',
        right: '6%',
        top: '10%',
        bottom: '0',
        containLabel: true
      },
      tooltip: {
        trigger: 'axis'
        // formatter: '{b0}: {c0}'
        // formatter: function (params) {
        //   let res = ''
        //   res += params[0].marker + params[0].seriesName + ': ' + getNumberShow(params[0].data) + tooltipEndSymbol
        //   return res
        // }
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
            formatter: getNumberShow,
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
      series: [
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
          data: count1,
          // data: data.length > 0 ? zip(data |> map(it.date) |> map(formatShowTime(_, 'MM/DD')), data |> map(it.total_user)) : [],
          type: 'line',
          smooth: false,
          areaStyle: {
            color: '#FFE2D4'
          }
        }
      ]
    }
  }
}
function formatDate(val) {
  return val.replace(/^(\d{4})(\d{2})(\d{2})$/, '$2/$3')
}
