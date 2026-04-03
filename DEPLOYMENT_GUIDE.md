# SkiHIve 项目部署指南

## 📋 部署前准备

### 1. 构建测试
确保项目能够正常构建：

```bash
# 安装依赖
npm install

# 运行代码检查
npm run lint

# 构建生产版本
npm run build

# 本地预览生产版本
npm run start
```

**注意**: 如果构建时遇到 `useSearchParams()` 错误，需要用 Suspense 包装：

```typescript
// 修复前
export default function Page() {
  return <Component />
}

// 修复后
import { Suspense } from 'react'

function PageContent() {
  return <Component />
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PageContent />
    </Suspense>
  )
}
```

### 2. 环境变量配置
如果需要环境变量，创建 `.env.local` 文件：
```bash
# 示例环境变量
NEXT_PUBLIC_API_URL=https://api.example.com
DATABASE_URL=your_database_url
```

## 🚀 部署选项

### 选项1: Vercel (推荐) ⭐

#### 为什么选择Vercel？
- Next.js官方平台，完美支持
- 自动HTTPS证书
- 全球CDN加速
- 免费额度足够小型项目使用

#### 部署步骤：

1. **注册Vercel账户**
   - 访问 [vercel.com](https://vercel.com)
   - 使用GitHub账户注册

2. **连接GitHub仓库**
   ```bash
   # 将项目推送到GitHub
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

3. **在Vercel中导入项目**
   - 点击 "New Project"
   - 选择你的GitHub仓库
   - Vercel会自动检测为Next.js项目

4. **配置构建设置**
   - Build Command: `npm run build`
   - Output Directory: `.next` (自动检测)
   - Install Command: `npm install`

5. **部署**
   - 点击 "Deploy"
   - 等待构建完成
   - 获取生产URL

#### Vercel优势：
- ✅ 零配置部署
- ✅ 自动预览部署
- ✅ 自定义域名支持
- ✅ 环境变量管理

---

### 选项2: Netlify

#### 部署步骤：

1. **注册Netlify账户**
   - 访问 [netlify.com](https://netlify.com)

2. **连接仓库**
   - 点击 "New site from Git"
   - 选择GitHub仓库

3. **配置构建设置**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

4. **环境变量**
   - 在Site settings中配置环境变量

5. **部署**
   - 自动触发部署

#### Netlify优势：
- ✅ 免费SSL证书
- ✅ 表单处理
- ✅ 持续部署

---

### 选项3: 自托管服务器

#### 服务器要求：
- Node.js 18+
- npm 或 yarn
- Linux/Windows/macOS

#### 部署步骤：

1. **服务器准备**
   ```bash
   # 更新系统
   sudo apt update && sudo apt upgrade

   # 安装Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # 安装PM2进程管理器
   sudo npm install -g pm2
   ```

2. **上传代码**
   ```bash
   # 使用Git克隆
   git clone https://github.com/yourusername/skihive.git
   cd skihive

   # 或使用SCP上传
   scp -r ./ your-server:/path/to/app
   ```

3. **安装依赖并构建**
   ```bash
   npm install
   npm run build
   ```

4. **使用PM2启动**
   ```bash
   # 创建ecosystem文件
   cat > ecosystem.config.js << EOF
   module.exports = {
     apps: [{
       name: 'skihive',
       script: 'npm',
       args: 'start',
       env: {
         NODE_ENV: 'production',
         PORT: 3000
       }
     }]
   }
   EOF

   # 启动应用
   pm2 start ecosystem.config.js

   # 设置开机自启
   pm2 startup
   pm2 save
   ```

5. **配置Nginx反向代理**
   ```bash
   # 安装Nginx
   sudo apt install nginx

   # 创建配置文件
   cat > /etc/nginx/sites-available/skihive << EOF
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade \$http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host \$host;
           proxy_cache_bypass \$http_upgrade;
       }
   }
   EOF

   # 启用站点
   sudo ln -s /etc/nginx/sites-available/skihive /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

6. **SSL证书 (可选)**
   ```bash
   # 使用Certbot获取免费SSL
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

#### 自托管优势：
- ✅ 完全控制
- ✅ 自定义配置
- ✅ 成本可控

---

### 选项4: Docker容器化部署

#### Dockerfile创建：
```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# 安装依赖
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --only=production

# 构建应用
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# 生产镜像
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

#### docker-compose.yml：
```yaml
version: '3.8'
services:
  skihive:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

#### 部署命令：
```bash
# 构建并运行
docker-compose up -d

# 查看日志
docker-compose logs -f
```

#### Docker优势：
- ✅ 环境一致性
- ✅ 易于扩展
- ✅ 快速部署

---

## 🔧 部署后配置

### 1. 域名配置
- 在DNS提供商处添加CNAME记录
- 在部署平台配置自定义域名

### 2. 监控和维护
```bash
# PM2监控
pm2 monit

# 查看日志
pm2 logs skihive

# 重启应用
pm2 restart skihive
```

### 3. 性能优化
- 启用Next.js压缩
- 配置CDN
- 数据库连接池
- 缓存策略

---

## 📊 推荐部署方案

### 小型项目/个人项目
**推荐**: Vercel
- 最简单快速
- 免费额度足够
- 自动扩展

### 中型项目/企业项目
**推荐**: 自托管 + Docker
- 完全控制
- 成本效益好
- 可扩展性强

### 需要快速迭代的项目
**推荐**: Netlify
- 持续部署
- 预览功能
- 团队协作

---

## 🚨 注意事项

1. **环境变量**: 生产环境不要提交敏感信息
2. **数据库**: 确保数据库连接字符串正确
3. **静态资源**: 确认public文件夹中的资源路径正确
4. **API路由**: 测试所有API端点是否正常工作
5. **性能**: 监控首次加载时间和Core Web Vitals

## 📞 获取帮助

如果部署过程中遇到问题：
1. 检查构建日志
2. 验证环境变量
3. 测试本地生产构建
4. 查看Next.js官方文档

祝你的SkiHIve项目部署顺利！ 🎉