# CODEBUDDY.md This file provides guidance to CodeBuddy when working with code in this repository.

## 项目概述

这是一个 Figma 设计资源项目，主要用于存储和管理从 Figma 导出的设计资源和 HTML canvas 文件。项目使用 TDesign 设计转代码工作流进行开发。

## 项目结构

```
/
├── assets/CodeBubbyAssets/    # 设计资源文件
│   └── 1_6296/               # 按 Figma canvas ID 组织
│       ├── *.svg             # 231 个 SVG 图标/图形资源
│       └── *.png             # PNG 图片资源
├── .codebuddy/               # CodeBuddy 项目数据（非临时缓存）
│   └── figma/                # Figma 相关数据
│       └── 1_6296/
│           ├── figma.html    # Figma canvas HTML 导出文件
│           └── screenShot.png # 设计截图
```

## 工作流说明

### Figma 设计转代码
- 主要参考文件：`.codebuddy/figma/{canvas_id}/figma.html`（主要实现参考）
- 视觉验证：`.codebuddy/figma/{canvas_id}/screenShot.png`（外观验证）
- 资源路径：`assets/CodeBubbyAssets/{canvas_id}/`

### 开发规范
- **框架**：Vanilla HTML5 + CSS3 + JavaScript（除非另有说明）
- **布局**：CSS Grid 用于结构，Flexbox 用于对齐
- **响应式**：Mobile-first 渐进增强
  - 移动端：320px-768px
  - 平板：768px-1024px
  - 桌面：1024px+
- **浏览器支持**：Chrome 90+, Firefox 88+, Safari 14+

### 实现原则
1. **主要参考**：Canvas HTML 文件是实现蓝图
2. **视觉验证**：截图用于外观验证
3. **代码保真度**：保持现有结构和功能
4. **质量**：语义化 HTML，适当的可访问性支持

## 注意事项

- `.codebuddy` 文件夹存储项目相关数据，不是临时缓存，请勿删除
- 所有图片资源已预先保存在资源路径中，直接使用相对路径引用
- 使用 `clamp()`、viewport 单位实现流畅缩放
- 实现时保持 1920px 基准精度
