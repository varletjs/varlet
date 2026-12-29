# LLMs Docs

### Intro

Varlet provides plain-text and Markdown documentation following the [llms.txt](https://llmstxt.org) specification so large language models and AI coding tools can read and retrieve component docs directly.

### Available URLs

| File | URL | Description |
| --- | --- | --- |
| Root index (English) | `https://varletjs.org/llms.txt` | Identical to `/llms/en-US/llms.txt` |
| English index | `https://varletjs.org/llms/en-US/llms.txt` | All English Markdown documentation links grouped by menu |
| Chinese index | `https://varletjs.org/llms/zh-CN/llms.txt` | All Chinese Markdown documentation links grouped by menu |
| Root full bundle (English) | `https://varletjs.org/llms/llms-full.txt` | Identical to `/llms/en-US/llms-full.txt` |
| English full bundle | `https://varletjs.org/llms/en-US/llms-full.txt` | All English documentation pages concatenated in index order |
| Chinese full bundle | `https://varletjs.org/llms/zh-CN/llms-full.txt` | All Chinese documentation pages concatenated in index order |
| Single page Markdown | `https://varletjs.org/llms/en-US/<doc>.md` / `/llms/zh-CN/<doc>.md` | Raw Markdown of a documentation page, e.g. `https://varletjs.org/llms/en-US/button.md` |

### Using with AI Chat Tools

In tools that support URL fetching or document uploads (such as ChatGPT, Claude, or Gemini), you can share the index URL or specific component Markdown URLs directly:

```text
// playground-ignore
Read https://varletjs.org/llms.txt to inspect the Varlet documentation index,
then fetch the relevant component Markdown pages (e.g. https://varletjs.org/llms/en-US/button.md)
before generating component code.
```

### Using with AI IDEs / Agents

#### Cursor

You can add `https://varletjs.org/llms.txt` (or `https://varletjs.org/llms/zh-CN/llms.txt`) as a documentation source to reference Varlet documentation inside chat.

#### Project Rules

You can also list the documentation URLs in `AGENTS.md`, `CLAUDE.md`, or `.cursor/rules` so agents prefer the Markdown endpoints when looking up Varlet component APIs:

```markdown
// playground-ignore
When working with Varlet UI, consult the official Markdown docs:
- Index: https://varletjs.org/llms.txt
- Single page: https://varletjs.org/llms/en-US/<component>.md
- Full bundle: https://varletjs.org/llms/llms-full.txt
```
