import { resolve } from 'path'
import { slash } from '@varlet/shared'
import fse from 'fs-extra'
import { getVarletConfig } from '../config/varlet.config.js'
import { SITE_PUBLIC_PATH } from '../shared/constant.js'
import { outputFileSyncOnChange } from '../shared/fsUtils.js'
import { COMPONENT_DOCS_RE, findComponentDocs, findRootDocs, ROOT_DOCS_RE } from './docs.js'

const { pathExistsSync, readdirSync, readFileSync, removeSync, statSync } = fse

interface LlmsPage {
  doc: string
  lang: string
  source: string
  rawContent: string
  content: string
}

interface LlmsMenuItem {
  page: LlmsPage
  title: string
}

interface LlmsMenuGroup {
  title: string
  items: LlmsMenuItem[]
}

const LLMS_DIR_NAME = 'llms'
const FENCE_OPEN_RE = /^\s*(`{3,}|~{3,})/
const HEADING_RE = /^(#{1,6})\s+(.+?)\s*$/
const TRAILING_HASHES_RE = /\s+#+\s*$/
const SENTENCE_END_RE = /。|\.(?=\s|$)/
const PLAYGROUND_IGNORE_MARKERS = new Set([
  '// playground-ignore',
  '# playground-ignore',
  '<!-- playground-ignore -->',
  '/* playground-ignore */',
])

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function getClosingFenceRe(fenceChar: string, fenceLen: number): RegExp {
  return new RegExp(`^\\s*${escapeRegExp(fenceChar)}{${fenceLen},}\\s*$`)
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/(?<!\w)__(.+?)__(?!\w)/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

function rewriteLineOutsideInlineCode(line: string, linkRe: RegExp, replacer: (...args: string[]) => string): string {
  let result = ''
  let i = 0

  while (i < line.length) {
    if (line[i] === '`') {
      let tickEnd = i
      while (tickEnd < line.length && line[tickEnd] === '`') {
        tickEnd++
      }
      const tickLen = tickEnd - i
      const ticks = line.slice(i, tickEnd)
      let searchFrom = tickEnd
      let closeIdx = -1

      while (searchFrom < line.length) {
        const candidate = line.indexOf(ticks, searchFrom)
        if (candidate === -1) {
          break
        }
        const beforeOk = candidate === 0 || line[candidate - 1] !== '`'
        const afterOk = candidate + tickLen >= line.length || line[candidate + tickLen] !== '`'
        if (beforeOk && afterOk) {
          closeIdx = candidate
          break
        }
        searchFrom = candidate + 1
      }

      if (closeIdx !== -1) {
        result += line.slice(i, closeIdx + tickLen)
        i = closeIdx + tickLen
        continue
      }

      result += ticks
      i = tickEnd
      continue
    }

    const nextTick = line.indexOf('`', i)
    const segmentEnd = nextTick === -1 ? line.length : nextTick
    const segment = line.slice(i, segmentEnd)
    linkRe.lastIndex = 0
    result += segment.replace(linkRe, replacer)
    i = segmentEnd
  }

  return result
}

export function stripPlaygroundIgnore(content: string): string {
  const parts = content.split(/(\r?\n)/)
  const result: string[] = []
  let inCode = false
  let closingFenceRe: RegExp | null = null
  const removedMarkers = new Set<string>()

  for (let i = 0; i < parts.length; i += 2) {
    const line = parts[i]
    const sep = parts[i + 1] ?? ''

    if (inCode) {
      if (closingFenceRe?.test(line)) {
        inCode = false
        closingFenceRe = null
        result.push(line, sep)
        continue
      }

      const trimmed = line.trim()
      if (PLAYGROUND_IGNORE_MARKERS.has(trimmed) && !removedMarkers.has(trimmed)) {
        removedMarkers.add(trimmed)
        continue
      }

      result.push(line, sep)
      continue
    }

    const fenceMatch = line.match(FENCE_OPEN_RE)
    if (fenceMatch) {
      const fence = fenceMatch[1]
      inCode = true
      closingFenceRe = getClosingFenceRe(fence[0], fence.length)
      removedMarkers.clear()
    }

    result.push(line, sep)
  }

  return result.join('')
}

