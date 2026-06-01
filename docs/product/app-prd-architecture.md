# 硬件钓鱼配套 App PRD 与技术架构

## 1. 文档概览

### 1.1 产品名称
硬件钓鱼配套 App

### 1.2 产品定位
一个围绕“真实世界硬件钓鱼 + App 内鱼获管理与成长”的配套手机 App / Web 产品 Demo。用户通过钓鱼硬件设备在真实环境中完成钓鱼，设备将鱼获结果同步到 App，用户再在 App 内进行展示、收集、卖鱼、图鉴解锁和等级成长。

### 1.3 文档目标
本文件用于统一产品、设计与研发对首版 Demo 的认知，输出内容包括：

- 产品目标与用户价值
- 核心功能说明
- MVP 范围与非目标
- 业务模块图
- 技术架构图
- 核心数据模型
- 最小接口设计

### 1.4 版本范围

- 版本类型：Demo 原型版
- 终端形态：手机 App 优先，文档以 Web App 形态描述信息架构与技术实现
- 钓鱼来源：真实世界硬件设备上报鱼获
- 设备连接策略：硬件设备通过 Wi-Fi 联网进行数据通信，服务端中转同步到手机端
- 通信数据范围：金币、玩家钓到的鱼、设备同步状态
- 地图策略：真实地点数据优先，预留虚拟地图/热区展示能力
- 交易策略：仅支持卖给系统，不支持玩家间交易

## 2. 产品背景与目标

### 2.1 背景
该产品本质上是一款硬件钓鱼产品的数字配套应用。用户在真实世界中使用钓鱼硬件设备进行钓鱼，设备侧负责采集鱼获与金币相关数据，并在连上 Wi-Fi 后将同步包上传到服务端，再由手机 App 获取最新同步结果。App 不负责替代真实钓鱼过程，而是承接钓后的数字化体验，包括鱼获展示、状态查看、图鉴积累、仓库存储、卖鱼换金币与等级成长。Web 形态适合用于首版 Demo 验证产品结构、数据链路和交互逻辑。

### 2.2 产品目标

- 让真实世界中的钓鱼行为被数字化记录并同步到 App
- 让每条鱼具备可查看、可收藏、可出售的价值
- 通过金币与等级系统提供持续成长反馈
- 通过图鉴与地点记录建立“收集”和“真实钓鱼足迹”两条驱动力
- 让硬件设备与 App 形成持续使用闭环，提高设备留存和内容价值

### 2.3 成功标准

- 用户能在设备连上 Wi-Fi 后看到金币与鱼获成功同步到 App
- 用户能在一次会话中完成至少一次查看、存入、展示或卖出操作
- 首页能清晰展示鱼缸中的鱼与最新渔获消息
- 用户能理解金币、数量、等级三项 HUD 信息
- 技术架构能支持设备接入、渔获同步与未来真实地图扩展

## 3. 目标用户

### 3.1 核心用户

- 喜欢轻度收集、图鉴解锁和成长反馈的休闲用户
- 对鱼类、自然探索、模拟经营题材感兴趣的用户
- 希望用较低学习成本获得正反馈的泛游戏用户

### 3.2 用户动机

- 想收集更多鱼种并丰富自己的鱼缸
- 想通过稀有鱼获得更高价值与成就感
- 想在图鉴中查看鱼类信息和解锁进度
- 想通过出售鱼获得金币并推动等级成长

## 4. 核心玩法闭环

```mermaid
flowchart LR
    A[用户使用硬件设备真实钓鱼] --> B[设备记录或识别鱼获]
    B --> C[设备连上 Wi-Fi 并同步金币/鱼获]
    C --> D[主页展示最新渔获与鱼缸]
    D --> E[查看鱼状态]
    E --> F[存入鱼仓库或展示鱼缸]
    E --> G[卖给系统换金币]
    E --> H[解锁图鉴与地点记录]
    G --> I[提升金币与等级进度]
    F --> D
    H --> D
    I --> D
```

核心循环说明：

- 硬件设备负责产生并缓存金币与真实鱼获数据
- Wi-Fi 同步产生即时奖励和数字反馈
- 鱼状态卡提供信息价值
- 鱼仓库和鱼缸提供收藏价值
- 卖鱼提供经济反馈
- 等级提供长期成长目标

## 5. 功能结构

