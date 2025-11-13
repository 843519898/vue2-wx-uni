import { getNumberShow, getSection, getRatioSection } from '@/utils/tools'

export default function echartOption(
  data = [],
  key = 'order_num',
  typeName = '商品总订单量',
  tooltipEndSymbol = ''
) {
  const date = []
  const count1 = []
  data.forEach((item) => {
    date.push(formatDate(item.date))
    count1.push(item[key])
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
        trigger: 'axis',
        formatter: function (params) {
          let res = params[0].name + ' '
          for (let i = 0; i < params.length; i++) {
            res +=
              params[i].seriesName +
              ': ' +
              (typeName === '体验分'
                ? params[i].data
                : typeName == '出单率'
                ? getRatioSection(params[i].data)
                : getSection(params[i].data))
          }
          return res
        }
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
          min: 0,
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
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: 'rgba(255, 105, 67, 0.52)' // 高亮时的起始颜色
                },
                {
                  offset: 1,
                  color: 'rgba(255, 255, 255, 0)' // 高亮时的结束颜色
                }
              ]
            }
          }
        }
      ]
    }
  }
}
function formatDate(val) {
  return val.replace(/^(\d{4})(\d{2})(\d{2})$/, '$2/$3')
}
