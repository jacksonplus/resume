# Resume Maker

在线简历制作 Web 应用，填写表单即可实时预览，支持一键导出 PDF。

## 功能

- **分模块编辑**：基本信息、工作经历、项目经历、教育背景、专业技能
- **实时预览**：左侧编辑，右侧 A4 比例实时渲染
- **两种模板**：经典（居中排版）、现代（侧边栏布局）
- **自动保存**：数据保存在浏览器 localStorage，刷新不丢失
- **导出 PDF**：一键下载 PDF 文件
- **示例数据**：点击「加载示例」快速体验

## 快速开始

```bash
npm install
npm run dev
```

浏览器访问 http://localhost:5173

## 构建部署

```bash
npm run build
npm run preview
```

构建产物在 `dist/` 目录，可部署到 Vercel、Netlify 等静态托管平台。

## 技术栈

- React 19 + TypeScript
- Vite 8
- html2pdf.js（PDF 导出）
