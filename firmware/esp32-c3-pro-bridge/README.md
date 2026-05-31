# ESP32-C3 Pro Cloud Bridge

这版固件已经切到“设备连外部 WiFi，再走云端同步到手机网页 App”的方向。

当前行为：

- 板子作为 WiFi STA 连接外部路由器
- 当前固件仍使用 WebSocket 联调版本
- 项目云后端已经切到 Vercel 友好的 HTTP API 方案
- `BOOT` 键作为模拟钓鱼键
- 每按一次 `BOOT`，上报一条 `device_catch_event`
- 设备上线后会上报 `device_online`
- 定时发送 `sync_request`

你需要修改的配置在 [esp32-c3-pro-bridge.ino](/Users/Taitspace/Documents/Fisherman/firmware/esp32-c3-pro-bridge/esp32-c3-pro-bridge.ino:1) 顶部：

- `kWifiSsid`
- `kWifiPassword`
- `kCloudHost`
- `kCloudPort`
- `kCloudPath`
- `kPlayerId`
- `kDeviceId`

前端网页/PWA 侧现在默认使用：

- 云端地址：`https://your-cloud-sync.example`
- 玩家 ID：`player-demo-001`
- 设备 ID：`esp32c3-demo-001`

建议真实部署时：

- 手机网页 App 和 ESP32 使用同一个 `playerId`
- 每块硬件有唯一 `deviceId`
- 云端服务负责存储 `device_online`、`device_catch_event`、`cloud_state_sync`
- 手机网页通过 HTTP 轮询拉取同步状态

如果需要真机接入当前云后端，需要把固件改成 HTTP 版本，目标接口是：

- `POST /api/cloud/events`
- `GET /api/cloud/session`
