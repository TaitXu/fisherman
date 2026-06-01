# ESP32-S3 Touch Cloud Bridge

这版固件已经切到“设备连外部 WiFi，再走 HTTP 云端同步到手机网页 App”的方向，目标后端是当前项目的 `/api/cloud/events` 和 `/api/cloud/session`，生产存储落到 Supabase。

当前行为：

- 板子作为 WiFi STA 连接外部路由器
- 当前固件使用 HTTP API 版本
- `BOOT` 键作为模拟钓鱼键
- 每按一次 `BOOT`，上报一条 `device_catch_event`
- 设备上线后会上报 `device_online`
- 定时发送 `sync_request`
- 定时轮询 `GET /api/cloud/session`

你需要修改的配置在 [main.cpp](src/main.cpp) 顶部：

- `kWifiSsid`
- `kWifiPassword`
- `kCloudBaseUrl`
- `kPlayerId`
- `kDeviceId`

前端网页/PWA 侧现在默认使用：

- 云端地址：`https://your-cloud-sync.example`
- 玩家 ID：`player_1`
- 设备 ID：`esp32-s3-touch-001`

建议真实部署时：

- 手机网页 App 和 ESP32 使用同一个 `playerId`
- 每块硬件有唯一 `deviceId`
- 云端服务负责存储 `device_online`、`device_catch_event`、`cloud_state_sync`
- 手机网页和硬件都连接到同一个生产域名

生产接口是：

- `POST /api/cloud/events`
- `GET /api/cloud/session`

建议配套步骤：

1. 在 Supabase SQL Editor 执行 [supabase-production-schema.sql](../../scripts/supabase-production-schema.sql)
2. 在生产环境配置：
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. 部署网页/API 到生产域名
4. 把 `kCloudBaseUrl` 改成你的生产域名
5. 用 PlatformIO 烧录 `esp32-s3-devkitc-1` 环境