export function rewriteLinks(content: string, baseUrl: string, availablePages: Set<string>, langs: string[]): string {
  const normalizedBaseUrl = baseUrl.trim().replace(/\/+$/, '')
  const escapedBaseUrl = escapeRegExp(normalizedBaseUrl)
  const langPattern = Array.from(new Set(['zh-CN', 'en-US', ...langs]))
    .map(escapeRegExp)
    .join('|')
  const linkRe = new RegExp(
    `(?:${escapedBaseUrl}\\/?|(?<![\\w.:/-])\\/?)#\\/(${langPattern})\\/([-\\w]+)(?![-\\w/])(#[^\\s)"'>\\]\`]*)?`,
    'g',
  )

  const replacer = (_match: string, lang: string, doc: string, anchor?: string) => {
    if (availablePages.has(`${lang}/${doc}`)) {
      return `${normalizedBaseUrl}/${LLMS_DIR_NAME}/${lang}/${doc}.md`
    }

    return `${normalizedBaseUrl}/#/${lang}/${doc}${anchor ?? ''}`
  }

  const parts = content.split(/(\r?\n)/)
  let inCode = false
  let closingFenceRe: RegExp | null = null

  for (let i = 0; i < parts.length; i += 2) {
    const line = parts[i]
    if (inCode) {
      if (closingFenceRe?.test(line)) {
        inCode = false
        closingFenceRe = null
      }
      continue
    }

    const fenceMatch = line.match(FENCE_OPEN_RE)
    if (fenceMatch) {
      const fence = fenceMatch[1]
      inCode = true
      closingFenceRe = getClosingFenceRe(fence[0], fence.length)
      continue
    }

    parts[i] = rewriteLineOutsideInlineCode(line, linkRe, replacer)
  }

  return parts.join('')
}

export function extractFirstH1(content: string): string | undefined {
  const lines = content.split(/\r?\n/)
  let inCode = false
  let closingFenceRe: RegExp | null = null

  for (const line of lines) {
    if (inCode) {
      if (closingFenceRe?.test(line)) {
        inCode = false
        closingFenceRe = null
      }
      continue
    }

    const fenceMatch = line.match(FENCE_OPEN_RE)
    if (fenceMatch) {
      const fence = fenceMatch[1]
      inCode = true
      closingFenceRe = getClosingFenceRe(fence[0], fence.length)
      continue
    }

    const headingMatch = line.match(HEADING_RE)
    if (headingMatch && headingMatch[1] === '#') {
      const title = stripInlineMarkdown(headingMatch[2].replace(TRAILING_HASHES_RE, '').trim())
      return title || undefined
    }
  }

  return undefined
}

export function extractDescription(content: string, lang: string): string | undefined {
  const lines = content.split(/\r?\n/)
  let inCode = false
  let closingFenceRe: RegExp | null = null
  let introLineIdx = -1

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (inCode) {
      if (closingFenceRe?.test(line)) {
        inCode = false
        closingFenceRe = null
      }
      continue
    }

    const fenceMatch = line.match(FENCE_OPEN_RE)
    if (fenceMatch) {
      const fence = fenceMatch[1]
      inCode = true
      closingFenceRe = getClosingFenceRe(fence[0], fence.length)
      continue
    }

    const headingMatch = line.match(HEADING_RE)
    if (headingMatch) {
      const heading = headingMatch[2].replace(TRAILING_HASHES_RE, '').trim()
      const isIntro = lang === 'zh-CN' ? heading === '介绍' : heading === 'Intro' || heading === 'Introduction'
      if (isIntro) {
        introLineIdx = i
        break
      }
    }
  }

  if (introLineIdx === -1) {
    return undefined
  }

  const paragraphLines: string[] = []
  inCode = false
  closingFenceRe = null

  for (let i = introLineIdx + 1; i < lines.length; i++) {
    const line = lines[i]
    if (inCode) {
      if (closingFenceRe?.test(line)) {
        inCode = false
        closingFenceRe = null
      }
      continue
    }

    const fenceMatch = line.match(FENCE_OPEN_RE)
    if (fenceMatch) {
      if (paragraphLines.length > 0) {
        break
      }
      const fence = fenceMatch[1]
      inCode = true
      closingFenceRe = getClosingFenceRe(fence[0], fence.length)
      continue
    }

    if (HEADING_RE.test(line)) {
      break
    }

    const trimmed = line.trim()
    if (!trimmed) {
      if (paragraphLines.length > 0) {
        break
      }
      continue
    }

    paragraphLines.push(trimmed)
  }

  if (paragraphLines.length === 0) {
    return undefined
  }

  const paragraph = paragraphLines.join(' ')
  const sentenceEnd = paragraph.search(SENTENCE_END_RE)
  const firstSentence = sentenceEnd !== -1 ? paragraph.slice(0, sentenceEnd + 1) : paragraph
  const cleaned = stripInlineMarkdown(firstSentence)

  return cleaned || undefined
}

