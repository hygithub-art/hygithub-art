# 塾苑游戏画廊

一个基于 Vite + React + TypeScript + Tailwind CSS 的精美前端展示应用。

## 📁 项目结构

```
shuyuan-gallery/
├── src/
│   ├── pages/           # 页面组件
│   │   ├── Welcome.tsx  # 欢迎页面
│   │   ├── Scene.tsx    # 场景页面
│   │   ├── Player.tsx   # 玩家页面
│   │   ├── Cards.tsx    # 卡牌页面
│   │   └── NFT.tsx      # NFT页面
│   ├── assets/
│   │   └── images/      # 图片资源
│   ├── App.tsx          # 主应用组件（路由配置）
│   ├── main.tsx         # 应用入口
│   └── index.css        # 全局样式
├── tailwind.config.js   # Tailwind 配置
└── package.json
```

## 🎨 页面流程

1. **欢迎页** (/) - 展示欢迎图片，点击"进入游戏"按钮开始
2. **场景页** (/scene) - 展示游戏场景
3. **玩家页** (/player) - 展示玩家角色
4. **卡牌页** (/cards) - 展示游戏卡牌
5. **NFT页** (/nft) - 展示两个NFT收藏品（喜乐和嗨盼达）

## 🚀 运行项目

```bash
cd shuyuan-gallery
npm install
npm run dev
```

然后在浏览器中打开 http://localhost:5173/

## ✨ 特性

- ✅ 响应式设计
- ✅ 流畅的页面过渡动画
- ✅ 渐变色背景
- ✅ 悬浮动画效果
- ✅ 优雅的按钮交互
- ✅ 图片阴影和卡片效果

## 🛠️ 技术栈

- **React 18** - UI框架
- **TypeScript** - 类型安全
- **Vite** - 快速构建工具
- **React Router** - 路由管理
- **Tailwind CSS** - 样式框架
- **自定义动画** - fadeIn, slideUp, float

## 📱 页面导航

每个页面都有前进/后退按钮，形成完整的浏览流程：
- 首页可进入场景
- 每个中间页面可以返回上一页或前进到下一页
- NFT页面可以返回卡牌页或直接回到首页
