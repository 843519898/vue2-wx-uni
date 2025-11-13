export async function createImage(component, selector) {
  return new Promise((resolve, reject) => {
    component
      .createSelectorQuery()
      .select(selector)
      .fields({ node: true, size: true })
      .exec((res) => {
        try {
          // Canvas 对象
          const { width, height, node: canvas } = res[0]
          // 渲染上下文
          const ctx = canvas.getContext('2d')
          // console.log(ctx)
          // console.log(canvas)
          // 获取设备像素比
          const dpr = wx.getSystemInfoSync().pixelRatio
          canvas.style = {}
          // canvas.style.width = canvas.width + 'px'
          // canvas.style.height = canvas.height + 'px'

          canvas.width = width * dpr
          canvas.height = height * dpr

          ctx.scale(dpr, dpr)
          const image = canvas.createImage()
          // 图片加载完成回调
          image.onload = () => {
            // 将图片绘制到 canvas 上
            ctx.drawImage(image, 0, 0, width, height)
            ctx.font = `${28}px Microsoft YaHei`
            // ctx.textAlgin = 'center'
            ctx.fillStyle = '#FF5110'
            const date = new Date()
            const month = date.getMonth() + 1
            const day = date.getDate()
            ctx.fillText(`${month}月${day}日`, width * (108 / 500) + 10, height * (140 / 400) + 20)
            ctx.font = `${12}px Microsoft YaHei`
            ctx.fillText('蝉选推荐', width * (108 / 500) + 35, height * (140 / 400) + 45)
            wx.canvasToTempFilePath(
              {
                canvas: canvas, // canvas 实例
                success(res) {
                  // canvas 生成图片成功
                  resolve(res.tempFilePath)
                },
                fail(e) {
                  reject(e)
                }
              },
              this
            )
          }
          image.onerror = (e) => {
            reject(e)
          }
          // 设置图片src
          image.src = 'https://cdn-static.chanmama.com/sub-module/static-file/c/7/67310300cb'
        } catch (e) {
          reject(e)
        }
      })
  })
}

export async function createImageTraditional(component, id, width, height) {
  return new Promise((resolve, reject) => {
    const ctx = wx.createCanvasContext(id)
    try {
      // const { width, height, node: canvas } = res[0]
      // // 渲染上下文
      // const ctx = canvas.getContext('2d')
      // // console.log(ctx)
      // // console.log(canvas)
      // // 获取设备像素比
      // const dpr = wx.getSystemInfoSync().pixelRatio
      // canvas.style = {}
      // // canvas.style.width = canvas.width + 'px'
      // // canvas.style.height = canvas.height + 'px'
      //
      // canvas.width = width * dpr
      // canvas.height = height * dpr
      //
      // ctx.scale(dpr, dpr)
      ctx.drawImage(require('@/pages_instool/static/pallet.png'), 0, 0, width, height)
      ctx.draw(false, function () {
        ctx.font = `${28}px Microsoft YaHei`
        // ctx.textAlgin = 'center'
        ctx.fillStyle = '#FF5110'
        const date = new Date()
        const month = date.getMonth() + 1
        const day = date.getDate()
        ctx.fillText(`${month}月${day}日`, width * (108 / 500) + 10, height * (140 / 400) + 20)
        ctx.font = `${12}px Microsoft YaHei`
        ctx.fillText('蝉选推荐', width * (108 / 500) + 35, height * (140 / 400) + 45)
        ctx.draw(true, function () {
          wx.canvasToTempFilePath(
            {
              canvasId: id,
              quality: 1,
              success(res) {
                // canvas 生成图片成功
                resolve(res.tempFilePath)
              },
              fail(e) {
                reject(e)
              }
            },
            component
          )
        })
      })
    } catch (e) {
      reject(e)
    }
  })
}

export function isTempFileValid(filePath) {
  if (!filePath) {
    return false
  } else {
    const fs = wx.getFileSystemManager()
    try {
      fs.accessSync(filePath)
      console.log('share image exits!')
      return true
    } catch (e) {
      console.log('share image not exits!')
      console.error(e)
      return false
    }
  }
}