function collectFilesRecursively(dir: string): string[] {
  const files: string[] = []

  for (const entry of readdirSync(dir)) {
    const fullPath = resolve(dir, entry)
    if (statSync(fullPath).isDirectory()) {
      files.push(...collectFilesRecursively(fullPath))
    } else {
      files.push(fullPath)
    }
  }

  return files
}

function pruneEmptyDirs(dir: string): boolean {
  if (!pathExistsSync(dir) || !statSync(dir).isDirectory()) {
    return true
  }

  for (const entry of readdirSync(dir)) {
    const fullPath = resolve(dir, entry)
    if (statSync(fullPath).isDirectory()) {
      pruneEmptyDirs(fullPath)
    }
  }

  if (readdirSync(dir).length === 0) {
    removeSync(dir)
    return true
  }

  return false
}

function cleanupStaleFiles(llmsDir: string, outputs: Map<string, string>) {
  const staleCandidates: string[] = []

  if (pathExistsSync(llmsDir) && statSync(llmsDir).isDirectory()) {
    staleCandidates.push(...collectFilesRecursively(llmsDir))
  }

  const rootIndexPath = resolve(SITE_PUBLIC_PATH, 'llms.txt')
  if (pathExistsSync(rootIndexPath) && !statSync(rootIndexPath).isDirectory()) {
    staleCandidates.push(rootIndexPath)
  }

  for (const candidate of staleCandidates) {
    if (!outputs.has(slash(candidate))) {
      removeSync(candidate)
    }
  }

  pruneEmptyDirs(llmsDir)
}

