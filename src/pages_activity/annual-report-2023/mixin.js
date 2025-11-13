export default {
  onShareAppMessage() {
    return {
      title: '蝉选2023达人年度报告来啦！你比想象的更厉害！',
      imageUrl: require('@cdn?1a3fc281ce39'),
      path: `pages_activity/annual-report-2023/index?channel_id=10022`
    }
  }
}
