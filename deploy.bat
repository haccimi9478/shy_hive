@echo off
REM SkiHIve 快速部署脚本 (Windows)
REM 用于Vercel、Netlify等平台的自动部署

echo 🚀 SkiHIve 部署脚本
echo ====================

REM 检查Node.js版本
echo 📋 检查环境...
for /f "tokens=1 delims=v." %%i in ('node -v') do set node_version=%%i
if %node_version% lss 18 (
    echo ❌ 需要Node.js 18+，当前版本: %node_version%
    pause
    exit /b 1
)
echo ✅ Node.js版本: 
node -v

REM 安装依赖
echo 📦 安装依赖...
call npm install

REM 代码检查
echo 🔍 运行代码检查...
call npm run lint

REM 构建项目
echo 🔨 构建项目...
call npm run build

if %errorlevel% equ 0 (
    echo ✅ 构建成功！
    echo.
    echo 📊 构建信息:
    echo - 项目名称: SkiHIve
    for /f %%i in ('npm list next 2^>nul ^| findstr next ^| head -1 2^>nul') do echo - Next.js版本: %%i
    echo - 页面数量: 多个
    echo.
    echo 🎯 部署选项:
    echo 1. Vercel (推荐): https://vercel.com
    echo 2. Netlify: https://netlify.com
    echo 3. 自托管: 需要Node.js服务器
    echo.
    echo 📝 部署步骤:
    echo 1. 将代码推送到GitHub
    echo 2. 在部署平台导入项目
    echo 3. 自动检测为Next.js项目
    echo 4. 点击部署
    echo.
    echo 🎉 项目已准备好部署！
) else (
    echo ❌ 构建失败，请检查错误信息
    pause
    exit /b 1
)

pause