# 鱼方向与姿态重构方案

## 1. 背景

当前鱼类素材分为 `0度` 和 `45度` 两类。不同素材的原始朝向不同，如果直接用统一旋转逻辑，会出现上升、下降、左右翻转时方向不自然的问题。

本方案的目标是把“鱼的移动方向”和“鱼的视觉姿态”拆开处理，让鱼在自由游动时既能保持像素素材的正确基础角度，也能根据上下游动和加速状态产生更自然的身体倾斜。

## 2. 设计目标

- 鱼继续使用目标点漫游，不回退到固定范围反弹。
- 左右移动时通过 `scaleX` 镜像控制鱼的朝向。
- `0度` 文件夹中的鱼不需要基础修正角。
- `45度` 文件夹中的鱼先顺时针旋转 `45deg`，再叠加动态姿态角。
- 平缓游动时鱼基本保持水平或基础姿态。
- 上升时鱼头朝上，下降时鱼头朝下。
- 加速时鱼身体倾斜更明显，表现出冲刺感。
- 接近目标点时，鱼逐渐恢复常态角度，避免停下时仍然歪着。
- 对话框和表情气泡只跟随鱼外层位置，不参与鱼身体旋转。

## 3. 素材规则

| 素材文件夹 | 代码类型 | 基础旋转 | 上下姿态 |
| --- | --- | --- | --- |
| `fish data/fish_images/0度/` | `flat` | `0deg` | 不叠加上下旋转 |
| `fish data/fish_images/45度/` | `tilted` | `45deg` | 根据垂直速度叠加动态旋转 |

当前鱼素材通过 `FISH_ASSETS` 配置：

```js
{ src: "./fish data/fish_images/0度/Blue_Discus.png", angleType: "flat" }
{ src: "./fish data/fish_images/45度/Chub.png", angleType: "tilted" }
```

`angleType` 用来决定鱼是否参与动态倾斜。

## 4. 状态字段

每条鱼维护一组与姿态相关的状态：

| 字段 | 作用 |
| --- | --- |
| `angleType` | 区分 `flat` 和 `tilted` 素材 |
| `baseRotation` | 素材基础修正角，`flat = 0`，`tilted = 45` |
| `currentRotationOffset` | 当前动态姿态角 |
| `targetRotationOffset` | 当前帧希望追踪到的目标姿态角 |
| `initialTargetDistance` | 本段目标点路径的初始距离，用于接近目标时回正 |
| `vx` | 当前水平速度，用于判断左右镜像 |
| `vy` | 当前垂直速度，用于判断上升或下降倾斜 |
| `burstTime` | 当前是否处于加速状态 |

## 5. 移动与姿态拆分

鱼的位置移动由目标点漫游控制：

```js
state.element.style.transform = `translate3d(${state.x}px, ${visualY}px, 0)`;
```

鱼身体姿态由内部 `.fish__body` 控制：

```js
state.bodyElement.style.transform = `rotate(${totalRotation}deg) scaleX(${facing})`;
```

这样可以保证气泡仍然挂在 `.fish` 外层，只跟随鱼位置移动，不会随着鱼身体旋转。

## 6. 左右朝向

左右方向由当前水平速度 `vx` 决定：

```js
const facing = state.vx >= 0 ? 1 : -1;
```

最终通过 `scaleX(facing)` 实现镜像：

```js
scaleX(1)  // 向右
scaleX(-1) // 向左
```

向左镜像时，动态倾斜方向也需要同步翻转，否则鱼会出现“身体角度反了”的问题。

## 7. 上下倾斜

`0度` 鱼不参与上下倾斜：

```js
if (state.angleType !== "tilted") {
  state.targetRotationOffset = 0;
}
```

`45度` 鱼根据垂直速度 `vy` 计算动态倾斜：

```js
const speedTilt = -clamp(state.vy / MAX_TILT_SPEED, -1, 1) * maxTiltDegrees * facing;
```

这里的关键点：

- `vy < 0` 表示鱼正在上升。
- `vy > 0` 表示鱼正在下降。
- 前面的负号用于让上升时朝上、下降时朝下。
- 乘以 `facing` 用于修正向左镜像后的倾斜方向。

