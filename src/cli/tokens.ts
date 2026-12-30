import { extname } from 'node:path'

import type { HypervalentClient } from '../client'

import { HypervalentError, isHypervalentError } from '../errors'
import { segment } from '../resources'

/** The response header naming the release an answer was served from. */
const RELEASE_HEADER = 'x-design-token-release'

/**
 * By the output file's extension, so the file and what is in it cannot disagree. `text` is the
 * content type a text export must answer with, and `name` is what the CLI calls it.
 */
const FORMATS: Record<string, { extension: string, accept: string, text?: string, name: string }> = {
  '.css': { extension: 'css', accept: 'text/css', text: 'text/css', name: 'a stylesheet' },
  '.json': { extension: 'tokens.json', accept: 'application/json', name: 'tokens JSON' },
  '.swift': { extension: 'swift', accept: 'text/plain', text: 'text/plain', name: 'a Swift file' },
  '.kt': { extension: 'kt', accept: 'text/plain', text: 'text/plain', name: 'a Kotlin file' }
}

export interface PullOptions {
  out: string
  /** `1.4.2`, `1` or `stable`, with or without a leading `@`. Omitted, the plain address. */
  ref?: string
  project?: string
  scheme?: string
}

/** What is wrong with the arguments, or null. Checked before any request. */
export function pullProblem({ out, ref, scheme }: PullOptions): string | null {
  const format = FORMATS[extname(out).toLowerCase()]
  if (!format) return '--out must end in .css for the stylesheet, .json for the tokens JSON, .swift for the SwiftUI file or .kt for the Jetpack Compose file.'
  // An unset variable in `@$VERSION` or `--scheme "$SCHEME"` must not quietly pull something else.
  if (ref !== undefined && ref.replace(/^@/, '') === '') return 'The version is empty. Name one, such as @1.4.2, @1 or @stable, or leave it out.'
  if (scheme === '') return '--scheme is empty. Name a scheme, or leave it out.'
  if (scheme !== undefined && format.text !== undefined) return '--scheme is for the tokens JSON. The stylesheet and the Swift and Kotlin files hold every scheme.'
  return null
}

/** One design-token export as text, and where it came from, in words for the CLI's last line. */
export async function pullTokens(hv: HypervalentClient, options: PullOptions): Promise<{ body: string, from: string }> {
  const { extension, accept, text, name } = FORMATS[extname(options.out).toLowerCase()]!
  const slug = options.project ?? (await hv.whoami()).token.projectSlug
  if (!slug) {
    throw new HypervalentError({ status: 0, code: 'PROJECT_REQUIRED', message: 'This token is not narrowed to a live project. Name one with --project.' })
  }
  const ref = options.ref?.replace(/^@/, '')
  const path = `/projects/${segment('project', slug)}/design-tokens${ref === undefined ? '' : `@${encodeURIComponent(ref)}`}.${extension}`

  let answer
  try {
    answer = await hv.request('GET', path, { accept, query: { scheme: options.scheme } })
  }
  catch (error) {
    // The exports answer an unknown project with a bare 404: a comment, or JSON without a code.
    if (isHypervalentError(error) && error.status === 404 && error.code !== 'RELEASE_NOT_FOUND') {
      throw new HypervalentError({ status: 404, code: 'NOT_FOUND', message: `This token cannot see a project '${slug}'.` })
    }
    throw error
  }

  const { body, headers, status } = answer
  const expected = text !== undefined
    ? (headers.get('content-type') ?? '').includes(text)
    : typeof body === 'object' && body !== null
  if (!expected) {
    throw new HypervalentError({ status, code: 'UNEXPECTED_RESPONSE', message: `The answer is not ${name}. Check --base-url, and any proxy in between.` })
  }
  const release = headers.get(RELEASE_HEADER) ?? ref
  return {
    // The transport answers an empty body as null, and parses JSON the API indented by two spaces.
    body: text !== undefined ? String(body ?? '') : JSON.stringify(body, null, 2),
    from: release === undefined ? `the saved tokens of project ${slug}, which does not use releases` : `design-token release ${release} of project ${slug}`
  }
}
