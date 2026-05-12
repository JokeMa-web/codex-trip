# 北京旅行攻略网站

一个使用 Vue 3 + Vite 实现的北京旅行攻略网站系统。项目通过本地 mock 数据展示首页、景点列表、行程推荐、美食推荐和实用信息等模块，采用 PC 浏览器优先设计，并兼容平板和手机端响应式浏览。

## 安装依赖

```bash
npm install
```

## 启动开发环境

```bash
npm run dev
```

## 构建项目

```bash
npm run build
```

## 技术说明

- 前端框架：Vue 3 + Vite
- 开发语言：JavaScript
- 数据来源：`src/mock/travelData.js`
- 页面切换：`App.vue` 中通过 `activeModule` 状态切换模块
- 样式方式：原生 CSS 与 Vue scoped CSS