```mermaid
mindmap
  root((鱼类收集养成 App))
    主页鱼缸
      展示鱼缸主页鱼类
      最新渔获消息
      当前鱼状态
        价值
        捕捉地点
        捕捉时间
        稀有度
        描述
    功能按钮
      图鉴
        鱼的种类
      地图
        记录真实钓点分布
      设备
        绑定与同步渔获
      鱼仓库
        类似背包
        支持卖鱼
    HUD
      金币
      当前鱼缸鱼的数量
      等级
        升级后扩展鱼缸容量
        左右滑动查看全部鱼
```

## 6. 核心功能 PRD

### 6.1 主页鱼缸

#### 功能目标
让用户在进入产品后第一时间看到自己的鱼缸、当前收藏成果和最近一次捕获反馈。

#### 页面内容

- 鱼缸主展示区：展示当前放入鱼缸的鱼
- 最新渔获消息：例如“你刚捕获了 1 条金鱼”
- 当前鱼状态卡：展示当前选中鱼的详细信息
- HUD：展示金币、鱼数量、等级
- 设备状态摘要：展示设备 Wi-Fi 在线状态、最近同步时间
- 快捷入口：图鉴、地图、鱼仓库、设备

#### 交互说明

- 用户可左右滑动查看鱼缸中全部鱼
- 点击某条鱼，右侧或下方更新该鱼状态卡
- 新同步的鱼优先在消息区提示
- 当鱼缸容量达到上限时，提示用户升级等级或调整展示鱼

### 6.2 当前鱼状态卡

#### 功能目标
让每条鱼不只是“一个图标”，而是具备可读、可比较、可交易的属性信息。

#### 固定字段

| 字段 | 说明 |
| --- | --- |
| 价值 | 卖给系统可获得的金币数量 |
| 捕捉地点 | 真实钓点名称、区域或坐标标签 |
| 捕捉时间 | 硬件记录的钓获时间 |
| 稀有度 | 常见、稀有、史诗等分层 |
| 描述 | 鱼种介绍或游戏化文案 |

#### 交互说明

- 点击鱼后刷新状态卡内容
- 状态卡中提供“卖出”与“加入/移出鱼缸”入口
- 稀有鱼需要强化视觉标记，便于用户形成价值感知

### 6.3 图鉴

#### 功能目标
沉淀用户的长期收集进度，强化“解锁更多鱼种”的动力。

#### 内容结构

- 鱼种列表
- 每种鱼的基础图片与名称
- 鱼种介绍
- 是否已解锁
- 稀有度标签
- 发现次数或捕获次数

#### 设计原则

- 鱼种采用真实鱼类作为基础
- 在真实鱼类上叠加游戏化属性，如稀有度、价值、描述
- 未解锁鱼种可展示剪影或占位，增强探索欲

### 6.4 地图探索

#### 功能目标
地图不再承担主要“生成鱼获”的职责，而是用于承接真实钓鱼后的地点记录、足迹展示和鱼类分布回看。

#### 首版策略

- 首版以真实钓点记录为核心
- 地图展示用户历史钓点、鱼类分布和最近渔获位置
- 支持将硬件上报的位置映射为可读地点标签
- 可补充虚拟热区图层，用于表达鱼种分布趋势

#### 扩展策略

- 支持设备实时位置或钓点轨迹展示
- 支持地图热力分布、鱼种聚合和区域对比
- 支持真实定位与虚拟鱼情图层叠加

#### 关键交互

- 用户查看历史钓点和对应鱼获
- 用户点击钓点查看该地点捕获的鱼
- 硬件同步成功后生成 `CatchEvent`
- 渔获结果回流到主页消息、图鉴和库存

### 6.5 设备中心

#### 功能目标
建立硬件设备与 App 的连接关系，承接设备绑定、同步状态和鱼获上报链路。

#### 功能内容

- 绑定设备
- 配置设备接入 Wi-Fi
- 查看设备在线/离线状态
- 查看最近同步时间
- 手动触发同步
- 查看同步日志与失败原因

#### 关键要求

- 设备是鱼获进入 App 的主入口
- 首版至少需要支持一台设备绑定一个用户
- 若设备离线或上报失败，App 要给出明确状态提示
- 首版设备通信以 Wi-Fi 为主，设备需支持离线缓存后联网同步
- 首版同步数据至少包含金币与玩家钓到的鱼
### 6.6 鱼仓库

