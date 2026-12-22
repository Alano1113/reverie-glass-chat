# Reverie Glass Chat
<div>
<img src="jacaranda.png.PNG" width="300" />
<img src="bar.png.PNG" width="300" />
<img src="study.png.PNG" width="300" />
</div>
一个梦幻回廊风格的个人 AI 对话前端：三套 Three.js 场景、液态玻璃界面、语音/附件、工作区、MCP、世界日刊、模型配置与独立功能页面。

## 本地运行

```bash
npm install
npm run dev
```

页面入口：

- `/`：开屏与梦幻回廊首页
- `/legacy/index.html`：三景首页
- `/legacy/chat.html`：对话页
- `/legacy/workspace.html`：工作区
- `/legacy/mcp.html`：MCP 外部工具
- `/legacy/daily.html`：世界日刊
- `/legacy/models.html`：模型与参数

## 注意

这是个人实验项目。API Key、Bearer Token、聊天记录、IndexedDB 图片和语音都保存在浏览器本地，不应提交到 GitHub。MCP 凭据只在页面内存中使用，不要放入 URL。

`public/legacy/jacaranda.png`、图标、开屏视频等较大的二进制素材请从项目发布包中保留；如果通过 GitHub 网页/API 上传，请使用 Git LFS 或 Release Asset。

## 功能

- OpenAI 兼容 Chat Completions 接口
- 三套日系动画渲染场景：蓝花楹露台、星夜酒廊、静谧书窗
- 长按消息修改正文；在选中消息后插入你/TA消息并自定义时间
- 对话索引、对话改名、备忘录和工作区
- MCP Streamable HTTP 连接、工具目录、逐次调用确认
- 每日三条国际新闻订阅与本地日期缓存
- 四个独立页面，不必先进入聊天页

## 许可

个人项目，暂未指定开源许可证。公开浏览不等于授予再分发许可。
