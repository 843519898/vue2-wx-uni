import { pluck } from 'ramda'

export default function echartOption(data = [], lineColor = '#FF8260', yKey = 'sales') {
  try {
    if (!data) {
      return {}
    }
    const yAxis = data |> pluck(yKey)
    const ylength = yAxis.length
    const yTotal = yAxis.reduce((pre, cur) => {
      return pre + cur
    }, 0)
    const xAxis = data |> pluck('date')
    return {
      option: {
        animation: false,
        grid: {
          left: '-56rpx',
          right: '0',
          top: '0',
          bottom: '-45%',
          containLabel: true
        },
        axisPointer: {
          lineStyle: {
            color: '#FFE5DF'
          }
        },
        color: ['#CC97FF', '#88DB36', '#60BFFF', '#FF7C89'],
        xAxis: {
          show: false,
          type: 'category',
          boundaryGap: false,
          data: xAxis,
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
            show: false,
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
        series: [
          {
            name: '1',
            itemStyle: {
              color: lineColor,
              opacity: 0.5
            },
            // lineStyle: {
            //   width: 4,
            //   color: '#FF8260',
            //   shadowColor: '#FF8260', //默认透明
            //   shadowBlur: 10
            // },
            data: yAxis,
            // data: data.length > 0 ? zip(data |> map(it.date) |> map(formatShowTime(_, 'MM/DD')), data |> map(it.total_user)) : [],
            type: 'line',
            showSymbol: false,
            smooth: false,
            markLine: {
              silent: true,
              symbol: ['none', 'none'],
              lineStyle: {
                //设置该线样式
                normal: {
                  type: 'dashed',
                  color: lineColor
                }
              },
              data: [{ yAxis: Math.floor(yTotal / ylength), name: '' }]
            },
            areaStyle: {
              // TODO: 异步分包导入 js
              // color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              //   { offset: 0, color: '#FF6941' },
              //   { offset: 1, color: '#fff' }
              // ])
            }
          }
        ]
      }
    }
  } catch (e) {
    console.log(e)
    return {}
  }
}
function formatDate(val) {
  return val.replace(/^(\d{4})(\d{2})(\d{2})$/, '$2/$3')
}