#### 功能目标
作为用户的鱼类库存空间，承接从设备同步鱼获到整理、展示、出售的中间过程。

#### 功能内容

- 查看全部已捕获鱼
- 按鱼种、稀有度、价值排序或筛选
- 将鱼加入鱼缸展示
- 将鱼从鱼缸移回仓库
- 直接卖给系统换金币

#### 卖鱼规则

- 首版仅支持卖给系统
- 卖出后对应鱼从用户库存中移除
- 用户钱包增加相应金币
- 记录一次卖鱼行为日志，便于后续统计
### 6.7 HUD

#### 功能目标
让用户始终看到当前成长状态，并理解资源积累和成长方向。

#### 固定内容

| 项目 | 说明 |
| --- | --- |
| 金币 | 用户当前拥有的货币 |
| 当前鱼缸鱼的数量 | 当前展示中的鱼数量 / 容量上限 |
| 等级 | 用户当前等级与升级进度 |

#### 等级机制

- 升级后可扩展鱼缸容量
- 更高等级可解锁更多展示位
- 等级可为后续高级设备能力、特殊钓点、稀有鱼和装饰系统提供扩展点

## 7. 业务模块图

```mermaid
flowchart TB
    U[用户]
    DVC[钓鱼硬件设备]

    subgraph FE[Web App 前端]
        HOME[主页鱼缸]
        STATUS[当前鱼状态卡]
        MAP[地图与钓点]
        BOOK[图鉴]
        INVENTORY[鱼仓库]
        DEVICE[设备中心]
        HUD[HUD 金币/数量/等级]
        MSG[消息提示]
    end

    subgraph GAME[核心业务能力]
        SYNC[Wi-Fi 设备同步系统]
        CATCH[鱼获入库系统]
        SELL[卖鱼系统]
        LEVEL[等级成长系统]
        AQUARIUM[鱼缸展示系统]
    end

    DVC --> DEVICE
    DVC --> SYNC
    U --> HOME
    U --> MAP
    U --> BOOK
    U --> INVENTORY
    U --> DEVICE

    HOME --> STATUS
    HOME --> HUD
    HOME --> MSG
    DEVICE --> SYNC
    MAP --> CATCH
    SYNC --> CATCH
    CATCH --> INVENTORY
    CATCH --> MSG
    CATCH --> BOOK
    CATCH --> MAP
    INVENTORY --> SELL
    INVENTORY --> AQUARIUM
    SELL --> HUD
    SELL --> LEVEL
    AQUARIUM --> HOME
    LEVEL --> HUD
    INVENTORY --> BOOK
```

## 8. MVP 范围

### 8.1 首版必须包含

- 主页鱼缸展示
- 当前鱼状态卡
- HUD 金币/鱼数量/等级
- 设备绑定与基础同步状态展示
- 设备 Wi-Fi 配网、上线与同步链路
- 金币与真实鱼获同步并生成鱼实例
- 钓点记录地图展示
- 图鉴列表与解锁态
- 鱼仓库列表
- 卖鱼给系统
- 基础等级成长与鱼缸容量扩展
- 最新渔获消息提示

### 8.2 首版不包含

- 玩家之间交易市场
- 社交系统、好友系统、聊天
- 复杂活动运营系统
- 多端实时同步
- 多设备复杂协同与家庭共享
- 依赖校园网或网页登录认证网络的复杂 Wi-Fi 配网适配
- 真实地理定位下的完整鱼群预测规则
- 复杂支付或商城系统

## 9. 非功能需求

### 9.1 性能

- 首页首屏需在较短时间内完成基础信息渲染
- 地图钓点与鱼列表请求需支持分页或分片返回
- 鱼仓库列表支持基础筛选，避免前端一次性处理过量数据
- 设备同步结果需要具备可重试和幂等处理能力

### 9.2 可扩展性

- 设备接入层与 App 业务层解耦
- 虚拟地图与真实地图能力解耦
- 鱼种主数据与用户捕获实例分离
- 卖鱼规则与等级规则可通过服务层独立扩展

### 9.3 可维护性

- 前端按页面和领域模块拆分
- 后端按“设备接入、展示聚合、鱼获入库、库存、经济、成长”分层
- 核心实体命名统一，便于未来补充 ER 图和接口文档

