# 🚀 Railway 后端部署详细指南

## 第一步：准备GitHub仓库

### 1. 创建GitHub仓库（如果还没有）
```bash
# 初始化Git仓库
git init
git add .
git commit -m "Initial commit: AI声音定制项目"

# 在GitHub创建新仓库，然后推送
# 替换YOUR_USERNAME和YOUR_REPO_NAME为实际值
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. 确保仓库包含以下文件：
- `package.json`
- `server/index.js`
- `railway.toml`
- `README.md`

## 第二步：部署到Railway

### 1. 访问Railway
- 打开：https://railway.app
- 点击 "Start a New Project"

### 2. 连接GitHub
- 选择 "Deploy from GitHub repo"
- 授权Railway访问你的GitHub账户
- 选择你的AI声音定制项目仓库

### 3. 自动部署
- Railway会自动检测Node.js项目
- 根据`railway.toml`配置进行部署
- 部署过程约2-5分钟

### 4. 获取部署链接
- 部署完成后，Railway会提供一个URL
- 例如：`https://claw-ai-backend.up.railway.app`
- 记下这个URL，后面需要配置前端

## 第三步：配置环境变量

### 必需的环境变量：

| 变量名 | 值 | 说明 |
|--------|----|------|
| `NODE_ENV` | `production` | 生产环境标识 |
| `PORT` | `5001` | 服务端口 |
| `ELEVENLABS_API_KEY` | 你的API密钥 | ElevenLabs服务密钥 |

### 配置步骤：
1. 在Railway项目页面点击 "Variables"
2. 添加上述环境变量
3. 保存后Railway会自动重启服务

## 第四步：验证部署

### 测试API服务：
```bash
# 测试健康检查端点
curl https://你的后端域名.up.railway.app/api/health

# 预期响应：{"status":"ok","message":"AI声音定制服务运行正常"}
```

### 查看日志：
- 在Railway项目页面点击 "Logs"
- 检查是否有错误信息
- 确认服务启动成功

## 第五步：配置自定义域名（可选）

### 如果需要自定义域名：
1. 在Railway项目页面点击 "Settings"
2. 找到 "Custom Domains" 部分
3. 添加你的域名
4. 按照提示配置DNS记录

## 部署成功标志

✅ **后端服务运行正常**
- API端点可访问
- 健康检查通过
- 无错误日志

✅ **环境变量配置正确**
- ElevenLabs API密钥已设置
- 生产环境标识正确

✅ **服务可扩展**
- Railway自动处理负载均衡
- 支持高并发访问

## 故障排除

### 常见问题：

**1. 部署失败**
- 检查`package.json`中的依赖
- 确认`railway.toml`配置正确
- 查看Railway日志中的错误信息

**2. API无法访问**
- 确认环境变量`PORT`设置正确
- 检查防火墙设置
- 验证网络连接

**3. 依赖安装失败**
- 检查Node.js版本兼容性
- 确认所有依赖在`package.json`中正确定义

## 下一步：前端部署

后端部署完成后，继续执行前端部署到Netlify：
1. 访问：https://app.netlify.com/drop
2. 上传`claw-ai-voice-customizer.zip`
3. 配置前端连接到后端API

---

**你的后端服务现在已准备好接收前端请求！** 🎉