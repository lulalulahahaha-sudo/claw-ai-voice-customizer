#!/bin/bash

# 🚀 AI声音定制项目 - CLI自动化部署脚本
# 使用平台CLI工具实现半自动化部署

echo "🎯 AI声音定制项目部署开始..."
echo "================================"

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

# 检查Node.js
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠️  请先安装Node.js: https://nodejs.org/${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Node.js版本: $(node --version)${NC}"

# 安装必要的CLI工具
echo -e "${BLUE}[1/4] 安装部署工具...${NC}"

# 检查是否已安装Netlify CLI
if ! command -v netlify &> /dev/null; then
    echo "安装Netlify CLI..."
    npm install -g netlify-cli
fi

# 检查是否已安装Railway CLI
if ! command -v railway &> /dev/null; then
    echo "Railway CLI需要手动安装，请访问: https://docs.railway.app/cli/install"
fi

# 构建项目
echo -e "${BLUE}[2/4] 构建项目...${NC}"
npm install
npm run build

echo -e "${GREEN}✅ 项目构建完成${NC}"

# 生成部署指南
echo -e "${BLUE}[3/4] 生成部署指南...${NC}"

cat > DEPLOY_GUIDE.md << 'EOF'
# 🚀 CLI自动化部署指南

## 第一步：后端部署到Railway

### 方法A：使用Railway CLI（如果已安装）
```bash
# 登录Railway
railway login

# 初始化项目
railway init

# 部署
railway deploy
```

### 方法B：Web界面部署（推荐）
1. 访问：https://railway.app
2. 连接GitHub仓库
3. 自动部署

## 第二步：前端部署到Netlify

### 方法A：使用Netlify CLI
```bash
# 登录Netlify
netlify login

# 初始化项目
netlify init

# 部署
netlify deploy --prod --dir=dist
```

### 方法B：拖拽部署（最简单）
1. 访问：https://app.netlify.com/drop
2. 上传 claw-ai-voice-customizer.zip
3. 自动部署

## 环境变量配置

### Railway环境变量：
- ELEVENLABS_API_KEY=你的API密钥
- NODE_ENV=production

### Netlify环境变量：
- REACT_APP_API_URL=你的后端URL

EOF

echo -e "${GREEN}✅ 部署指南已生成: DEPLOY_GUIDE.md${NC}"

# 创建快速部署命令
echo -e "${BLUE}[4/4] 创建快速部署命令...${NC}"

cat > quick-deploy.sh << 'EOF'
#!/bin/bash
# 快速部署命令
echo "快速部署选项:"
echo "1. Railway后端部署: https://railway.app"
echo "2. Netlify前端部署: https://app.netlify.com/drop"
echo "3. 查看详细指南: open DEPLOY_GUIDE.md"
EOF

chmod +x quick-deploy.sh

echo -e "${GREEN}================================${NC}"
echo -e "${GREEN}🚀 部署准备完成！${NC}"
echo -e "${YELLOW}📋 下一步操作：${NC}"
echo "1. 执行: ./quick-deploy.sh 查看快速选项"
echo "2. 或查看: DEPLOY_GUIDE.md 获取详细指南"
echo "3. 开始部署！"
echo -e "${GREEN}================================${NC}"