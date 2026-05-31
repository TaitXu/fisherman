# Fisherman 云后端部署说明

## 当前方案

这版后端已切换为适合 Vercel 的 HTTP 云同步方案：

- `POST /api/cloud/events`
- `GET /api/cloud/session`
- `GET /api/health`

前端网页会：

- 通过 `mobile_bind` 绑定玩家与设备
- 把玩家存档通过 `cloud_state_sync` 上传到云端
- 定时轮询 `session` 获取设备状态和待处理钓鱼事件

设备端后续也应改为走同一套 HTTP JSON 接口，而不是常驻 WebSocket。

## 本地开发

项目根目录执行：

```bash
npm install
vercel dev
```

本地数据默认写入：

```text
.local/cloud-sync-store.json
```

## Vercel 部署

1. 在 Vercel 导入这个项目
2. Framework Preset 选 `Other`
3. Build Command 留空
4. Output Directory 留空
5. 安装并启用 Blob

推荐环境变量：

```text
BLOB_READ_WRITE_TOKEN=你的 Vercel Blob 读写 Token
```

部署成功后：

- 网页云地址填你的站点根地址，例如 `https://your-project.vercel.app`
- 前端会自动请求：
  - `https://your-project.vercel.app/api/cloud/events`
  - `https://your-project.vercel.app/api/cloud/session`

## 协议示例

### 设备上线

```json
{
  "type": "device_online",
  "protocolVersion": 1,
  "playerId": "player-demo-001",
  "deviceId": "esp32c3-demo-001",
  "boardModel": "ESP32-C3 Pro",
  "firmwareVersion": "0.4.0",
  "wifiConnected": true
}
```

### 设备上报钓鱼

```json
{
  "type": "device_catch_event",
  "protocolVersion": 1,
  "playerId": "player-demo-001",
  "deviceId": "esp32c3-demo-001",
  "requestId": "esp32c3-demo-001-1",
  "trigger": "boot_button"
}
```

### 手机上传玩家状态

```json
{
  "type": "cloud_state_sync",
  "protocolVersion": 1,
  "playerId": "player-demo-001",
  "deviceId": "esp32c3-demo-001",
  "reason": "mobile_bind",
  "playerState": {}
}
```

## 下一步

如果你要让 ESP32-C3 Pro 真机直连这版云端，我下一步可以继续帮你把固件从 WebSocket 改成 HTTP `WiFiClientSecure` / `HTTPClient` 版本。
