import { getNumberShow } from '@/utils/tools'

import { formatTime } from '@/utils/tools'

//全部的数据、当前的角标、日期、Y轴对应的值、是否需要转换时间
export default function echartOption(
  data = [],
  currentDate = 0,
  time = 'time',
  amount = 'total_amount',
  isFormatTime = true
) {
  const date = []
  const count1 = []
  const feaTime = []
  let nowDate = []
  let isGridLeft = false
  data.forEach((item) => {
    date.push(formatDate(item[time]))
    if (currentDate === 0) {
      const h = formatTime(new Date(), 'HH')
      if (h - 0 === item[time] - 0) {
        nowDate = [formatTime(new Date(), 'HH'), item[amount]]
      }
      if (h - 0 < item[time] - 0) {
        feaTime.push(item[amount])
      } else {
        count1.push(item[amount])
        feaTime.push('-')
      }
    } else {
      count1.push(item[amount])
    }
    if (item[amount]) {
      isGridLeft = true
    }
  })
  return {
    option: {
      grid: {
        left: isGridLeft ? '-38rpx' : '-25rpx',
        right: '0',
        top: '0',
        bottom: '-13rpx',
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
        splitArea: {
          show: true
        },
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
          show: false,
          min: 0,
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
          name: 'typeName',
          itemStyle: {
            color: '#ffffff',
            opacity: 1
          },
          markPoint: {
            symbol: 'circle',
            // symbol: (value) => {
            //   console.log(value)
            //   return 'Image://https://cdn-static.chanmama.com/sub-module/static-file/e/8/d5077e3929'
            // },
            symbolSize: [10, 10],
            data: [{ name: '', value: '', xAxis: nowDate[0], yAxis: nowDate[1] }]
          },
          data: count1,
          // data: data.length > 0 ? zip(data |> map(it.date) |> map(formatShowTime(_, 'MM/DD')), data |> map(it.total_user)) : [],
          type: 'line',
          showSymbol: false,
          smooth: false
          // TODO: 异步分包导入 js
          // areaStyle: {
          //   color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          //     {
          //       offset: 0,
          //       color: 'rgba(255, 219, 209, 1)'
          //     },
          //     {
          //       offset: 1,
          //       color: 'rgba(255, 238, 234, 0)'
          //     }
          //   ])
          // }
        },
        {
          name: 'typeName',
          itemStyle: {
            color: '#ffffff',
            opacity: 1,
            normal: {
              lineStyle: {
                color: '#ffffff',
                width: 2,
                type: 'dotted'
              }
            }
          },
          data: feaTime,
          // data: data.length > 0 ? zip(data |> map(it.date) |> map(formatShowTime(_, 'MM/DD')), data |> map(it.total_user)) : [],
          type: 'line',
          showSymbol: false,
          smooth: false
          // areaStyle: {
          //   color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          //     {
          //       offset: 0,
          //       color: 'rgba(255, 255, 255, 1)'
          //     },
          //     {
          //       offset: 1,
          //       color: 'rgba(255, 255, 255, 0)'
          //     }
          //   ])
          // }
        }
      ],
      tooltip: {
        formatter: ''
      }
    }
  }
}
function formatDate(val) {
  return val.replace(/^(\d{4})(\d{2})(\d{2})$/, '$2/$3')
}