## 10. 技术方案总览

### 10.1 技术选型

| 层级 | 方案 |
| --- | --- |
| 前端框架 | Next.js |
| 语言 | TypeScript |
| UI 样式 | Tailwind CSS |
| 前端状态管理 | Zustand |
| 服务端数据请求缓存 | React Query |
| API/BFF | Next.js API Routes 或按 NestJS 风格组织的服务层 |
| 设备接入 | Wi-Fi 主链路（设备联网后自动同步） |
| 数据库 | PostgreSQL |
| 缓存/会话 | Redis（可选预留） |
| 媒体存储 | 对象存储 + CDN |
| 地图能力 | 真实定位地图 SDK + 钓点/热区图层 |

### 10.2 选型理由

- Next.js 适合快速搭建 Web Demo，并支持前后端一体化
- TypeScript 有助于统一接口和数据模型
- Zustand 适合处理中小型交互状态，如 HUD、当前选中鱼、筛选条件
- React Query 适合接口数据缓存、刷新和异步状态管理
- Wi-Fi 适合让硬件设备在不依赖手机近场连接的情况下独立联网并完成自动同步
- 服务端中转同步更适合承接金币、鱼获、设备状态等结构化数据，并保证多次同步幂等
- 首版不做复杂局域网点对点直连，优先保证设备联网后可稳定上报
- PostgreSQL 适合承载结构化业务数据
- Redis 可作为未来的缓存、会话或热点数据存储扩展位

## 11. 技术架构图

```mermaid
flowchart LR
    USER[用户浏览器]
    HARDWARE[钓鱼硬件设备]

    subgraph FRONTEND[前端层 Next.js]
        PAGE1[主页鱼缸页面]
        PAGE2[地图与钓点页面]
        PAGE3[图鉴页面]
        PAGE4[鱼仓库页面]
        PAGE5[设备中心页面]
        STORE[Zustand 本地状态]
        QUERY[React Query 数据层]
    end

    subgraph BFF[API / BFF 层]
        HOMEAPI[Home API]
        MAPAPI[Map API]
        DEVICEAPI[Device API]
        CATCHAPI[Device Sync API]
        INVAPI[Inventory API]
        HUDAPI[HUD API]
        SPECIESAPI[Species API]
        SELLAPI[Sell API]
    end

    subgraph DOMAIN[核心服务层]
        HOMESVC[主页聚合服务]
        DEVICESVC[设备接入服务]
        MAPSVC[地图服务]
        CATCHSVC[鱼获同步服务]
        INVSVC[库存服务]
        WALLETSVC[钱包服务]
        LEVELSVC[等级服务]
        SPECIESSVC[图鉴服务]
    end

    subgraph DATA[数据层]
        PG[(PostgreSQL)]
        REDIS[(Redis 可选)]
        OSS[对象存储/CDN]
    end

    subgraph EXT[外部能力]
        WIFI[Wi-Fi 设备联网]
        CLOUD[云端同步通道]
        RMAP[真实地图 SDK/定位服务]
    end

    HARDWARE --> WIFI
    WIFI --> CLOUD
    USER --> FRONTEND
    PAGE1 --> QUERY
    PAGE2 --> QUERY
    PAGE3 --> QUERY
    PAGE4 --> QUERY
    PAGE5 --> QUERY
    STORE --> PAGE1
    STORE --> PAGE2
    STORE --> PAGE4
    STORE --> PAGE5
    QUERY --> BFF

    HOMEAPI --> HOMESVC
    MAPAPI --> MAPSVC
    DEVICEAPI --> DEVICESVC
    CATCHAPI --> CATCHSVC
    INVAPI --> INVSVC
    HUDAPI --> HOMESVC
    SPECIESAPI --> SPECIESSVC
    SELLAPI --> WALLETSVC
    SELLAPI --> INVSVC
    SELLAPI --> LEVELSVC

    HOMESVC --> PG
    DEVICESVC --> PG
    MAPSVC --> PG
    CATCHSVC --> PG
    INVSVC --> PG
    WALLETSVC --> PG
    LEVELSVC --> PG
    SPECIESSVC --> PG

    HOMESVC --> REDIS
    MAPSVC --> REDIS
    DEVICESVC --> REDIS

    SPECIESSVC --> OSS
    CLOUD --> DEVICESVC
    CLOUD --> CATCHSVC
    CATCHSVC --> DEVICESVC
    MAPSVC --> RMAP
```

