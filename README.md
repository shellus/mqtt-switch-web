# MQTT Switch Web

基于 Nuxt 3 的 IoT 控制面板，通过 MQTT 协议控制设备。

## 快速开始

```bash
# 复制配置文件
cp config.yaml.example config.yaml
# 编辑 config.yaml，配置 MQTT 连接和设备列表

# 安装依赖
npm install

# 开发模式
npm run dev

# Docker 部署
docker-compose up -d
```

访问：http://localhost:3000

## 技术选型

- **Nuxt 3** - Vue 3 全栈框架
- **MQTT.js** - 浏览器 MQTT 客户端

## 目录结构

```
.
├── app.vue                 # 根组件
├── components/             # 组件
│   └── SwitchCard.vue      # 开关卡片组件
├── composables/            # 组合式函数
│   └── useMqtt.ts          # MQTT 客户端
├── server/api/             # Server API
│   └── config.get.ts       # 配置接口
├── config.yaml             # 配置文件（不提交）
├── config.yaml.example     # 配置模板
├── docker-compose.yml
└── nuxt.config.ts
```

## MQTT 协议

与 [mqtt-switch-server](https://github.com/shellus/mqtt-switch-server) 配合使用。

| 主题 | 方向 | Payload |
|------|------|---------|
| `{base_topic}/{device_id}/set` | 发送控制 | `0` / `1` |
| `{base_topic}/{device_id}/state` | 接收状态 | `0` / `1` |

## 配置

通过 `config.yaml` 配置 MQTT 连接和设备列表：

```yaml
mqtt:
  broker: wss://mqtt.example.com/mqtt
  username: myuser
  password: mypassword
  base_topic: homepage

devices:
  - id: device-1
    name: 设备1
    icon: lightbulb
```

## 进度规划

- [x] 项目初始化
- [x] MQTT 客户端集成
- [x] 开关组件
- [x] YAML 配置文件
- [ ] 设备配置页面
- [ ] 未来扩展：按钮、文本输入、列表数据等
