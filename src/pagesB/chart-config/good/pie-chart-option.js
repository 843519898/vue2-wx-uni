import { descend, pluck, prop, sort } from 'ramda'

export default function echartOption(data = []) {
  data.map((item) => {
    item.value = (item.rate * 100).toFixed(2)
    return item
  })
  const colorList = data.reverse()
  return {
    option: {
      color: colorList |> pluck('color'),
      legend: {
        show: false,
        top: 'center',
        right: '10%',
        orient: 'vertical',
        itemGap: 12,
        itemWidth: 8,
        itemHeight: 8,
        icon: 'circle',
        textStyle: {
          color: '#333',
          fontSize: 14
        },
        selected: {},
        data: data |> sort(descend(prop('rate')))
      },
      series: [
        {
          name: '带货类目',
          type: 'pie',
          radius: ['55%', '80%'],
          // center: ['25%', '50%'],
          avoidLabelOverlap: false,
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: '14',
              color: '#333',
              lineHeight: 20,
              formatter: '{c}%\n{b}'
            }
          },
          labelLine: {
            show: false
          },
          data
        }
      ]
    }
  }
}
