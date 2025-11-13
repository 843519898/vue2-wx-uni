import { pluck } from 'ramda'

export default function echartOption(
  data = [],
  lineColor = '#FF8260',
  key = 'sales',
  showAvgLine = true,
  areaColor = '#FFEDE8',
  opacity = 1
) {
  try {
    if (!data) {
      return {}
    }
    const yAxis = data |> pluck(key)
    const ylength = yAxis.length
    const yTotal = yAxis.reduce((pre, cur) => {
      return pre + cur
    }, 0)

    const xAxis = data |> pluck('date')
    return {
      option: {
        grid: {
          left: '0',
          right: '0',
          top: '0',
          bottom: '5rpx',
          containLabel: false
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
            data: yAxis,
            type: 'line',
            showSymbol: false,
            smooth: true,
            markLine: showAvgLine
              ? {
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
                }
              : undefined,
            areaStyle: {
              color: areaColor,
              opacity: opacity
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
