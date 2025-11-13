// import { isRelease } from '@/utils/env'

let list = ['navigateTo', 'redirectTo', 'reLaunch', 'switchTab']
list.forEach((item) => {
  uni.addInterceptor(item, {
    success(result) {
      let pages = getCurrentPages().pop()
      let path = pages?.route ?? ''
      let msg = result.errMsg ?? ''
      let opentype = msg.split(':')[0] ?? ''
      console.log('guard', item, path, pages)
      // let pagesCurrent = getCurrentPages()
      // console.log(pagesCurrent, 'pagesCurrentpagesCurrent')
      // if (!isRelease) {
      //   return
      // }
    },
    complete(e) {
      console.log('complete', e)
    }
  })
})
