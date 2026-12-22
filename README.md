# Reverie Glass Chat

<div>
<img src="jacaranda.png.PNG" width="300" />
<img src="bar.png.PNG" width="300" />
<img src="study.png.PNG" width="300" />
</div>

> A dreamy immersive personal AI frontend powered by Three.js.
> Built with 3 real-time rendered scenes, liquid-glass UI, voice & file attachment, workspace, MCP tools, daily news panel and model configuration.

**中文简介：**
梦幻回廊风格个人AI对话前端，搭载三套Three.js实时渲染场景、液态玻璃UI界面，集成语音、文件附件、独立工作区、MCP工具服务、世界日刊与模型配置面板。

## 🚀 Local Run｜本地运行
```bash
npm install
npm run dev
```

## 🎯 Project Goal｜项目目标

This project aims to build a privacy-first, visually immersive, fully browser-native AI client.
It combines modern 3D interactive UI and the latest MCP tool protocol to provide a clean, safe, and customizable local AI conversation experience for individual developers and AI enthusiasts.

中文：本项目旨在打造隐私优先、沉浸式视觉、纯浏览器本地运行的个人AI客户端。结合现代化3D交互界面与最新MCP工具协议，为个人开发者与AI爱好者提供干净、安全、高度可定制的本地对话体验。

## Page Routes｜页面入口

• /: Homepage

• /legacy/index.html: Scene selector

• /legacy/chat.html: Chat page

• /legacy/workspace.html: Workspace

• /legacy/mcp.html: MCP tools

• /legacy/daily.html: Daily news

• /legacy/models.html: Model settings

中文：

• /：开屏与梦幻回廊首页

• /legacy/index.html：三景首页

• /legacy/chat.html：对话页

• /legacy/workspace.html：工作区

• /legacy/mcp.html：MCP 外部工具

• /legacy/daily.html：世界日刊

• /legacy/models.html：模型与参数
## ✨ Features｜功能特性

• Compatible with OpenAI Chat Completions API

• Three anime-style real-time 3D scenes: Jacaranda Terrace, Night Bar, Quiet Study Room

• Edit messages on long press; insert messages with custom timestamps

• Conversation index, rename, memo & independent workspace

• Support MCP Streamable HTTP protocol: enables LLMs to connect external tools, access extended resources, and complete automated workflows safely

• Daily international news subscription with local cache

• Multiple standalone pages, no need to enter chat first

中文：

• 兼容 OpenAI Chat Completions 接口，可对接各类符合规范的大模型

• 三套日系动画质感实时场景：蓝花楹露台、星夜酒廊、静谧书窗

• 长按消息编辑内容；支持选中文本插入对话消息，可自定义时间戳

• 对话索引、对话重命名、备忘录与独立工作区

• 原生支持MCP流式HTTP协议：让大模型安全连接外部工具、拓展能力边界、完成自动化工作流

• 每日国际新闻订阅，本地缓存日期数据

• 多独立页面设计，无需先进聊天页即可访问各模块

## ⚠️ Notes｜注意事项

This is a personal experimental project. API keys, tokens, chat history, images and audio are stored locally in browser. Do NOT commit secrets to GitHub.
MCP credentials only exist in page memory; never put them in public URLs.
中文：
本项目为个人实验项目。API Key、Bearer Token、聊天记录、IndexedDB存储的图片与语音全部保存在浏览器本地，请勿将密钥提交至GitHub。
MCP凭据仅在页面内存临时使用，禁止写入公开URL。
Large binary assets such as icons and videos should be bundled in release packages. Use Git LFS or Release Assets for uploading.

中文：public/legacy/jacaranda.png、图标、开屏视频等大型二进制素材随项目发布包分发；若通过GitHub网页/API上传这类资源，请使用 Git LFS 或 Release Asset。

## 📜 License｜许可

Copyright © 2026 All rights reserved.

This project is for demonstration only. All rights reserved.
No copying, modification, redistribution or commercial use is permitted without prior written permission from the author.

中文：
本项目仅作为个人作品展示，保留全部著作权。未经作者书面许可，禁止复制、修改、分发、二次分发及任何商业使用，仅允许在线浏览。
