# 手机 WebView 底部空白修复复盘

## 背景

项目首页采用的是“固定设计稿 + JS 计算舞台尺寸”的 H5 App 布局方案，而不是普通文档流响应式布局。

- 设计稿尺寸：`402 x 875`
- 运行时在 `app.js` 中计算缩放、顶部安全区、逻辑高度
- 外层容器使用 CSS 变量驱动：
  - `--app-viewport-height`
  - `--app-shell-height`
  - `--app-surface-height`
  - `--app-logical-height`

线上问题表现为：

- 页面在普通桌面预览中正常
- 在手机网页 App / 内嵌 WebView 中，页面底部出现一条浅蓝色空白区域
- 从截图看，空白区域位于场景内容之外，更像是外层容器或底部安全区露出，而不是鱼塘背景没有画满

## 受影响文件

- [app.js](/Users/Taitspace/Documents/Fisherman/app.js)
- [styles.css](/Users/Taitspace/Documents/Fisherman/styles.css)
- [index.html](/Users/Taitspace/Documents/Fisherman/index.html)

## 初始实现方式

初始版本在 `resetLayout()` 中主要依赖以下逻辑：

1. 优先使用 `visualViewport.height`
2. 结合 `window.innerHeight` 和 `DESIGN_HEIGHT` 做兜底
3. 顶部安全区通过 `env(safe-area-inset-top)` 和 `visualViewport.offsetTop` 参与布局
4. 底部安全区只用于局部面板偏移，没有并入外层舞台物理高度

对应关键代码位于 [app.js](/Users/Taitspace/Documents/Fisherman/app.js:1776)。

## 问题根因

最终根因不是“内部场景背景没铺满”，而是“外层舞台物理高度没有覆盖到底部安全区”。

更具体地说：

1. `visualViewport.height` 在部分手机 WebView 中表示的是“去掉底部手势区之后的可视区域”
2. 页面内部逻辑高度和背景虽然已经算满了可视内容区域，但外层 `app-shell/app-stage` 仍然没有把底部安全区算进来
3. iPhone / WebView 会把底部手势安全区保留在页面外层可见区域中，于是露出了外层背景色
4. 截图中的浅蓝条颜色更接近外层背景，而不是鱼塘场景内部的水色，这进一步说明问题在最外层物理高度

## 修复过程

### 第一轮修复

第一轮修复做了两件事：

1. 移动端高度来源改为以 `window.innerHeight` 为主，`visualViewport.height + offsetTop` 作为观测兜底
2. 在 `.app-stage__surface::after` 增加底部补色层，避免舞台内容以下露出外层背景

对应改动：

- [app.js](/Users/Taitspace/Documents/Fisherman/app.js:1779)
- [styles.css](/Users/Taitspace/Documents/Fisherman/styles.css:152)

这轮修复解决了“视口来源不稳定”和“内部舞台底部补色”的问题，但没有真正覆盖到 iPhone WebView 的底部安全区本身，所以手机上仍然会看到底部空白。

### 第二轮修复

第二轮修复基于真机截图重新判断问题位置，最终采用了更准确的方案：

1. 单独读取底部安全区 `physicalSafeBottom`
2. 计算新的外层物理高度：

```js
const viewportPhysicalHeight = viewportHeight + physicalSafeBottom;
```

3. 将以下变量统一改为使用 `viewportPhysicalHeight`

- `--app-viewport-height`
- `--app-shell-height`
- `--app-surface-height`

4. 逻辑场景高度 `--app-logical-height` 仍然只基于内容视口 `viewportHeight` 计算，不把底部安全区算进场景内容本身

这样处理后：

- 页面内容区域仍按原设计稿逻辑缩放
- 顶部安全区继续只影响顶部偏移
- 底部安全区变成外层舞台的一部分，不再露出 `body/app-shell` 背景色

## 最终实现

### 1. 统一移动端视口高度来源

当前实现优先逻辑如下：

```js
const innerViewportHeight = window.innerHeight || visualViewport?.height || DESIGN_HEIGHT;
const observedViewportHeight = visualViewport ? visualViewport.height + visualViewport.offsetTop : innerViewportHeight;
const viewportHeight = isMobileLikeViewport
  ? Math.max(innerViewportHeight, observedViewportHeight)
  : visualViewport?.height || innerViewportHeight;
```

目的：

- 减少对 `visualViewport.height` 单点结果的依赖
- 避免某些 WebView 报出偏小高度

### 2. 把底部安全区并入物理舞台高度

