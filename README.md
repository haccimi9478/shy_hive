# SkiHIve - 低空装配与仿真平台

一个现代化的无人机装配与飞行仿真平台，使用 Next.js、TypeScript 和 Tailwind CSS 构建。

## ✨ 功能特性

- 🔐 **用户认证** - 现代化注册/登录界面
- ✈️ **飞行体验** - 交互式滑动启动飞行
- 🔧 **组件装配** - 6个组件的智能装配流程
- 🎯 **场景选择** - 3个不同难度环境的飞行场景
- 🎮 **实时仿真** - 真实的飞行数据模拟与故障系统
- 🤖 **AI评估** - 智能分析飞行表现与个性化建议
- 📊 **成就系统** - 等级评定与成就解锁

## 🛠️ 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **动画**: Framer Motion
- **图标**: Lucide React
- **部署**: Vercel / Netlify / 自托管

## 🚀 快速开始

### 环境要求
- Node.js 18+
- npm / yarn / pnpm

### 安装依赖

```bash
npm install
```

### 运行开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm start
```

## 🌐 部署上线

### 推荐方案：Vercel (最简单)

1. **推送到GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **在Vercel部署**
   - 访问 [vercel.com](https://vercel.com)
   - 连接GitHub仓库
   - 自动检测Next.js项目
   - 一键部署

### 其他部署选项

- **Netlify**: 支持持续部署和预览
- **自托管**: 需要Node.js服务器
- **Docker**: 容器化部署

详细部署指南请查看 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

## 📱 完整页面路由

- `/` - 首页
- `/login` - 用户登录
- `/register` - 用户注册
- `/flying` - 开始飞行体验
- `/assembly` - 组件装配流程
- `/component-selector` - 组件型号选择
- `/environment` - 场景环境选择
- `/simulation` - 实时飞行仿真
- `/ai-evaluation` - AI智能评估

## 📁 项目结构

```
SkiHIve/
├── app/                    # Next.js App Router 页面
│   ├── login/             # 登录页面
│   ├── register/          # 注册页面
│   ├── flying/            # 飞行启动页面
│   ├── assembly/          # 装配流程页面
│   ├── component-selector/# 组件选择页面
│   ├── environment/       # 环境选择页面
│   ├── simulation/        # 仿真页面
│   ├── ai-evaluation/     # AI评估页面
│   ├── layout.tsx         # 根布局
│   └── globals.css        # 全局样式
├── components/            # React 组件
│   ├── Auth/             # 认证组件
│   ├── Flying/           # 飞行相关组件
│   ├── Assembly/         # 装配组件
│   ├── Environment/      # 环境选择组件
│   ├── Simulation/       # 仿真组件
│   └── AiEvaluation/     # AI评估组件
├── public/               # 静态资源
│   └── assets/           # 图片和素材
├── DEPLOYMENT_GUIDE.md   # 详细部署指南
└── *.md                 # 功能实现文档
```

## 🎯 用户体验流程

1. **注册/登录** → 进入系统
2. **开始飞行** → 滑动交互启动
3. **组件装配** → 选择6个组件
4. **环境选择** → 选择飞行场景
5. **实时仿真** → 体验飞行过程
6. **AI评估** → 查看智能分析结果

## 📊 构建信息

- **构建状态**: ✅ 成功
- **页面数量**: 9个主要页面
- **组件数量**: 20+ 个React组件
- **静态资源**: 优化压缩
- **性能优化**: Next.js自动优化

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系我们

如有问题或建议，请提交 Issue 或 Pull Request。

---

**🎉 SkiHIve - 让飞行体验更加智能！**

## 设计说明

本项目基于 Figma 设计稿创建，包含以下 UI 特性：

- 现代化的渐变背景
- 流畅的动画过渡效果
- 响应式设计，支持移动端和桌面端
- 玻璃态（Glassmorphism）设计风格
- 直观的用户交互体验

## 开发说明

### 自定义颜色

颜色配置在 `tailwind.config.js` 中，主要使用蓝色系（primary）作为主题色。

### 添加新页面

1. 在 `app/` 目录下创建新的路由文件夹
2. 创建 `page.tsx` 文件
3. 在 `components/` 目录下创建对应的组件

## 许可证

MIT

