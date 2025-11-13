# cmm-selection-wxapp

## Project setup
```
PUPPETEER_SKIP_DOWNLOAD=1 npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).

### 关于优化[官方]文献
[分包异步化](https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages/async.html)
[小程序性能优化指南](https://developers.weixin.qq.com/community/develop/doc/00040e5a0846706e893dcc24256009)
[代码按需注入与初始渲染缓存](https://developers.weixin.qq.com/community/business/doc/000a2657c989e82afcfd720285600d)

### 关于发版
- 体验版
合并特性分支到ci分支，ci机器人1自动打包并设置为体验版
- 正式版
合并特性分支到master分支， ci机器人9自动打包正式版，到小程序开发者平台提审即可

好的，这段使用说明可以优化得更清晰、更专业。以下是优化后的版本：

---

### **uni-app Vue2 分包异步化：跨分包自定义组件引用解决方案**

**背景**

微信小程序官方提供了“分包异步化”能力，允许在不同分包之间异步引用自定义组件，这对于减小主包体积、优化小程序启动性能至关重要。 然而，uni-app 在 Vue2 环境下并未直接支持此功能。

为了解决这个问题，我们通过修改 uni-app 源码，实现了一套在 uni-app for Vue2 中启用分包异步化的方案。

**实现原理**

本方案通过在组件导入时添加特定的“魔法注释”（Magic Comments），在编译时将组件转换为异步引入，并自动配置小程序所需的占位组件。

**使用方法**

只需在正常导入分包组件的代码上方，添加一行指定的注释即可。

**基础用法：**

```javascript
/* @uni-async-component */
import uniEcCanvas from '@/pages_common/uni-ec-canvas/uni-ec-canvas';

export default {
  components: {
    uniEcCanvas
  },
}
```

**高级用法：自定义元信息**

为了提供更灵活的控制，您可以在“魔法注释”中添加元信息，以指定编译平台和占位组件。

*   **默认配置** (不填写元信息时，效果如下)：
    ```javascript
    /* @uni-async-component { "platform": "mp-weixin", "placeholder": "view" } */
    ```

*   **自定义示例** (例如，同时支持微信和支付宝小程序，并指定 `div` 为占位组件)：
    ```javascript
    /* @uni-async-component { "platform": "mp-weixin,mp-alipay", "placeholder": "div" } */
    ```
    *说明：支付宝小程序不一定同样支持分包异步化，此代码仅为演示多平台配置。*

**⚠️ 重要注意事项**

*   **必须是有效分包**：所有通过此方式异步引入的组件，都必须来自于在 `pages.json` 中已正确配置的分包。请确保该分包下至少包含一个页面。
*   **占位组件**：占位组件的作用是在异步组件加载完成前提供一个临时的UI占位，避免页面结构错乱。