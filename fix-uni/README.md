# 异步分包补丁使用指南

这个补丁包含了 uni-app 异步分包功能的相关文件，来自 commit `18e80825782dd34c2f7ccf89c4c217e4bbeb2a14`。

## 📁 文件结构

```
fix-uni/
├── apply-patches.js          # 补丁应用脚本
├── packages/
│   ├── uni-cli-shared/
│   │   └── lib/
│   │       └── cache.js      # 缓存优化
│   └── webpack-uni-mp-loader/
│       └── lib/
│           ├── babel/
│           │   ├── scoped-async-component-traverse.js  # 新增：异步组件遍历
│           │   └── scoped-component-traverse.js        # 新增：组件遍历优化
│           ├── plugin/
│           │   └── generate-json.js                    # JSON 生成插件优化
│           └── script-new.js                           # 脚本处理优化
└── README.md
```

## 🚀 使用方法

### 方法一：在项目中使用 postinstall

1. 将 `fix-uni` 文件夹复制到你的项目根目录
2. 在 `package.json` 中添加：

```json
{
  "scripts": {
    "postinstall": "node fix-uni/apply-patches.js"
  }
}
```

3. 运行 `npm install` 或 `yarn install`

### 方法二：手动应用补丁

```bash
node fix-uni/apply-patches.js
```

## 📝 补丁说明

### 替换的现有文件
- `@dcloudio/uni-cli-shared/lib/cache.js` - 缓存机制优化
- `@dcloudio/webpack-uni-mp-loader/lib/plugin/generate-json.js` - JSON 生成逻辑优化
- `@dcloudio/webpack-uni-mp-loader/lib/script-new.js` - 脚本处理逻辑优化

### 新增的文件
- `@dcloudio/webpack-uni-mp-loader/lib/babel/scoped-async-component-traverse.js` - 异步组件遍历器
- `@dcloudio/webpack-uni-mp-loader/lib/babel/scoped-component-traverse.js` - 组件遍历器优化

## ⚠️ 注意事项

1. **依赖要求**：确保项目中已安装以下包：
   - `@dcloudio/uni-cli-shared`
   - `@dcloudio/webpack-uni-mp-loader`

2. **重新安装**：每次 `npm install` 或 `yarn install` 后需要重新应用补丁

3. **CI/CD**：建议在持续集成流程中也添加 postinstall 脚本

4. **版本兼容性**：此补丁基于特定版本开发，使用前请确认兼容性

## 🔧 脚本功能

补丁脚本会自动：
- ✅ 检查源文件是否存在
- ✅ 查找目标包的位置
- ✅ 创建必要的目录结构
- ✅ 区分新增文件和替换文件
- ✅ 提供详细的执行日志
- ✅ 错误处理和状态报告

## 📊 执行示例

```
🔧 开始应用异步分包补丁...

📝 替换现有文件...
✅ 已替换: @dcloudio/uni-cli-shared/lib/cache.js
✅ 已替换: @dcloudio/webpack-uni-mp-loader/lib/plugin/generate-json.js
✅ 已替换: @dcloudio/webpack-uni-mp-loader/lib/script-new.js

📁 新增文件...
📂 创建目录: node_modules/@dcloudio/webpack-uni-mp-loader/lib/babel
✅ 已新增: @dcloudio/webpack-uni-mp-loader/lib/babel/scoped-async-component-traverse.js
✅ 已新增: @dcloudio/webpack-uni-mp-loader/lib/babel/scoped-component-traverse.js

📊 补丁应用完成:
   成功: 5 个文件
   失败: 0 个文件

🎉 所有补丁已成功应用！
```