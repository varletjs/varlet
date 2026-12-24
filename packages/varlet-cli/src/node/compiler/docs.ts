import { DOCS_DIR_NAME, ROOT_DOCS_DIR, SRC_DIR } from '../shared/constant.js'
import { glob } from '../shared/fsUtils.js'

export const ROOT_DOCS_RE = /\/docs\/([-\w]+)\.([-\w]+)(?:.draft)?\.md/
export const COMPONENT_DOCS_RE = /\/([-\w]+)\/docs\/([-\w]+)(?:.draft)?\.md/

export function isDraftDoc(doc: string) {
  return doc.endsWith('.draft.md')
}

export function hasDraftDoc(docs: string[], doc: string) {
  return docs.includes(doc.replace('.md', '.draft.md'))
}

export function filterDraftDocs(docs: string[], draftMode: boolean) {
  return docs.filter((doc) => (draftMode ? isDraftDoc(doc) || !hasDraftDoc(docs, doc) : !isDraftDoc(doc)))
}

export async function findComponentDocs(draftMode: boolean): Promise<string[]> {
  const componentDocs = await glob(`${SRC_DIR}/**/${DOCS_DIR_NAME}/*.md`)

  return filterDraftDocs(componentDocs, draftMode)
}

export async function findRootDocs(draftMode: boolean): Promise<string[]> {
  const rootDocs = await glob(`${ROOT_DOCS_DIR}/*.md`)

  return filterDraftDocs(rootDocs, draftMode)
}
