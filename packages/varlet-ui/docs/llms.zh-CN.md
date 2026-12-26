# LLMs 文档

### 介绍

Varlet 遵循 [llms.txt](https://llmstxt.org) 规范提供面向大语言模型和 AI 编程工具的纯文本与 Markdown 文档，方便 Agent 直接读取和检索组件用法。

### 可用地址

| 文件 | 地址 | 说明 |
| --- | --- | --- |
| 根索引（英文） | `https://varletjs.org/llms.txt` | 与 `/llms/en-US/llms.txt` 内容一致 |
| 中文索引 | `https://varletjs.org/llms/zh-CN/llms.txt` | 按文档菜单分组列出所有中文 Markdown 页面链接 |
| 英文索引 | `https://varletjs.org/llms/en-US/llms.txt` | 按文档菜单分组列出所有英文 Markdown 页面链接 |
| 全量合集（英文） | `https://varletjs.org/llms/llms-full.txt` | 与 `/llms/en-US/llms-full.txt` 内容一致 |
| 中文全量合集 | `https://varletjs.org/llms/zh-CN/llms-full.txt` | 按索引顺序拼接全部中文文档页面 |
| 英文全量合集 | `https://varletjs.org/llms/en-US/llms-full.txt` | 按索引顺序拼接全部英文文档页面 |
| 单页 Markdown | `https://varletjs.org/llms/zh-CN/<doc>.md` / `/llms/en-US/<doc>.md` | 对应文档页的 Markdown 原文，例如 `https://varletjs.org/llms/zh-CN/button.md` |

### 在 AI 对话工具中使用

在 ChatGPT、Claude、Gemini 等支持联网抓取或上传文档的工具中，可以直接提供索引或具体组件页面的链接：

```text
// playground-ignore
请先阅读 https://varletjs.org/llms/zh-CN/llms.txt 了解 Varlet 文档目录，
再按需读取对应组件的 Markdown 页面（例如 https://varletjs.org/llms/zh-CN/button.md），
帮我编写组件代码。
```

### 在 AI IDE / Agent 中使用

#### Cursor

可将 `https://varletjs.org/llms/zh-CN/llms.txt` 或 `https://varletjs.org/llms.txt` 作为文档源添加，方便在对话中引用 Varlet 文档。

#### 项目规则文件

也可以在项目的 `AGENTS.md`、`CLAUDE.md` 或 `.cursor/rules` 中写入文档入口，引导 Agent 在需要查询 Varlet 组件 API 时优先读取 Markdown 版本：

```markdown
// playground-ignore
使用 Varlet UI 时，请通过以下地址查阅最新文档：
- 文档索引：https://varletjs.org/llms/zh-CN/llms.txt
- 单页文档：https://varletjs.org/llms/zh-CN/<component>.md
- 全量文档：https://varletjs.org/llms/zh-CN/llms-full.txt
```
