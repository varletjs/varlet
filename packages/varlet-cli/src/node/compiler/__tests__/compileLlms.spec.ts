import { mkdtempSync, readdirSync, readFileSync, statSync, utimesSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import fse from 'fs-extra'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vite-plus/test'

const { ensureDirSync, outputFileSync, pathExistsSync, removeSync } = fse

let originalCwd = ''
let tempDir = ''

function writeProjectFile(relativePath: string, content: string) {
  outputFileSync(join(tempDir, relativePath), content)
}

function readProjectFile(relativePath: string) {
  return readFileSync(join(tempDir, relativePath), 'utf-8')
}

function projectFileExists(relativePath: string) {
  return pathExistsSync(join(tempDir, relativePath))
}

function writeConfig(config: Record<string, unknown>, bumpMtime = false) {
  const configPath = join(tempDir, 'varlet.config.mjs')
  const prevMtime = pathExistsSync(configPath) ? statSync(configPath).mtimeMs : 0
  outputFileSync(configPath, `export default ${JSON.stringify(config, null, 2)}\n`)
  if (bumpMtime) {
    const next = new Date(Math.max(Date.now(), prevMtime) + 2000)
    utimesSync(configPath, next, next)
  }
}

async function runCompileLlms(draftMode = false) {
  vi.resetModules()
  const { compileLlms } = await import('../compileLlms.js')
  await compileLlms(draftMode)
}

function loadHelpers() {
  vi.resetModules()
  return import('../compileLlms.js')
}

describe('compileLlms helpers', () => {
  test('rewriteLinks handles all source formats, anchors, code fences, inline code, external URLs, and CRLF', async () => {
    const { rewriteLinks } = await loadHelpers()
    const available = new Set(['zh-CN/button', 'zh-CN/style-provider', 'zh-CN/tab', 'en-US/button'])
    const input = [
      'See [Style](#/zh-CN/style-provider) and [Btn](#/zh-CN/button#shu3xing4).',
      'Also [Root](/#/zh-CN/button#top) and [Abs](https://varletjs.org/#/en-US/button#Props).',
      'Inline code `[Code](#/zh-CN/button)` and `` `[Double](#/zh-CN/button)` `` stay untouched.',
      'Link with inline code [`StyleProvider` 组件](#/zh-CN/style-provider) is rewritten.',
      'Non-doc route [Index](/#/zh-CN/index#hero) becomes absolute.',
      'External domain [Ext](https://example.com/#/zh-CN/button) stays untouched.',
      '```html',
      '<var-link href="https://varletjs.org/#/zh-CN/button">code</var-link>',
      '<a href="#/zh-CN/style-provider">hash</a>',
      '```',
      '~~~md',
      '[Tilde](#/zh-CN/button)',
      '~~~',
      'After fence [Button](#/zh-CN/button).',
      'Prefix subpaths [Sub](#/zh-CN/tabs/x), [RootSub](/#/zh-CN/tabs/x), [AbsSub](https://varletjs.org/#/zh-CN/tabs/x) stay untouched.',
    ].join('\r\n')

    const output = rewriteLinks(input, 'https://varletjs.org/', available, ['zh-CN', 'en-US'])
    const lines = output.split('\r\n')

    expect(output.includes('\r\n')).toBe(true)
    expect(lines[0]).toBe(
      'See [Style](https://varletjs.org/llms/zh-CN/style-provider.md) and [Btn](https://varletjs.org/llms/zh-CN/button.md).',
    )
    expect(lines[1]).toBe(
      'Also [Root](https://varletjs.org/llms/zh-CN/button.md) and [Abs](https://varletjs.org/llms/en-US/button.md).',
    )
    expect(lines[2]).toBe('Inline code `[Code](#/zh-CN/button)` and `` `[Double](#/zh-CN/button)` `` stay untouched.')
    expect(lines[3]).toBe(
      'Link with inline code [`StyleProvider` 组件](https://varletjs.org/llms/zh-CN/style-provider.md) is rewritten.',
    )
    expect(lines[4]).toBe('Non-doc route [Index](https://varletjs.org/#/zh-CN/index#hero) becomes absolute.')
    expect(lines[5]).toBe('External domain [Ext](https://example.com/#/zh-CN/button) stays untouched.')
    expect(lines[7]).toBe('<var-link href="https://varletjs.org/#/zh-CN/button">code</var-link>')
    expect(lines[8]).toBe('<a href="#/zh-CN/style-provider">hash</a>')
    expect(lines[11]).toBe('[Tilde](#/zh-CN/button)')
    expect(lines[13]).toBe('After fence [Button](https://varletjs.org/llms/zh-CN/button.md).')
    expect(lines[14]).toBe(
      'Prefix subpaths [Sub](#/zh-CN/tabs/x), [RootSub](/#/zh-CN/tabs/x), [AbsSub](https://varletjs.org/#/zh-CN/tabs/x) stay untouched.',
    )
  })

  test('stripPlaygroundIgnore removes all 4 marker forms once per fenced code block and preserves non-markers', async () => {
    const { stripPlaygroundIgnore } = await loadHelpers()
    const input = [
      '// playground-ignore',
      '# playground-ignore',
      '<!-- playground-ignore -->',
      '/* playground-ignore */',
      '```js',
      '// playground-ignore',
      '  // playground-ignore  ',
      "console.log('// playground-ignore')",
      '// playground-ignore extra',
      '```',
      '```shell',
      '# playground-ignore',
      'pnpm add @varlet/ui',
      '```',
      '```html',
      '<!-- playground-ignore -->',
      '<div>ok</div>',
      '```',
      '```css',
      '/* playground-ignore */',
      '.a { color: red; }',
      '```',
      '```js',
      '// playground-ignore',
      'const b = 1',
      '```',
    ].join('\n')

    const output = stripPlaygroundIgnore(input)
    expect(output).toBe(
      [
        '// playground-ignore',
        '# playground-ignore',
        '<!-- playground-ignore -->',
        '/* playground-ignore */',
        '```js',
        '  // playground-ignore  ',
        "console.log('// playground-ignore')",
        '// playground-ignore extra',
        '```',
        '```shell',
        'pnpm add @varlet/ui',
        '```',
        '```html',
        '<div>ok</div>',
        '```',
        '```css',
        '.a { color: red; }',
        '```',
        '```js',
        'const b = 1',
        '```',
      ].join('\n'),
    )

    const crlfInput = ['```js', '// playground-ignore', 'const x = 1', '```'].join('\r\n')
    expect(stripPlaygroundIgnore(crlfInput)).toBe(['```js', 'const x = 1', '```'].join('\r\n'))
  })

  test('extractDescription handles intro sections, inline markdown, snake_case, code blocks, and fallbacks', async () => {
    const { extractDescription, extractFirstH1 } = await loadHelpers()

    const zhDoc = [
      '# 按钮',
      '',
      '## 介绍',
      '',
      '```html',
      '<ignored />',
      '```',
      '',
      '用于触发 `snake_case` **操作** 的 [组件](#/zh-CN/button)。第二句话不应出现。',
    ].join('\n')
    expect(extractDescription(zhDoc, 'zh-CN')).toBe('用于触发 snake_case 操作 的 组件。')

    const enDoc = [
      '# Button',
      '',
      '### Introduction',
      '',
      'Button component with `my_var_name`',
      'and *emphasis* support. Second sentence.',
    ].join('\n')
    expect(extractDescription(enDoc, 'en-US')).toBe('Button component with my_var_name and emphasis support.')

    const noSentenceEnd = ['# Code', '', '### Intro', '', 'Code block component'].join('\n')
    expect(extractDescription(noSentenceEnd, 'en-US')).toBe('Code block component')

    const noIntro = ['# Title', '', '### Props', '', 'Something else.'].join('\n')
    expect(extractDescription(noIntro, 'en-US')).toBeUndefined()

    const h1InCode = ['```shell', '# npm install', '```', '', '## API'].join('\n')
    expect(extractFirstH1(h1InCode)).toBeUndefined()

    const realH1 = ['```shell', '# npm comment', '```', '', '# Real `Title` #'].join('\n')
    expect(extractFirstH1(realH1)).toBe('Real Title')
  })
})

describe('compileLlms integration', () => {
  beforeEach(() => {
    originalCwd = process.cwd()
    tempDir = mkdtempSync(join(tmpdir(), 'varlet-llms-test-'))
    ensureDirSync(join(tempDir, 'src'))
    ensureDirSync(join(tempDir, 'docs'))
    process.chdir(tempDir)
  })

  afterEach(() => {
    process.chdir(originalCwd)
    removeSync(tempDir)
    vi.resetModules()
  })

  test('A1/R1: does not create or delete any files when llms.enable is false or omitted', async () => {
    writeConfig({ name: 'TestUI', llms: { enable: false, baseUrl: 'https://example.com' } })
    writeProjectFile('src/button/docs/zh-CN.md', '# 按钮\n')
    writeProjectFile('public/llms.txt', 'keep-root')
    writeProjectFile('public/llms/zh-CN/old.md', 'keep-old')
    writeProjectFile('public/logo.svg', '<svg />')

    await runCompileLlms(false)

    expect(readProjectFile('public/llms.txt')).toBe('keep-root')
    expect(readProjectFile('public/llms/zh-CN/old.md')).toBe('keep-old')
    expect(readProjectFile('public/logo.svg')).toBe('<svg />')
    expect(projectFileExists('public/llms/zh-CN/button.md')).toBe(false)
  })

  test('A2/R2: throws when llms.enable is true and baseUrl is missing or empty', async () => {
    for (const badBaseUrl of [undefined, '', '   ', '/']) {
      writeConfig({ name: 'TestUI', llms: { enable: true, baseUrl: badBaseUrl } }, true)
      await expect(runCompileLlms(false)).rejects.toThrow(/baseUrl/)
    }
  })

  test('A3/A4/A5/A6: generates per-page markdown, indexes, full bundles, and respects menu/other/draft rules', async () => {
    writeConfig({
      name: 'TestUI',
      seo: { description: 'SEO summary fallback.' },
      pc: {
        indexPage: {
          description: {
            'zh-CN': '中文首页简介。',
            'en-US': '',
          },
        },
        menu: [
          { text: { 'zh-CN': '空分组', 'en-US': 'Empty Group' }, type: 1 },
          { text: { 'zh-CN': '指南', 'en-US': 'Guide' }, type: 1 },
          { text: { 'zh-CN': '快速开始', 'en-US': 'Quick Start' }, doc: 'quickstart', type: 3 },
          { text: { 'zh-CN': '缺失页', 'en-US': 'Missing Page' }, doc: 'non-existent', type: 3 },
          { text: { 'zh-CN': '组件', 'en-US': 'Components' }, type: 1 },
          { text: { 'zh-CN': 'Button 按钮', 'en-US': 'Button' }, doc: 'button', type: 2 },
        ],
      },
      llms: {
        enable: true,
        baseUrl: 'https://example.com/',
        descriptions: {
          button: {
            'zh-CN': '自定义按钮描述。',
          },
        },
      },
    })

    writeProjectFile(
      'docs/quickstart.zh-CN.md',
      '# 快速开始\n\n### 介绍\n\n快速入门。参见 [按钮](#/zh-CN/button)。\n\n```shell\n# playground-ignore\npnpm add @varlet/ui\n```\n',
    )
    writeProjectFile(
      'docs/quickstart.en-US.md',
      '# Quick Start\n\n### Intro\n\nQuick guide. See [Button](#/en-US/button).\n',
    )
    writeProjectFile(
      'src/button/docs/zh-CN.md',
      '# 按钮\n\n### 介绍\n\n默认按钮描述。\n\n详见 [首页](/#/zh-CN/index#top)。\n',
    )
    writeProjectFile('src/button/docs/zh-CN.draft.md', '# 按钮草稿\n\n### 介绍\n\n草稿描述。\n')
    writeProjectFile('src/button/docs/en-US.md', '# Button\n\n### Intro\n\nButton component for actions.\n')
    writeProjectFile('src/zebra/docs/zh-CN.md', '# 斑马\n')
    writeProjectFile('src/zebra/docs/en-US.md', '## API\n')
    writeProjectFile('src/alpha/docs/zh-CN.md', '## API\n')
    writeProjectFile('src/alpha/docs/en-US.md', '# Alpha\n')

    await runCompileLlms(false)

    // A3: exact file count per lang (4 pages)
    for (const lang of ['zh-CN', 'en-US']) {
      const mdFiles = readdirSync(join(tempDir, 'public/llms', lang))
        .filter((file) => file.endsWith('.md'))
        .sort()
      expect(mdFiles).toEqual(['alpha.md', 'button.md', 'quickstart.md', 'zebra.md'])
    }
    expect(readProjectFile('public/llms/zh-CN/button.md')).toContain('默认按钮描述。')
    expect(readProjectFile('public/llms/zh-CN/button.md')).not.toMatch(/^Source: /)
    expect(readProjectFile('public/llms/zh-CN/button.md')).toContain('https://example.com/#/zh-CN/index#top')
    expect(readProjectFile('public/llms/zh-CN/quickstart.md')).toContain('https://example.com/llms/zh-CN/button.md')
    expect(readProjectFile('public/llms/zh-CN/quickstart.md')).not.toContain('# playground-ignore')

    // A6: root index and llms/llms-full.txt match en-US byte-for-byte
    const rootIndex = readFileSync(join(tempDir, 'public/llms.txt'))
    const enIndex = readFileSync(join(tempDir, 'public/llms/en-US/llms.txt'))
    expect(rootIndex.equals(enIndex)).toBe(true)

    const rootFull = readFileSync(join(tempDir, 'public/llms/llms-full.txt'))
    const enFull = readFileSync(join(tempDir, 'public/llms/en-US/llms-full.txt'))
    expect(rootFull.equals(enFull)).toBe(true)
    expect(projectFileExists('public/llms-full.txt')).toBe(false)

    // A5: verify structure, ordering, descriptions, and link validity
    const zhIndexText = readProjectFile('public/llms/zh-CN/llms.txt')
    expect(zhIndexText).toContain('# TestUI\n\n> 中文首页简介。')
    expect(zhIndexText).toContain(
      '下列链接均为文档页面的 Markdown 版本。English: https://example.com/llms/en-US/llms.txt',
    )
    expect(zhIndexText).not.toContain('空分组')
    expect(zhIndexText).not.toContain('缺失页')
    expect(zhIndexText).toContain('- [Button 按钮](https://example.com/llms/zh-CN/button.md): 自定义按钮描述。')
    expect(zhIndexText).toContain(
      '## 其他\n\n- [alpha](https://example.com/llms/zh-CN/alpha.md)\n- [斑马](https://example.com/llms/zh-CN/zebra.md)',
    )
    expect(zhIndexText).toContain('## Optional\n\n- [所有页面合集](https://example.com/llms/zh-CN/llms-full.txt)')

    const enIndexText = readProjectFile('public/llms/en-US/llms.txt')
    expect(enIndexText).toContain('# TestUI\n\n> SEO summary fallback.')
    expect(enIndexText).toContain(
      'Each link below is the Markdown version of a documentation page. 中文: https://example.com/llms/zh-CN/llms.txt',
    )
    expect(enIndexText).toContain(
      '## Other\n\n- [Alpha](https://example.com/llms/en-US/alpha.md)\n- [zebra](https://example.com/llms/en-US/zebra.md)',
    )
    expect(enIndexText).toContain('## Optional\n\n- [All pages](https://example.com/llms/en-US/llms-full.txt)')

    for (const indexText of [zhIndexText, enIndexText]) {
      const urls = [...indexText.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1])
      expect(urls.length).toBeGreaterThan(0)
      for (const url of urls) {
        expect(url.startsWith('https://example.com/llms/')).toBe(true)
        const rel = url.slice('https://example.com/'.length)
        expect(projectFileExists(join('public', rel))).toBe(true)
      }
    }

    // Verify llms-full.txt order matches index order with Source headers and separator
    const zhFullText = readProjectFile('public/llms/zh-CN/llms-full.txt')
    expect(zhFullText).toBe(
      ['quickstart', 'button', 'alpha', 'zebra']
        .map(
          (doc) =>
            `Source: https://example.com/llms/zh-CN/${doc}.md\n\n${readProjectFile(`public/llms/zh-CN/${doc}.md`)}`,
        )
        .join('\n\n---\n\n'),
    )

    // Draft mode prefers *.draft.md
    await runCompileLlms(true)
    expect(readProjectFile('public/llms/zh-CN/button.md')).toContain('# 按钮草稿')
    expect(readProjectFile('public/llms/zh-CN/llms.txt')).toContain('自定义按钮描述。')
  })

  test('R5/R6: falls back to single language root and respects full: false', async () => {
    writeConfig({
      name: 'SoloUI',
      defaultLanguage: 'zh-CN',
      seo: { description: '' },
      pc: {
        indexPage: {
          description: {
            'zh-CN': '',
          },
        },
      },
      llms: {
        enable: true,
        baseUrl: 'https://solo.example.com',
        full: true,
      },
    })
    writeProjectFile('docs/guide.zh-CN.md', '# 指南\n')

    await runCompileLlms(false)
    expect(readProjectFile('public/llms.txt')).toBe(readProjectFile('public/llms/zh-CN/llms.txt'))
    expect(readProjectFile('public/llms.txt')).not.toContain('English:')
    expect(readProjectFile('public/llms.txt')).not.toContain('> ')
    expect(projectFileExists('public/llms/llms-full.txt')).toBe(true)
    expect(projectFileExists('public/llms/zh-CN/llms-full.txt')).toBe(true)

    writeConfig(
      {
        name: 'SoloUI',
        defaultLanguage: 'zh-CN',
        llms: {
          enable: true,
          baseUrl: 'https://solo.example.com',
          full: false,
        },
      },
      true,
    )
    await runCompileLlms(false)
    expect(readProjectFile('public/llms/zh-CN/llms.txt')).not.toContain('## Optional')
    expect(projectFileExists('public/llms/llms-full.txt')).toBe(false)
    expect(projectFileExists('public/llms/zh-CN/llms-full.txt')).toBe(false)
  })

  test('A7/A8/R11/R12: cleans stale generated files without touching unrelated assets and preserves unchanged mtimes', async () => {
    writeConfig({
      name: 'CleanUI',
      llms: {
        enable: true,
        baseUrl: 'https://clean.example.com',
      },
    })
    writeProjectFile('src/button/docs/zh-CN.md', '# 按钮\n')
    writeProjectFile('src/button/docs/en-US.md', '# Button\n')
    writeProjectFile('src/card/docs/zh-CN.md', '# 卡片\n')
    writeProjectFile('public/logo.svg', '<svg />')
    writeProjectFile('public/icons/a.png', 'png')
    writeProjectFile('public/zh-CN/manual.md', 'manual zh')
    writeProjectFile('public/en-US/manual.md', 'manual en')

    await runCompileLlms(false)

    // Initially root uses en-US
    expect(readProjectFile('public/llms.txt')).toBe(readProjectFile('public/llms/en-US/llms.txt'))
    expect(readProjectFile('public/llms/llms-full.txt')).toBe(readProjectFile('public/llms/en-US/llms-full.txt'))

    // A8: unchanged rerun keeps mtime intact
    const buttonOut = join(tempDir, 'public/llms/zh-CN/button.md')
    const indexOut = join(tempDir, 'public/llms/zh-CN/llms.txt')
    const past = new Date(Date.now() - 60_000)
    utimesSync(buttonOut, past, past)
    utimesSync(indexOut, past, past)
    const beforeButtonMtime = statSync(buttonOut).mtimeMs
    const beforeIndexMtime = statSync(indexOut).mtimeMs

    await runCompileLlms(false)
    expect(statSync(buttonOut).mtimeMs).toBe(beforeButtonMtime)
    expect(statSync(indexOut).mtimeMs).toBe(beforeIndexMtime)

    // A7: deleting a source doc removes only its stale output
    removeSync(join(tempDir, 'src/card/docs/zh-CN.md'))
    await runCompileLlms(false)

    expect(projectFileExists('public/llms/zh-CN/card.md')).toBe(false)
    expect(projectFileExists('public/llms/zh-CN/button.md')).toBe(true)
    expect(readProjectFile('public/llms/zh-CN/llms.txt')).not.toContain('card.md')
    expect(readProjectFile('public/llms/zh-CN/llms-full.txt')).not.toContain('# 卡片')
    expect(readProjectFile('public/zh-CN/manual.md')).toBe('manual zh')
    expect(readProjectFile('public/en-US/manual.md')).toBe('manual en')

    // A7: deleting all en-US docs cleans en-US dir/outputs and switches root to zh-CN
    removeSync(join(tempDir, 'src/button/docs/en-US.md'))
    await runCompileLlms(false)

    expect(projectFileExists('public/llms/en-US')).toBe(false)
    expect(readProjectFile('public/llms/zh-CN/llms.txt')).not.toContain('English:')
    expect(readProjectFile('public/llms.txt')).toBe(readProjectFile('public/llms/zh-CN/llms.txt'))
    expect(readProjectFile('public/llms/llms-full.txt')).toBe(readProjectFile('public/llms/zh-CN/llms-full.txt'))
    expect(readProjectFile('public/en-US/manual.md')).toBe('manual en')

    // A7: deleting all remaining docs cleans public/llms.txt and public/llms while preserving unrelated assets
    removeSync(join(tempDir, 'src/button/docs/zh-CN.md'))
    await runCompileLlms(false)

    expect(projectFileExists('public/llms')).toBe(false)
    expect(projectFileExists('public/llms.txt')).toBe(false)
    expect(projectFileExists('public/logo.svg')).toBe(true)
    expect(projectFileExists('public/icons/a.png')).toBe(true)
    expect(readProjectFile('public/zh-CN/manual.md')).toBe('manual zh')
    expect(readProjectFile('public/en-US/manual.md')).toBe('manual en')
  })
})
