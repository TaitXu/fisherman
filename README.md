# Fisherman

Fisherman 是一个围绕“真实钓鱼硬件 + Web/App 数字体验”的演示项目，包含前端鱼塘首页、云同步接口、Supabase 接入方案，以及 ESP32 配套固件。

## 项目结构

- `index.html` / `styles.css` / `app.js`
  - 当前前端 Demo 入口与主要交互逻辑
- `api/`
  - 云同步与后端接口
- `firmware/`
  - ESP32 配套固件
- `docs/`
  - 产品、前端、部署、后端、复盘文档
- `scripts/`
  - 资源生成、数据库脚本与辅助工具

## 文档导航

详细文档见 [docs/README.md](docs/README.md)。

建议阅读顺序：

- [产品 PRD 与架构](docs/product/app-prd-architecture.md)
- [前端开发总结](docs/frontend/development-summary.md)
- [部署说明](docs/deployment/vercel-deployment.md)
- [Supabase 接入说明](docs/backend/supabase-integration-guide.md)
- [硬件固件说明](firmware/esp32-c3-pro-bridge/README.md)

## 本地开发

```bash
npm install
vercel dev
```

## 说明

- `.env*`、`node_modules/`、`.local/` 等本地文件不应上传到 GitHub。
- 若要接入真实云端与硬件，请先阅读 `docs/` 中的部署、后端与硬件相关文档。