## 8. 加速倾斜

普通游动和加速游动使用不同最大倾斜角：

```js
const maxTiltDegrees = state.burstTime > 0 ? BURST_TILT_DEGREES : NORMAL_TILT_DEGREES;
```

当前参数：

| 常量 | 当前值 | 说明 |
| --- | --- | --- |
| `NORMAL_TILT_DEGREES` | `8` | 平缓巡游的最大倾斜角 |
| `BURST_TILT_DEGREES` | `28` | 加速冲刺的最大倾斜角 |
| `MAX_TILT_SPEED` | `34` | 垂直速度归一化参考值 |
| `ROTATION_FOLLOW_RATE` | `9` | 姿态追踪目标角的平滑速度 |

加速时鱼速度更快，身体倾斜也更明显。

## 9. 接近目标时回正

每次选择新目标点后，记录这段路径的初始距离：

```js
state.initialTargetDistance = Math.max(1, Math.hypot(targetX - state.x, targetY - state.y));
```

每帧根据剩余距离计算回正比例：

```js
const resetDistance = Math.max(1, state.initialTargetDistance * ARRIVAL_ROTATION_RESET_RATIO);
const arrivalEase = clamp(distance / resetDistance, 0, 1);
state.targetRotationOffset = speedTilt * arrivalEase;
```

当前 `ARRIVAL_ROTATION_RESET_RATIO = 0.25`，表示进入最后 25% 路程时开始逐渐回正。

## 10. 平滑姿态追踪

鱼不会瞬间跳到目标角度，而是平滑跟随：

```js
const follow = Math.min(1, delta * ROTATION_FOLLOW_RATE);
state.currentRotationOffset += (state.targetRotationOffset - state.currentRotationOffset) * follow;
```

这样可以避免像素鱼在方向变化时突然抖动。

## 11. 最终 Transform

最终旋转角由基础角和动态姿态角相加：

```js
const totalRotation = state.baseRotation + state.currentRotationOffset;
```

应用到鱼身体：

```js
state.bodyElement.style.transform = `rotate(${totalRotation}deg) scaleX(${facing})`;
```

应用到鱼外层：

```js
state.element.style.transform = `translate3d(${state.x}px, ${visualY}px, 0)`;
```

## 12. 当前实现位置

主要实现位于 `app.js`：

| 模块 | 说明 |
| --- | --- |
| `FISH_ASSETS` | 配置鱼素材路径和 `angleType` |
| `getFishDataForAsset` | 生成鱼详情并设置 `baseRotation` |
| `createFishState` | 初始化鱼状态，包括姿态字段 |
| `chooseTarget` | 选择目标点并记录 `initialTargetDistance` |
| `updateRotation` | 根据垂直速度、加速状态和距离计算动态姿态 |
| `applyTransform` | 应用鱼外层位置和鱼身体旋转 |

## 13. 测试计划

- 刷新页面后，确认鱼数量与 HUD 鱼塘数量一致。
- 观察 `0度` 鱼：左右会镜像，但上下移动时不额外旋转。
- 观察 `45度` 鱼：常态保持顺时针 `45deg`。
- 观察上升时：鱼头朝上。
- 观察下降时：鱼头朝下。
- 观察向左游动时：镜像后倾斜方向仍然正确。
- 观察加速时：鱼移动更快，身体倾斜更明显。
- 观察到达目标点前：鱼会逐渐恢复基础角度。
- 观察停顿时：鱼不再保持夸张倾斜。
- 观察对话框和表情：气泡保持水平，只跟随鱼位置，不跟随鱼身体旋转。

## 14. 后续可扩展

- 为不同鱼种配置不同最大倾斜角，让大型鱼更稳、小型鱼更灵活。
- 给不同鱼设置独立的加速概率和加速持续时间。
- 增加“转向缓冲”，让鱼改变左右方向时先减速再翻转。
- 在接近鱼食、地图目标或交互目标时使用更强的姿态反馈。
- 把姿态参数迁移到鱼类数据库，避免所有鱼共用同一套参数。