## 12. 系统分层说明

### 12.1 前端层

- 承担页面渲染、用户交互、局部状态管理
- 负责展示鱼缸、鱼状态卡、仓库列表、图鉴列表、地图钓点界面和设备中心
- 使用 React Query 与 API 通信，降低重复请求

### 12.2 API/BFF 层

- 面向页面提供聚合数据
- 封装前端所需的展示结构，减少页面拼装复杂度
- 统一处理认证、参数校验和错误返回格式

### 12.3 核心服务层

- 设备接入服务：处理设备绑定、Wi-Fi 配网状态、在线状态、同步记录和上报鉴权
- 地图服务：返回真实钓点、位置标签和鱼类分布视图
- 鱼获同步服务：接收设备通过 Wi-Fi 上传的金币与鱼获同步包，并生成鱼实例
- 库存服务：维护鱼仓库、鱼缸关系和筛选查询
- 钱包服务：处理设备同步奖励金币与卖鱼结算后的金币变化
- 等级服务：计算等级与鱼缸容量变化
- 图鉴服务：返回鱼种主数据与解锁状态

### 12.4 数据层

- PostgreSQL 存储用户、设备、鱼种、鱼实例、库存、钱包、等级和事件记录
- Redis 用于缓存热门主页数据、地图钓点数据、设备会话或同步状态
- 对象存储保存鱼类图片和图鉴素材

## 13. 核心数据模型

### 13.1 `User`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 用户唯一标识 |
| nickname | string | 用户昵称 |
| createdAt | datetime | 创建时间 |

### 13.2 `Device`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 设备唯一标识 |
| userId | string | 当前绑定用户 |
| deviceCode | string | 设备编码 |
| connectionType | string | wifi |
| status | string | online / offline / syncing / pending_wifi |
| wifiSsid | string | 当前接入的 Wi-Fi 名称 |
| lastSeenAt | datetime | 最近在线时间 |
| lastSyncAt | datetime | 最近同步时间 |
| createdAt | datetime | 绑定时间 |

### 13.3 `FishSpecies`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 鱼种 ID |
| name | string | 鱼种名称 |
| rarity | string | 稀有度 |
| baseValue | number | 基础价值 |
| description | string | 鱼种描述 |
| imageUrl | string | 图片地址 |
| habitatZones | string[] | 常见区域 |

### 13.4 `CaughtFish`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 捕获实例 ID |
| userId | string | 所属用户 |
| speciesId | string | 鱼种 ID |
| value | number | 当前价值 |
| catchLocation | string | 捕捉地点 |
| caughtAt | datetime | 捕捉时间 |
| rarity | string | 实例稀有度快照 |
| description | string | 展示描述 |
| status | string | in_inventory / in_aquarium / sold |
| sourceDeviceId | string | 来源设备 ID |

### 13.5 `Aquarium`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 鱼缸 ID |
| userId | string | 所属用户 |
| level | number | 当前鱼缸等级 |
| capacity | number | 容量上限 |

### 13.6 `Inventory`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 仓库记录 ID |
| userId | string | 所属用户 |
| fishId | string | 鱼实例 ID |
| slotType | string | warehouse / aquarium |
| updatedAt | datetime | 更新时间 |

### 13.7 `Wallet`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| userId | string | 用户 ID |
| coins | number | 当前金币 |
| updatedAt | datetime | 更新时间 |

### 13.8 `LevelProgress`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| userId | string | 用户 ID |
| level | number | 当前等级 |
| exp | number | 当前经验 |
| nextLevelExp | number | 下一级经验需求 |

### 13.9 `MapZone`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 区域 ID |
| name | string | 区域名称 |
| zoneType | string | lake / river / coast 等 |
| availableSpecies | string[] | 可出现鱼种 |
| unlockLevel | number | 解锁等级 |
| lat | number | 纬度 |
| lng | number | 经度 |

### 13.10 `CatchEvent`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 事件 ID |
| userId | string | 用户 ID |
| deviceId | string | 来源设备 ID |
| fishId | string | 鱼实例 ID |
| zoneId | string | 地图区域 ID |
| result | string | success / fail / pending_sync |
| sourceType | string | hardware / manual_import |
| createdAt | datetime | 事件时间 |