关键实现：

```js
const physicalSafeBottom = isMobileLikeViewport ? getSafeAreaInset("paddingBottom") : 0;
const viewportPhysicalHeight = viewportHeight + physicalSafeBottom;
```

然后统一写回：

```js
rootStyle.setProperty("--app-viewport-height", `${viewportPhysicalHeight}px`);
rootStyle.setProperty("--app-surface-height", `${surfaceHeight}px`);
rootStyle.setProperty("--app-shell-height", `${viewportPhysicalHeight}px`);
```

对应位置见 [app.js](/Users/Taitspace/Documents/Fisherman/app.js:1785)。

### 3. 保留顶部安全区只影响场景偏移

顶部安全区仍然参与：

- `physicalSafeTop`
- `sceneOffsetY`
- `safeTop`

但不参与外层舞台高度补偿逻辑。

这样可以保证：

- 顶部内容不压到状态栏
- 底部安全区不会反向挤压场景

### 4. 增加舞台底部补色层

在 `.app-stage__surface::after` 中保留了舞台底部补色层：

```css
.app-stage__surface::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: var(--scene-bottom-fill-top);
  bottom: 0;
  background: var(--home-water-fill);
  pointer-events: none;
  z-index: 1;
}
```

对应位置见 [styles.css](/Users/Taitspace/Documents/Fisherman/styles.css:152)。

它的作用不是替代安全区修复，而是做第二层视觉兜底：

- 如果逻辑场景高度小于外层舞台高度
- 场景以下区域仍然显示鱼塘水色
- 不会回退成外层天空色

## 为什么最终方案有效

最终成功的关键，不是单纯“把背景补满”，而是分清了两类高度：

1. 内容逻辑高度
2. 外层物理高度

在手机 WebView 里，这两者不一定相等。

本次修复的核心原则是：

- 内容区域仍然按设计稿逻辑布局
- 外层物理容器必须覆盖设备真实显示区域，包括底部安全区

只修内容高度，不修外层物理高度，底部仍然可能露白。

## 验证结果

最终通过手机网页 App 真机验证，底部空白消失。

同时需要保证以下行为不被破坏：

- 首页鱼塘区域正常显示
- 顶部 HUD 不压状态栏
- 背包、图鉴、地图等底部或居中层级仍正常定位
- 底部抽屉不会因为安全区并入外层高度而出现新的上浮或下沉

## 经验总结

### 1. 不要把桌面预览结果当成 WebView 结论

这次问题在本地桌面预览中不明显，但在手机 WebView 中稳定复现。原因是：

- 桌面浏览器的 `visualViewport` 和安全区行为更简单
- 手机 WebView 对底部手势区、安全区、可视高度的定义更复杂

### 2. 真机截图能帮助判断问题层级

这次第二轮修复能够成功，关键在于从截图判断出：

- 底部露出的颜色属于外层背景
- 不是内部场景没绘制到底

这比继续盲调 `vh/dvh` 更有效。

### 3. 处理 WebView 高度问题时要拆开看三层

建议固定从三层排查：

1. 真实物理显示高度
2. 内容逻辑布局高度
3. 安全区是否属于外层容器的一部分

### 4. 顶部安全区和底部安全区经常不是同一种问题

顶部安全区通常是“内容不要压住状态栏”；
底部安全区通常是“外层容器是否真的覆盖到底”。

两者都叫 safe area，但处理方式不一定相同。

## 后续建议

如果后面还要继续增强这套适配，可以考虑：

1. 增加一个临时调试模式，把以下值直接渲染到页面上
   - `window.innerHeight`
   - `visualViewport.height`
   - `visualViewport.offsetTop`
   - `safe-area-inset-top`
   - `safe-area-inset-bottom`
   - `--app-viewport-height`

2. 把“舞台物理高度”和“逻辑内容高度”的概念写进布局注释，避免后续修改时把两者重新混在一起

3. 后续如果要支持更多嵌入容器，可以把当前 `resetLayout()` 拆成单独的 viewport adapter 模块

## 结论

本次问题的本质是：

> 手机 WebView 中，页面内容区域和设备真实可见物理区域并不总是相同；底部安全区如果没有并入外层舞台高度，就会露出外层背景，形成“底部空白”。

最终修复方案是：

- 用更稳的移动端视口高度来源
- 保持内容逻辑高度独立
- 把底部安全区直接并入外层舞台物理高度
- 用底部补色层做视觉兜底

这套方案已经在本项目的真机场景中验证生效。
