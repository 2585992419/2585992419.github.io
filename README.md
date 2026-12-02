# ROCKFISH 2026 AW Digital Lookbook

基于 `RF Lookbook-2026 AW-小红书版本 0930.pdf` 制作的响应式数字画册网站。

## 启动

```bash
npm install
npm start
```

打开 `http://localhost:4173`。

## 内容

- 沉浸式 Lookbook 首屏
- New Arrival 横向浏览区
- Classic 产品网格与色调筛选
- 16 个产品详情弹窗、尺码选择与收藏状态
- 移动端菜单与响应式排版
- PDF 页面转换的本地图片资产

## 主要文件

- `index.html` — 页面结构
- `styles.css` — 视觉与响应式样式
- `script.js` — 产品数据与交互
- `assets/pages/` — 从 Lookbook 提取的页面图片
- `verify-site.js` — Chrome 自动化验证脚本
