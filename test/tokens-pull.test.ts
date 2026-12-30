import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { run } from '../src/cli/run'

import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const CSS = '/* Powered by Hypervalent */\n:root { --md-sys-color-primary: #123456; }\n'
const W3C = { color: { primary: { $type: 'color', $value: '#123456' } }, $description: 'Powered by Hypervalent' }

let dir: string
beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'sdk-tokens-'))
})
afterEach(() => rm(dir, { recursive: true, force: true }))

const io = (env: Record<string, string> = { HYPERVALENT_TOKEN: 'atk_secret' }) => {
  const out: string[] = []
  const err: string[] = []
  return { out, err, env, stdout: (t: string) => out.push(t), stderr: (t: string) => err.push(t) }
}

/** An API with one answer for the export, which records every path asked for. */
function api(answer: () => Response, projectSlug: string | null = 'site') {
  const paths: string[] = []
  const fetch = (async (input: RequestInfo | URL) => {
    const { pathname, search } = new URL(String(input))
    paths.push(pathname + search)
    if (pathname === '/v1/token') return Response.json({ token: { projectSlug, scope: 'read' }, org: { slug: 'acme' }, features: {} })
    return answer()
  }) as typeof globalThis.fetch
  return { fetch, paths }
}
const css = (release?: string, body = CSS) => () => new Response(body, { headers: { 'content-type': 'text/css; charset=utf-8', ...(release ? { 'x-design-token-release': release } : {}) } })
const w3c = (release: string) => () => new Response(JSON.stringify(W3C, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8', 'x-design-token-release': release } })
const source = (body: string, release?: string) => () => new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', ...(release ? { 'x-design-token-release': release } : {}) } })
const exports = (paths: string[]) => paths.filter(path => path !== '/v1/token')

describe('tokens pull', () => {
  it.each([
    ['@1.4.2', 'design-tokens@1.4.2.css'],
    ['1.4.2', 'design-tokens@1.4.2.css'],
    ['@1', 'design-tokens@1.css'],
    ['@stable', 'design-tokens@stable.css']
  ])('reads %s from %s, writes it unchanged and names the release', async (ref, name) => {
    const { fetch, paths } = api(css('1.4.2'))
    const streams = io()
    const out = join(dir, 'public', 'css', 'tokens.css')
    expect(await run(['tokens', 'pull', ref, '--project', 'site', '--out', out], { ...streams, fetch })).toBe(0)
    expect(exports(paths)).toEqual([`/v1/orgs/acme/projects/site/${name}`])
    expect(await readFile(out, 'utf8')).toBe(CSS)
    expect(streams.out.join('')).toContain('release 1.4.2 of project site')
    expect(streams.err).toEqual([])
  })

  it('reads the plain address without a version, and says when it is not a release', async () => {
    const released = io()
    const out = join(dir, 'tokens.css')
    const one = api(css('2.0.0'))
    expect(await run(['tokens', 'pull', '--project', 'site', '--out', out], { ...released, fetch: one.fetch })).toBe(0)
    expect(exports(one.paths)).toEqual(['/v1/orgs/acme/projects/site/design-tokens.css'])
    expect(released.out.join('')).toContain('release 2.0.0')

    const saved = io()
    expect(await run(['tokens', 'pull', '--project', 'site', '--out', out], { ...saved, fetch: api(css()).fetch })).toBe(0)
    expect(saved.out.join('')).toContain('saved tokens')
  })

  it('writes the tokens JSON as the API formats it, for every scheme or one', async () => {
    const { fetch, paths } = api(w3c('1.4.2'))
    const out = join(dir, 'tokens.json')
    expect(await run(['tokens', 'pull', '@1', '--project', 'site', '--out', out], { ...io(), fetch })).toBe(0)
    expect(await run(['tokens', 'pull', '@1', '--project', 'site', '--out', out, '--scheme', 'dark-standard'], { ...io(), fetch })).toBe(0)
    expect(exports(paths)).toEqual([
      '/v1/orgs/acme/projects/site/design-tokens@1.tokens.json',
      '/v1/orgs/acme/projects/site/design-tokens@1.tokens.json?scheme=dark-standard'
    ])
    expect(await readFile(out, 'utf8')).toBe(JSON.stringify(W3C, null, 2))
  })

  it('uses a narrowed token\'s project, and asks for one on an organization-wide token', async () => {
    const out = join(dir, 'tokens.css')
    const narrowed = api(css('1.0.0'), 'shop')
    expect(await run(['tokens', 'pull', '--out', out], { ...io(), fetch: narrowed.fetch })).toBe(0)
    expect(exports(narrowed.paths)).toEqual(['/v1/orgs/acme/projects/shop/design-tokens.css'])

    const wide = io()
    expect(await run(['tokens', 'pull', '--out', out], { ...wide, fetch: api(css(), null).fetch })).toBe(1)
    expect(wide.err.join('')).toContain('--project')
  })

  it.each([
    ['a release that does not exist', () => Response.json({ error: { status: 404, code: 'RELEASE_NOT_FOUND', message: 'This project has no release 9' } }, { status: 404 }), 'RELEASE_NOT_FOUND: This project has no release 9'],
    ['an unknown project', () => new Response('/* org or project not found */', { status: 404, headers: { 'content-type': 'text/plain' } }), 'cannot see a project \'site\''],
    ['a page that is not a stylesheet', () => new Response('<html></html>', { headers: { 'content-type': 'text/html' } }), 'not a stylesheet'],
    ['a bad token', () => Response.json({ status: 401, code: 'INVALID_API_TOKEN', message: 'Bad token' }, { status: 401 }), 'INVALID_API_TOKEN']
  ])('fails on %s, leaving the last file alone and never printing the token', async (_, answer, message) => {
    const out = join(dir, 'tokens.css')
    await writeFile(out, 'last build')
    const streams = io()
    expect(await run(['tokens', 'pull', '@9', '--project', 'site', '--out', out], { ...streams, fetch: api(answer).fetch })).toBe(1)
    expect(streams.err.join('')).toContain(message)
    expect(streams.err.join('')).not.toContain('atk_secret')
    expect(await readFile(out, 'utf8')).toBe('last build')
  })

  it.each([
    ['DesignTokens.swift', 'design-tokens@1.swift', 'import SwiftUI\n\npublic enum DesignTokens {}\n'],
    ['DesignTokens.kt', 'design-tokens@1.kt', 'package io.hypervalent.designtokens\n\nobject DesignTokens\n']
  ])('writes %s from %s unchanged and names the release', async (file, name, body) => {
    const { fetch, paths } = api(source(body, '1.4.2'))
    const streams = io()
    const out = join(dir, file)
    expect(await run(['tokens', 'pull', '@1', '--project', 'site', '--out', out], { ...streams, fetch })).toBe(0)
    expect(exports(paths)).toEqual([`/v1/orgs/acme/projects/site/${name}`])
    expect(await readFile(out, 'utf8')).toBe(body)
    expect(streams.out.join('')).toContain('release 1.4.2 of project site')
    expect(streams.err).toEqual([])
  })

  it.each([
    ['t.swift', 'not a Swift file'],
    ['t.kt', 'not a Kotlin file']
  ])('refuses a page that is not the source file for %s', async (file, message) => {
    const streams = io()
    const page = () => new Response('<html></html>', { headers: { 'content-type': 'text/html' } })
    expect(await run(['tokens', 'pull', '--project', 'site', '--out', join(dir, file)], { ...streams, fetch: api(page).fetch })).toBe(1)
    expect(streams.err.join('')).toContain(message)
  })

  it('refuses JSON that is not a tokens document', async () => {
    const streams = io()
    const page = () => new Response('<html></html>', { headers: { 'content-type': 'text/html' } })
    expect(await run(['tokens', 'pull', '--project', 'site', '--out', join(dir, 't.json')], { ...streams, fetch: api(page).fetch })).toBe(1)
    expect(streams.err.join('')).toContain('not tokens JSON')
  })

  it.each([
    [['tokens'], 'Usage:'],
    [['tokens', 'push', '--out', 'x.css'], 'Usage:'],
    [['tokens', 'pull', '@1', '@2', '--out', 'x.css'], 'Usage:'],
    [['tokens', 'pull', '@1'], '--out is required'],
    [['tokens', 'pull', '@1', '--out', 'tokens.scss'], '.css'],
    [['tokens', 'pull', '@', '--out', 'x.css'], 'version is empty'],
    [['tokens', 'pull', '', '--out', 'x.css'], 'version is empty'],
    [['tokens', 'pull', '--out', 'x.json', '--scheme', ''], '--scheme is empty'],
    [['tokens', 'pull', '--out', 'x.css', '--scheme', 'dark-standard'], 'tokens JSON'],
    [['tokens', 'pull', '--out', 'x.swift', '--scheme', 'dark-standard'], 'tokens JSON'],
    [['tokens', 'pull', '--out', 'x.kt', '--scheme', 'dark-standard'], 'tokens JSON'],
    [['tokens', 'pull', '--out', 'x.css', '--status', 'draft'], '--status'],
    [['typegen', '--out', 'x.ts', '--scheme', 'dark-standard'], '--scheme']
  ])('refuses %j before any request', async (argv, message) => {
    const { fetch, paths } = api(css())
    const streams = io()
    expect(await run(argv, { ...streams, fetch })).toBe(1)
    expect(streams.err.join('')).toContain(message)
    expect(paths).toEqual([])
  })
})
