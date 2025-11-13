#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

/**
 * 用于在 postinstall 时替换 node_modules 中的文件
 * 这个脚本会将 fix 文件夹中的文件复制到对应的 node_modules 包中
 */

console.log('🔧 开始应用异步分包补丁...')

// 定义需要替换的现有文件
const filesToReplace = [
  {
    source: './packages/uni-cli-shared/lib/cache.js',
    target: '@dcloudio/uni-cli-shared/lib/cache.js'
  },
  {
    source: './packages/webpack-uni-mp-loader/lib/plugin/generate-json.js',
    target: '@dcloudio/webpack-uni-mp-loader/lib/plugin/generate-json.js'
  },
  {
    source: './packages/webpack-uni-mp-loader/lib/script-new.js',
    target: '@dcloudio/webpack-uni-mp-loader/lib/script-new.js'
  }
  // {
  //   source: './packages/webpack-uni-mp-loader/lib/babel/scoped-component-traverse.js',
  //   target: '@dcloudio/webpack-uni-mp-loader/lib/babel/scoped-component-traverse.js'
  // }
]

// 定义需要新增的文件
const filesToAdd = [
  // {
  // source: './packages/webpack-uni-mp-loader/lib/babel/scoped-async-component-traverse.js',
  // target: '@dcloudio/webpack-uni-mp-loader/lib/babel/scoped-async-component-traverse.js'
  // }
]

let successCount = 0
let errorCount = 0

// 处理需要替换的现有文件
console.log('\n📝 替换现有文件...')
filesToReplace.forEach(({ source, target }) => {
  try {
    // 获取源文件的绝对路径
    const sourcePath = path.resolve(__dirname, source)

    // 检查源文件是否存在
    if (!fs.existsSync(sourcePath)) {
      console.error(`❌ 源文件不存在: ${sourcePath}`)
      errorCount++
      return
    }

    // 获取目标文件的绝对路径
    const targetPath = require.resolve(target)

    // 检查目标文件是否存在
    if (!fs.existsSync(targetPath)) {
      console.error(`❌ 目标文件不存在: ${targetPath}`)
      errorCount++
      return
    }

    // 复制文件
    fs.copyFileSync(sourcePath, targetPath)
    console.log(`✅ 已替换: ${target}`)
    successCount++
  } catch (error) {
    console.error(`❌ 替换失败 ${target}:`, error.message)
    errorCount++
  }
})

// 处理需要新增的文件
console.log('\n📁 新增文件...')
filesToAdd.forEach(({ source, target }) => {
  try {
    // 获取源文件的绝对路径
    const sourcePath = path.resolve(__dirname, source)

    // 检查源文件是否存在
    if (!fs.existsSync(sourcePath)) {
      console.error(`❌ 源文件不存在: ${sourcePath}`)
      errorCount++
      return
    }

    let targetPath
    try {
      // 尝试获取目标文件的绝对路径
      targetPath = require.resolve(target)
      console.log(`⚠️  文件已存在，将被替换: ${target}`)
    } catch (error) {
      // 如果 require.resolve 失败，说明文件不存在，构建路径
      // 处理带作用域的包名，如 @dcloudio/webpack-uni-mp-loader
      let packageName
      let relativePath

      if (target.startsWith('@')) {
        // 带作用域的包名：@scope/package/path -> @scope/package
        const parts = target.split('/')
        packageName = parts[0] + '/' + parts[1] // @dcloudio/webpack-uni-mp-loader
        relativePath = parts.slice(2).join('/') // lib/babel/xxx.js
      } else {
        // 普通包名：package/path -> package
        const parts = target.split('/')
        packageName = parts[0]
        relativePath = parts.slice(1).join('/')
      }

      try {
        const packagePath = require.resolve(packageName + '/package.json')
        const packageDir = path.dirname(packagePath)
        targetPath = path.join(packageDir, relativePath)
      } catch (packageError) {
        console.error(`❌ 无法找到包 ${packageName}:`, packageError.message)
        errorCount++
        return
      }
    }

    // 确保目标目录存在
    const targetDir = path.dirname(targetPath)
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true })
      console.log(`📂 创建目录: ${path.relative(process.cwd(), targetDir)}`)
    }

    // 复制文件
    fs.copyFileSync(sourcePath, targetPath)
    console.log(`✅ 已新增: ${target}`)
    successCount++
  } catch (error) {
    console.error(`❌ 新增失败 ${target}:`, error.message)
    errorCount++
  }
})

console.log('\n📊 补丁应用完成:')
console.log(`   成功: ${successCount} 个文件`)
console.log(`   失败: ${errorCount} 个文件`)

if (errorCount > 0) {
  console.log('\n⚠️  部分文件替换失败，请检查 node_modules 中是否存在对应的包。')
  process.exit(1)
} else {
  console.log('\n🎉 所有补丁已成功应用！')
}