### 13.11 `DeviceSyncRecord`

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 同步批次 ID |
| userId | string | 用户 ID |
| deviceId | string | 来源设备 ID |
| coinsDelta | number | 本次同步带来的金币增量 |
| coinsBalance | number | 同步后的金币快照 |
| fishCount | number | 本次同步包含的鱼获数量 |
| result | string | success / partial_success / fail |
| syncedAt | datetime | 设备发起同步时间 |

## 14. 最小接口设计

### 14.1 `GET /home`

用途：获取首页聚合信息。  
核心返回字段：

- `aquariumFish[]`
- `latestCatchMessage`
- `selectedFish`
- `hud`
- `quickActions`
- `deviceSummary`

示例返回结构：

```json
{
  "aquariumFish": [
    {
      "id": "fish_001",
      "speciesName": "金鱼",
      "imageUrl": "https://cdn.example.com/goldfish.png"
    }
  ],
  "latestCatchMessage": "你刚捕获了 1 条金鱼",
  "selectedFish": {
    "id": "fish_001",
    "value": 20,
    "catchLocation": "新手湖",
    "caughtAt": "2026-05-25T10:00:00Z",
    "rarity": "common",
    "description": "一种常见但十分灵动的观赏鱼"
  },
  "hud": {
    "coins": 120,
    "aquariumCount": 3,
    "aquariumCapacity": 6,
    "level": 2
  },
  "quickActions": ["species", "map", "inventory", "device"],
  "deviceSummary": {
    "deviceName": "Rod-001",
    "status": "online",
    "lastSyncAt": "2026-05-25T10:02:00Z"
  }
}
```

### 14.2 `GET /species`

用途：获取图鉴列表。  
核心返回字段：

- `speciesId`
- `name`
- `rarity`
- `imageUrl`
- `description`
- `isUnlocked`
- `caughtCount`

### 14.3 `GET /map/zones`

用途：获取真实钓点区域与鱼类分布。  
核心返回字段：

- `zoneId`
- `name`
- `zoneType`
- `unlockLevel`
- `speciesPreview[]`
- `lat`
- `lng`

### 14.4 `POST /device/bind`

用途：绑定硬件设备。  
核心请求字段：

- `deviceCode`
- `connectionType`
- `wifiSSID`
- `wifiConfigToken`

核心返回字段：

- `deviceId`
- `status`
- `boundAt`
- `supportSync`

说明：首版 `connectionType` 固定为 `wifi`，通过 Wi-Fi 配网成功后设备才能开始自动同步。

### 14.5 `POST /device/sync`

用途：接收一次设备通过 Wi-Fi 发起的同步，数据包含金币和鱼获。  
请求字段：

- `deviceId`
- `syncBatchId`
- `syncedAt`
- `coinsDelta`
- `coinsBalance`
- `caughtFishList[]`

核心返回字段：

- `success`
- `acceptedFishCount`
- `coinsAccepted`
- `wallet`
- `message`
- `hudDelta`

### 14.6 `GET /inventory`

用途：获取鱼仓库列表。  
核心返回字段：

- `fish[]`
- `filters`
- `summary`

### 14.7 `POST /fish/:id/sell`

用途：将某条鱼卖给系统。  
核心返回字段：

- `soldFishId`
- `coinsAdded`
- `wallet`
- `levelProgress`
- `message`

### 14.8 `GET /hud`

用途：获取 HUD 数据。  
核心返回字段：

- `coins`
- `aquariumCount`
- `aquariumCapacity`
- `level`
- `exp`
- `nextLevelExp`

## 15. Wi-Fi 设备同步时序图

### 15.1 典型同步流程

```mermaid
sequenceDiagram
    participant U as 用户
    participant D as 硬件设备
    participant A as 手机 App
    participant S as 服务端

    U->>A: 打开 App 进入设备中心
    U->>A: 输入或扫描 deviceCode 并配置 Wi-Fi
    A->>S: POST /device/bind
    S-->>A: 返回 deviceId / 配网令牌
    A-->>U: 展示绑定成功与设备状态

    U->>D: 在真实世界中使用设备钓鱼
    D->>D: 本地记录金币与鱼获事件
    D->>S: 连上 Wi-Fi 后 POST /device/sync
    S->>S: 生成 CaughtFish / CatchEvent / DeviceSyncRecord / 钱包变化
    S-->>D: 返回同步结果
    A->>S: 轮询或前台刷新首页数据
    S-->>A: 返回最新 fish / wallet / hud / deviceSummary
    A-->>U: 刷新主页鱼缸、仓库、图鉴、HUD
```

