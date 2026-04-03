#!/bin/bash

# SkiHIve 快速部署脚本
# 用于Vercel、Netlify等平台的自动部署

echo "🚀 SkiHIve 部署脚本"
echo "===================="

# 检查Node.js版本
echo "📋 检查环境..."
node_version=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$node_version" -lt 18 ]; then
    echo "❌ 需要Node.js 18+，当前版本: $(node -v)"
    exit 1
fi
echo "✅ Node.js版本: $(node -v)"

# 安装依赖
echo "📦 安装依赖..."
npm install

# 代码检查
echo "🔍 运行代码检查..."
npm run lint

# 构建项目
echo "🔨 构建项目..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ 构建成功！"
    echo ""
    echo "📊 构建信息:"
    echo "- 项目名称: SkiHIve"
    echo "- Next.js版本: $(npm list next | head -1 | cut -d'@' -f2)"
    echo "- 页面数量: $(find .next/server/app -name "*.js" | wc -l)"
    echo ""
    echo "🎯 部署选项:"
    echo "1. Vercel (推荐): https://vercel.com"
    echo "2. Netlify: https://netlify.com"
    echo "3. 自托管: 需要Node.js服务器"
    echo ""
    echo "📝 部署步骤:"
    echo "1. 将代码推送到GitHub"
    echo "2. 在部署平台导入项目"
    echo "3. 自动检测为Next.js项目"
    echo "4. 点击部署"
    echo ""
    echo "🎉 项目已准备好部署！"
else
    echo "❌ 构建失败，请检查错误信息"
    exit 1
fi