export async function compileLlms(draftMode: boolean) {
  const config = await getVarletConfig()
  if (config.llms?.enable !== true) {
    return
  }

  const baseUrl = (config.llms.baseUrl ?? '').trim().replace(/\/+$/, '')
  if (!baseUrl) {
    throw new Error('[varlet-cli] llms.baseUrl is required when llms.enable is true')
  }

  const includeFull = config.llms.full !== false
  const [componentDocs, rootDocs] = await Promise.all([findComponentDocs(draftMode), findRootDocs(draftMode)])

  const rawPages: Array<{ doc: string; lang: string; source: string; rawContent: string }> = []

  for (const source of componentDocs) {
    const match = source.match(COMPONENT_DOCS_RE)
    if (!match) {
      continue
    }
    const [, doc, lang] = match
    rawPages.push({
      doc,
      lang,
      source,
      rawContent: readFileSync(source, 'utf-8'),
    })
  }

  for (const source of rootDocs) {
    const match = source.match(ROOT_DOCS_RE)
    if (!match) {
      continue
    }
    const [, doc, lang] = match
    rawPages.push({
      doc,
      lang,
      source,
      rawContent: readFileSync(source, 'utf-8'),
    })
  }

  const langs = Array.from(new Set(rawPages.map((page) => page.lang)))
  const availablePages = new Set(rawPages.map((page) => `${page.lang}/${page.doc}`))
  const rootLang = langs.includes('en-US')
    ? 'en-US'
    : config.defaultLanguage && langs.includes(config.defaultLanguage)
      ? config.defaultLanguage
      : langs[0]

  const pages: LlmsPage[] = rawPages.map((page) => ({
    ...page,
    content: rewriteLinks(stripPlaygroundIgnore(page.rawContent), baseUrl, availablePages, langs),
  }))

  const llmsDir = resolve(SITE_PUBLIC_PATH, LLMS_DIR_NAME)
  const outputs = new Map<string, string>()

  for (const page of pages) {
    const outputPath = slash(resolve(llmsDir, page.lang, `${page.doc}.md`))
    outputs.set(outputPath, page.content)
  }

  for (const lang of langs) {
    const langPages = pages.filter((page) => page.lang === lang)
    const pagesByDoc = new Map(langPages.map((page) => [page.doc, page]))
    const placedDocs = new Set<string>()
    const groups: LlmsMenuGroup[] = []
    let currentGroup: LlmsMenuGroup | null = null

    for (const menuItem of config.pc?.menu ?? []) {
      if (menuItem.type === 1) {
        const groupTitle = menuItem.text?.[lang] || Object.values(menuItem.text ?? {})[0] || ''
        currentGroup = { title: groupTitle, items: [] }
        groups.push(currentGroup)
        continue
      }

      if (!menuItem.doc) {
        continue
      }

      const page = pagesByDoc.get(menuItem.doc)
      if (!page || placedDocs.has(page.doc)) {
        continue
      }

      if (!currentGroup) {
        currentGroup = { title: lang === 'zh-CN' ? '文档' : 'Docs', items: [] }
        groups.push(currentGroup)
      }

      placedDocs.add(page.doc)
      currentGroup.items.push({
        page,
        title: menuItem.text?.[lang] || extractFirstH1(page.rawContent) || page.doc,
      })
    }

    const nonEmptyGroups = groups.filter((group) => group.items.length > 0)
    const remainingPages = langPages
      .filter((page) => !placedDocs.has(page.doc))
      .sort((a, b) => a.doc.localeCompare(b.doc, 'en'))

    if (remainingPages.length > 0) {
      nonEmptyGroups.push({
        title: lang === 'zh-CN' ? '其他' : 'Other',
        items: remainingPages.map((page) => ({
          page,
          title: extractFirstH1(page.rawContent) || page.doc,
        })),
      })
    }

    const sections: string[] = [`# ${config.name}`]
    const summary = (config.pc?.indexPage?.description?.[lang] || config.seo?.description || '')
      .replace(/\s+/g, ' ')
      .trim()

    if (summary) {
      sections.push(`> ${summary}`)
    }

    if (lang === 'zh-CN') {
      const otherLangNote = langs.includes('en-US') ? `English: ${baseUrl}/${LLMS_DIR_NAME}/en-US/llms.txt` : ''
      sections.push(`下列链接均为文档页面的 Markdown 版本。${otherLangNote}`)
    } else {
      const otherLangNote = langs.includes('zh-CN') ? ` 中文: ${baseUrl}/${LLMS_DIR_NAME}/zh-CN/llms.txt` : ''
      sections.push(`Each link below is the Markdown version of a documentation page.${otherLangNote}`)
    }

    for (const group of nonEmptyGroups) {
      const lines = group.items.map(({ page, title }) => {
        const configuredDescription = config.llms?.descriptions?.[page.doc]?.[lang as 'zh-CN' | 'en-US']?.trim()
        const description = configuredDescription || extractDescription(page.rawContent, lang)
        const url = `${baseUrl}/${LLMS_DIR_NAME}/${lang}/${page.doc}.md`
        return description ? `- [${title}](${url}): ${description}` : `- [${title}](${url})`
      })

      sections.push(`## ${group.title}\n\n${lines.join('\n')}`)
    }

    if (includeFull) {
      const fullTitle = lang === 'zh-CN' ? '所有页面合集' : 'All pages'
      sections.push(`## Optional\n\n- [${fullTitle}](${baseUrl}/${LLMS_DIR_NAME}/${lang}/llms-full.txt)`)
    }

    const indexPath = slash(resolve(llmsDir, lang, 'llms.txt'))
    outputs.set(indexPath, `${sections.join('\n\n')}\n`)

    if (includeFull) {
      const orderedPages = nonEmptyGroups.flatMap((group) => group.items.map((item) => item.page))
      const fullPath = slash(resolve(llmsDir, lang, 'llms-full.txt'))
      outputs.set(
        fullPath,
        orderedPages
          .map((page) => `Source: ${baseUrl}/${LLMS_DIR_NAME}/${lang}/${page.doc}.md\n\n${page.content}`)
          .join('\n\n---\n\n'),
      )
    }
  }

  if (rootLang) {
    const rootIndexContent = outputs.get(slash(resolve(llmsDir, rootLang, 'llms.txt')))
    if (rootIndexContent !== undefined) {
      outputs.set(slash(resolve(SITE_PUBLIC_PATH, 'llms.txt')), rootIndexContent)
    }

    if (includeFull) {
      const rootFullContent = outputs.get(slash(resolve(llmsDir, rootLang, 'llms-full.txt')))
      if (rootFullContent !== undefined) {
        outputs.set(slash(resolve(llmsDir, 'llms-full.txt')), rootFullContent)
      }
    }
  }

  for (const [outputPath, content] of outputs) {
    outputFileSyncOnChange(outputPath, content)
  }

  cleanupStaleFiles(llmsDir, outputs)
}