### 15.2 异常与补偿流程

- 设备离线：App 显示离线状态，保留最近同步时间，等待设备重新连上 Wi-Fi。
- Wi-Fi 配网失败：App 提示重新输入网络信息，并记录失败原因。
- 设备已记录金币或鱼获但未同步：设备本地缓存，待下次联网后继续同步。
- 设备上传服务端失败：设备保留未确认批次，避免金币或鱼获丢失。
- 重复上报：通过 `syncBatchId` 与 `eventId` 组合幂等去重，避免重复入库。

## 16. 设备-APP-服务端接口字段草案

### 16.1 设备绑定数据

App 到服务端 `POST /device/bind` 字段建议：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| userId | string | 是 | 当前用户 ID |
| deviceCode | string | 是 | 设备编码 |
| connectionType | string | 是 | 首版固定为 `wifi` |
| wifiSSID | string | 是 | 目标 Wi-Fi 名称 |
| wifiConfigToken | string | 是 | App 加密后的 Wi-Fi 凭证 |
| bindAt | datetime | 是 | 绑定时间 |

服务端返回字段建议：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| deviceId | string | 是 | 平台内部设备 ID |
| status | string | 是 | `pending_wifi` / `online` / `offline` |
| boundAt | datetime | 是 | 绑定成功时间 |
| supportSync | boolean | 是 | 当前是否允许同步 |
| bindToken | string | 否 | 供设备首轮联网校验使用 |

设备首次联网注册字段建议：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| deviceCode | string | 是 | 设备出厂唯一编码 |
| bindToken | string | 是 | 绑定阶段下发的校验令牌 |
| firmwareVersion | string | 是 | 固件版本 |
| hardwareModel | string | 是 | 硬件型号 |
| wifiSSID | string | 是 | 当前接入的 Wi-Fi 名称 |
| connectedAt | datetime | 是 | 首次联网时间 |

### 16.2 金币与鱼获同步数据

设备到服务端 `POST /device/sync` 字段建议：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| syncBatchId | string | 是 | 设备侧同步批次 ID，用于幂等 |
| deviceCode | string | 是 | 来源设备编码 |
| syncedAt | datetime | 是 | 本次发起同步时间 |
| coinsDelta | number | 是 | 本次新增金币 |
| coinsBalance | number | 否 | 设备侧金币快照 |
| fishCount | number | 是 | 本次同步的鱼获数量 |
| fishEvents | object[] | 是 | 玩家钓到的鱼列表 |
| payloadVersion | string | 是 | 上报结构版本 |

`fishEvents[]` 子字段建议：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| eventId | string | 是 | 幂等事件 ID |
| caughtAt | datetime | 是 | 钓获时间 |
| speciesHint | string | 否 | 鱼种候选 |
| location | object | 否 | 包含 `lat`、`lng`、`addressLabel` |
| measurements | object | 否 | 包含 `weight`、`length` |
| zoneHint | string | 否 | 设备或服务端推断的区域标签 |

服务端返回字段建议：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| success | boolean | 是 | 是否同步成功 |
| acceptedFishCount | number | 是 | 成功入库的鱼获数量 |
| duplicateFishCount | number | 否 | 去重后未重复入库的数量 |
| coinsAccepted | number | 是 | 服务端确认入账的金币 |
| walletBalance | number | 是 | 同步后的金币余额 |
| levelProgress | object | 否 | 当前等级进度 |
| message | string | 是 | 给用户展示的反馈语 |

### 16.3 首页刷新聚合字段

同步成功后，App 建议刷新以下聚合数据：

- `latestCatchMessage`
- `aquariumFish[]`
- `selectedFish`
- `inventorySummary`
- `speciesUnlockDelta`
- `hud`
- `deviceSummary`
- `wallet`

### 16.4 字段设计原则

- 设备侧字段尽量轻量，避免复杂计算依赖硬件完成。
- 同步批次与鱼获事件都必须带幂等标识，首选 `syncBatchId` + `eventId`。
- 位置字段允许缺失，避免因定位失败阻塞鱼获同步。
- 可测量字段如重量、长度可选，不作为首版强依赖。
- Wi-Fi 凭证不明文落库，需通过加密令牌或安全通道传递。
- 所有时间字段统一使用 ISO 8601 时间格式。

