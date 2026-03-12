#!/bin/bash

# 🚀 AI声音定制项目 - 自动化部署脚本
# 作者: WorkBuddy AI助手
# 日期: 2026-03-12

echo "🎯 开始执行AI声音定制项目部署流程..."
echo "========================================"

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 检查依赖
echo -e "${BLUE}[1/6] 检查系统依赖...${NC}"

# 检查Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js未安装，请先安装Node.js${NC}"
    echo "下载地址: https://nodejs.org/"
    exit 1
fi

# 检查npm
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm未安装${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Node.js版本: $(node --version)${NC}"
echo -e "${GREEN}✅ npm版本: $(npm --version)${NC}"

# 检查项目文件
echo -e "${BLUE}[2/6] 检查项目文件完整性...${NC}"

REQUIRED_FILES=(
    "package.json"
    "server/index.js"
    "claw-ai-voice-customizer.zip"
    "railway.toml"
)

for file in "${REQUIRED_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        echo -e "${RED}❌ 缺少必要文件: $file${NC}"
        exit 1
    fi
done

echo -e "${GREEN}✅ 项目文件完整性检查通过${NC}"

# 安装依赖
echo -e "${BLUE}[3/6] 安装项目依赖...${NC}"
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ 依赖安装失败${NC}"
    exit 1
fi
echo -e "${GREEN}✅ 依赖安装完成${NC}"

# 构建项目
echo -e "${BLUE}[4/6] 构建前端项目...${NC}"
npm run build
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ 构建失败${NC}"
    exit 1
fi
echo -e "${GREEN}✅ 前端构建完成${NC}"

# 显示部署指南
echo -e "${BLUE}[5/6] 生成部署指南...${NC}"
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}🚀 部署准备完成！请按以下步骤执行：${NC}"
echo -e "${GREEN}========================================${NC}"

cat << 'EOF'

🌐 后端部署到 Railway（免费）：
1. 访问：https://railway.app
2. 使用GitHub账户登录
3. 点击 "New Project" → "Deploy from GitHub repo"
4. 选择你的GitHub仓库
5. Railway会自动检测并部署

🌐 前端部署到 Netlify（免费）：
1. 访问：https://app.netlify.com/drop
2. 将 claw-ai-voice-customizer.zip 拖拽到页面
3. 等待部署完成
4. 获得前端链接

🔗 配置环境变量：
在Railway项目设置中添加：
- ELEVENLABS_API_KEY=你的API密钥
- NODE_ENV=production

📱 小红书销售准备：
商品描述模板已准备好，详见部署指南

EOF

# 创建快速部署链接
echo -e "${BLUE}[6/6] 创建快速部署链接...${NC}"
cat > /Users/EDY/WorkBuddy/Claw/快速部署链接.txt << 'EOF'
🌐 快速部署链接：

后端部署：https://railway.app
前端部署：https://app.netlify.com/drop

项目文件：
- 后端：当前GitHub仓库
- 前端：claw-ai-voice-customizer.zip

部署完成后：
1. 测试录音功能
2. 配置AI服务API密钥
3. 验证完整流程

EOF

echo -e "${GREEN}✅ 自动化部署脚本执行完成！${NC}"
echo -e "${YELLOW}📋 请查看生成的部署指南进行下一步操作${NC}"
echo -e "${GREEN}🎉 你的AI声音定制项目已准备好部署！${NC}"