## 17. 页面建议

### 17.1 页面结构

- `/`：主页鱼缸
- `/map`：地图与钓点
- `/species`：图鉴
- `/inventory`：鱼仓库
- `/device`：设备中心

### 17.2 组件建议

- `AquariumCarousel`
- `FishStatusCard`
- `HudBar`
- `LatestCatchBanner`
- `MapCatchPointView`
- `SpeciesCollectionList`
- `InventoryFishList`
- `SellFishDialog`
- `DeviceStatusCard`
- `SyncLogPanel`

## 18. 状态管理建议

### 18.1 Zustand 适合管理

- 当前选中的鱼
- 鱼仓库筛选条件
- 当前地图钓点
- 弹窗开关
- 设备 Wi-Fi 在线状态
- 本地展示态 HUD 补间状态

### 18.2 React Query 适合管理

- 首页聚合数据
- 图鉴列表
- 仓库列表
- 地图钓点数据
- 设备状态数据
- 卖鱼和鱼获同步后的刷新逻辑

## 19. 关键业务规则

### 19.1 捕获规则

- 硬件设备在真实世界钓鱼后记录鱼获，并累计本次应同步的金币数据
- 设备连上 Wi-Fi 后一次性上报金币与鱼获同步包
- 系统根据上报内容、设备信息和区域数据生成鱼实例
- 成功时生成一条 `CaughtFish`
- 同时记录一条 `CatchEvent`
- 同时记录一条 `DeviceSyncRecord`
- 同步成功后刷新首页消息、库存和图鉴

### 19.2 鱼缸容量规则

- 鱼缸有容量上限
- 当前展示数量不能超过容量
- 等级提升后扩容

### 19.3 卖鱼规则

- 仅能出售属于当前用户且状态可出售的鱼
- 卖出后库存关系变更为 `sold`
- 钱包金币即时增加

### 19.4 图鉴解锁规则

- 用户首次捕获某鱼种时，图鉴标记为已解锁
- 后续捕获增加计数但不重复解锁

### 19.5 设备同步规则

- 只有已绑定设备才能向用户账户写入鱼获
- 同一条设备上报需要具备幂等标识，避免金币重复入账或鱼获重复入库
- 同步失败时要记录失败原因，并支持重试
- 首版默认通过 Wi-Fi 联网后向服务端同步，再由手机端拉取最新数据
- 设备离线期间允许本地缓存，联网后补传未同步批次

## 20. 风险与注意事项

### 20.1 产品风险

- 如果硬件到 App 的同步反馈不稳定，用户会直接失去信任
- 如果鱼的价值和稀有度差异不明显，卖鱼与收藏决策会变弱

### 20.2 技术风险

- Wi-Fi 配网稳定性、断网重传和同步幂等会增加实现复杂度
- 真实地图定位授权与地理数据映射会增加实现复杂度
- 若首页聚合逻辑过重，可能导致接口返回过慢

### 20.3 控制方式

- 首版先定义稳定的 Wi-Fi 同步协议、批次幂等规则和补传机制
- 首页使用聚合接口减少前端并发请求
- 数据模型提前区分“鱼种”和“捕获实例”，避免后续返工
- 将设备接入与鱼获业务解耦，降低未来硬件方案变化成本

## 21. 后续迭代方向

- 支持多台设备绑定和设备权限管理
- 支持局域网直连或离线局域网同步能力
- 支持真实地图轨迹、热力图和钓点推荐
- 增加稀有事件鱼或限时鱼群
- 增加鱼缸主题、装饰和个性化展示
- 增加任务系统、签到或成就系统
- 增加玩家市场交易或展示排行

## 22. 验收清单

- PRD 已覆盖主页鱼展示、消息、鱼状态、图鉴、地图、设备中心、鱼仓库、金币、数量、等级、卖鱼
- 核心业务闭环完整，从真实钓鱼、设备同步到展示或卖出可串通
- 技术架构图区分前端、API/BFF、设备接入层、服务层、数据层和外部能力
- Mermaid 图可直接在 Markdown 预览环境中渲染
- 最小接口与核心数据模型已对应所有关键模块
