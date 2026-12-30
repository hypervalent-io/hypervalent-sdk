import type { components, operations } from './generated/openapi'

import { HypervalentError } from './errors'
import { assertWriteAllowed, type HttpMethod, type HypervalentResponse, type QueryValue, type SendOptions } from './transport'

type Schemas = components['schemas']
export type Answer<Op extends keyof operations> = operations[Op] extends { responses: { 200: { content: { 'application/json': infer T } } } } ? T : never
type Query<Op extends keyof operations> = Dated<NonNullable<operations[Op]['parameters']['query']>>
/** `modifiedSince` also takes a `Date`, sent as its ISO 8601 UTC instant. */
type Dated<Q> = Q extends unknown
  ? 'modifiedSince' extends keyof Q ? Omit<Q, 'modifiedSince'> & {
    /**
     * Only rows with a `dateModified` at or after this instant: an ISO 8601 date-time with a zone, or a `Date`.
     * Inclusive to the second. It **cannot report removals**: a trashed or unpublished row just stops appearing.
     */
    modifiedSince?: string | Date
  } : Q
  : never

/** A query value, with a `Date` as its ISO 8601 UTC instant. An invalid `Date` is a `TypeError`, not the 422 its `toISOString()` would never reach. */
function queryValue(key: string, value: QueryValue | Date): QueryValue {
  if (!(value instanceof Date)) return value
  if (Number.isNaN(value.getTime())) throw new TypeError(`${key} must be a valid Date`)
  return value.toISOString()
}

/** Taken by every method. */
export interface CallOptions {
  signal?: AbortSignal
  /** Per attempt. Overrides the client's `timeoutMs`. */
  timeoutMs?: number
}

export type ReadOptions<Op extends keyof operations> = Query<Op> & CallOptions

/** `pages()` and `iterate()` choose the page themselves. `limit` defaults to the server's maximum, 50. */
export type WalkOptions<Op extends keyof operations> = Omit<Query<Op>, 'page' | 'offset'> & CallOptions

interface Paged<Op extends keyof operations, Row> {
  /** One page, in the API's envelope. Always exactly one request. */
  list(options?: ReadOptions<Op>): Promise<Answer<Op>>
  /** Each page's envelope, which is where `referencedImages` and `referencedFiles` ship. */
  pages(options?: WalkOptions<Op>): AsyncGenerator<Answer<Op>, void>
  /**
   * Every row, one request per page. Offset paging is not a snapshot: repeats from
   * a row inserted mid-walk are removed, but a row can still be skipped.
   */
  iterate(options?: WalkOptions<Op>): AsyncGenerator<Row, void>
}

interface PageInfo<Row> {
  results: Row[]
  count: number
  offset: number
}

export interface DocumentsResource extends Paged<'listDocuments', Schemas['ListedDocument']> {
  get(slug: string, options?: ReadOptions<'getDocument'>): Promise<Answer<'getDocument'>>
  /** A timed-out create may have landed. Supply a `slug` if you re-run: a repeat is then a 409 `SLUG_CONFLICT`. */
  create(body: Schemas['DocumentWrite'], options?: CallOptions): Promise<Answer<'createDocument'>>
  update(slug: string, body: Schemas['DocumentWrite'], options?: CallOptions): Promise<Answer<'updateDocument'>>
  publish(slug: string, options?: CallOptions): Promise<Answer<'publishDocument'>>
  unpublish(slug: string, options?: CallOptions): Promise<Answer<'unpublishDocument'>>
  /**
   * Sets, changes or clears when the document is published and unpublished. Send at least one
   * of `publishAt` and `unpublishAt`: a key left out keeps its stored date, `null` clears it.
   * Refusals are 409 `SCHEDULE_NOT_DRAFT`, `SCHEDULE_NEEDS_PUBLISH` and `SCHEDULE_NOT_SET`.
   */
  schedule(slug: string, body: Schemas['DocumentSchedule'], options?: CallOptions): Promise<Answer<'scheduleDocument'>>
  trash(slug: string, options?: CallOptions): Promise<Answer<'trashDocument'>>
}

export interface TermsResource extends Paged<'getTaxonomy', Schemas['ListedTerm']> {
  get(slug: string, options?: ReadOptions<'getTerm'>): Promise<Answer<'getTerm'>>
  /** A timed-out create may have landed. Supply a `slug` if you re-run: a repeat is then a 409 `SLUG_CONFLICT`. */
  create(body: Schemas['TermWrite'], options?: CallOptions): Promise<Answer<'createTerm'>>
  update(slug: string, body: Schemas['TermWrite'], options?: CallOptions): Promise<Answer<'updateTerm'>>
  publish(slug: string, options?: CallOptions): Promise<Answer<'publishTerm'>>
  unpublish(slug: string, options?: CallOptions): Promise<Answer<'unpublishTerm'>>
  trash(slug: string, options?: CallOptions): Promise<Answer<'trashTerm'>>
}

export interface UploadOptions extends CallOptions {
  title?: string
  alt?: string
}

/** The upload route's answer to a multipart body. */
export type MediaUploaded = Required<Pick<Schemas['MediaUploadResult'], 'images' | 'errors'>>

export interface ProjectResources {
  documents(doctype: string): DocumentsResource
  terms(taxonomy: string): TermsResource
  /**
   * Creates or updates up to 100 terms and documents in one request, matched by slug, so the
   * same body can be sent again. All or nothing: one refused item refuses the request with 422
   * `IMPORT_INVALID`, whose `items` names each failed item. `dryRun: true` writes nothing.
   */
  import(body: Schemas['ContentImport'], options?: CallOptions): Promise<Answer<'importContent'>>
  doctypes: {
    list(options?: ReadOptions<'listDocumentTypes'>): Promise<Answer<'listDocumentTypes'>>
    get(slug: string, options?: ReadOptions<'getDocumentType'>): Promise<Answer<'getDocumentType'>>
    create(body: Schemas['DocumentTypeWrite'], options?: CallOptions): Promise<Answer<'createDocumentType'>>
    update(slug: string, body: Schemas['DocumentTypeWrite'], options?: CallOptions): Promise<Answer<'updateDocumentType'>>
  }
  taxonomies: {
    list(options?: ReadOptions<'listTaxonomies'>): Promise<Answer<'listTaxonomies'>>
    get(slug: string, options?: ReadOptions<'getTaxonomy'>): Promise<Answer<'getTaxonomy'>>
    create(body: Schemas['TaxonomyWrite'], options?: CallOptions): Promise<Answer<'createTaxonomy'>>
    update(slug: string, body: Schemas['TaxonomyWrite'], options?: CallOptions): Promise<Answer<'updateTaxonomy'>>
  }
  atoms: {
    list(options?: ReadOptions<'listAtoms'>): Promise<Answer<'listAtoms'>>
    get(slug: string, options?: ReadOptions<'getAtom'>): Promise<Answer<'getAtom'>>
    create(body: Schemas['AtomWrite'], options?: CallOptions): Promise<Answer<'createAtom'>>
    update(slug: string, body: Schemas['AtomWrite'], options?: CallOptions): Promise<Answer<'updateAtom'>>
  }
  molecules: {
    list(options?: ReadOptions<'listMolecules'>): Promise<Answer<'listMolecules'>>
    get(slug: string, options?: ReadOptions<'getMolecule'>): Promise<Answer<'getMolecule'>>
    create(body: Schemas['MoleculeWrite'], options?: CallOptions): Promise<Answer<'createMolecule'>>
    update(slug: string, body: Schemas['MoleculeWrite'], options?: CallOptions): Promise<Answer<'updateMolecule'>>
  }
  settings: {
    list(options?: CallOptions): Promise<Answer<'listSettings'>>
    get(slug: string, options?: CallOptions): Promise<Answer<'getSetting'>>
  }
  designTokens: {
    list(options?: ReadOptions<'listDesignTokens'>): Promise<Answer<'listDesignTokens'>>
    update(body: Schemas['DesignTokenEdits'], options?: CallOptions): Promise<Answer<'updateDesignTokens'>>
    schemes(options?: ReadOptions<'listDesignTokenSchemes'>): Promise<Answer<'listDesignTokenSchemes'>>
    theme(options?: CallOptions): Promise<Answer<'getDesignTheme'>>
    updateTheme(body: Schemas['DesignThemeWrite'], options?: CallOptions): Promise<Answer<'updateDesignTheme'>>
    /** The stylesheet, as text. */
    css(options?: CallOptions): Promise<string>
    w3c(options?: CallOptions): Promise<Answer<'getDesignTokensW3C'>>
    /** The SwiftUI source file for an iOS or macOS app, as text (API spec 1.40.0). */
    swift(options?: CallOptions): Promise<string>
    /** The Jetpack Compose source file for an Android app, as text (API spec 1.40.0). */
    kotlin(options?: CallOptions): Promise<string>
  }
  library: {
    list(options?: CallOptions): Promise<Answer<'listLibrary'>>
    /**
     * A dry run of `insert`. Writes nothing. A `doctype` item with `taxonomies: false` plans the
     * same insert as `insert` would make: without its taxonomies.
     */
    plan(items: readonly Schemas['LibraryItemRef'][], options?: CallOptions): Promise<Answer<'planLibraryInsert'>>
    insert(items: readonly Schemas['LibraryItemRef'][], options?: CallOptions): Promise<Answer<'insertLibraryItems'>>
  }
  /**
   * `list()`, `pages()`, `iterate()` and `get()` read the media library, newest first, and need a
   * `read_write` token on a plan with API writes: a `read` token gets 403 `TOKEN_SCOPE_READ_ONLY`, and a plan without API writes `FEATURE_DISABLED`.
   * A content read already carries the media it uses in `referencedImages` and `referencedFiles`.
   */
  media: Paged<'listMedia', Schemas['MediaItem']> & {
    /** One item by uuid. Trashed, another project's and unknown uuids are all 404. */
    get(uuid: string, options?: CallOptions): Promise<Answer<'getMedia'>>
    /** Multipart. `timeoutMs` defaults to 60000. A plain Blob has no file name, so pass a File to keep one. */
    upload(files: Blob | readonly Blob[], options?: UploadOptions): Promise<MediaUploaded>
    /** The server fetches `url`. `timeoutMs` defaults to 60000. */
    uploadFromUrl(url: string, options?: UploadOptions): Promise<Required<Pick<Schemas['MediaUploadResult'], 'image'>>>
    /**
     * The server fetches up to 20 URLs and answers each on its own: an item has an `image` or
     * an `error`, so one refused URL does not refuse the others. `timeoutMs` defaults to 60000.
     */
    import(items: Schemas['MediaImport']['items'], options?: CallOptions): Promise<Answer<'importMedia'>>
  }
}

export interface ClientResources {
  /** `GET /v1/token`: the token, its organization and its public features. Read afresh on each call. */
  whoami(options?: CallOptions): Promise<Answer<'getTokenOrgless'>>
  /** `GET /v1/orgs/:org/token`: the same answer as `whoami`, for the client's organization. */
  orgToken(options?: CallOptions): Promise<Answer<'getToken'>>
  projects: Paged<'listProjects', Schemas['Project']>
  /** Omit the slug on a project-narrowed token. On any other token the first call then throws `PROJECT_REQUIRED`. */
  project(slug?: string): ProjectResources
}

type RequestFn = <T>(method: HttpMethod, path: string, options?: SendOptions & { orgless?: boolean }) => Promise<HypervalentResponse<T>>
type ProjectSlugFn = (signal?: AbortSignal) => Promise<string>

const MEDIA_TIMEOUT_MS = 60_000
const MAX_PAGE_SIZE = 50

/**
 * Encodes one path segment. A URL parser collapses `.` and `..` even when
 * percent-encoded, and an empty slug drops its segment, so each would reach
 * another route: `update('..')` would POST to the create route.
 */
export function segment(name: string, value: unknown): string {
  if (typeof value !== 'string' || value === '' || value === '.' || value === '..') {
    throw new TypeError(`${name} must be a slug`)
  }
  return encodeURIComponent(value)
}

type Extra = Pick<SendOptions, 'body' | 'accept'> & { orgless?: boolean }

/** Splits a method's options into the transport's and the query, and answers the body. */
async function send<T>(request: RequestFn, method: HttpMethod, path: string, options: CallOptions = {}, extra: Extra = {}): Promise<T> {
  const { signal, timeoutMs, ...rest } = options as CallOptions & Record<string, QueryValue | Date>
  const query: Record<string, QueryValue> = {}
  for (const [key, value] of Object.entries(rest)) query[key] = queryValue(key, value)
  const transport: SendOptions & Extra = { ...extra, query }
  if (signal) transport.signal = signal
  if (timeoutMs !== undefined) transport.timeoutMs = timeoutMs
  return (await request<T>(method, path, transport)).body
}

/**
 * One `items` pair of `GET …/library/plan`: `kind:slug`, plus `:no-taxonomies` for a document type
 * whose item leaves its taxonomies out (the query form of `taxonomies: false`).
 */
function libraryPair({ kind, slug, taxonomies }: Schemas['LibraryItemRef']): string {
  return kind === 'doctype' && taxonomies === false ? `${kind}:${slug}:no-taxonomies` : `${kind}:${slug}`
}

function paged<Op extends keyof operations, Row extends { uuid: string }>(
  read: (options?: ReadOptions<Op>) => Promise<Answer<Op>>,
  info: (page: Answer<Op>) => PageInfo<Row>
): Paged<Op, Row> {
  async function* pages(options: WalkOptions<Op> = {} as WalkOptions<Op>) {
    let previousOffset = -1
    for (let page = 1; ; page++) {
      const query = { limit: MAX_PAGE_SIZE, ...options, page } as WalkOptions<Op> & { limit?: number, page: number, offset?: number }
      query.limit ??= MAX_PAGE_SIZE
      // For callers without types: the walk drives `page`. Spec 1.5.0 says a valid `page` wins over an
      // `offset`, and earlier specs said the reverse, so the walk sends none.
      delete query.offset
      const answer = await read(query as unknown as ReadOptions<Op>)
      const { results, count, offset } = info(answer)
      // An answer that does not move forward would repeat this page forever.
      if (offset <= previousOffset) {
        throw new HypervalentError({ status: 200, code: 'UNEXPECTED_RESPONSE', message: `Page ${page} of a list did not advance past offset ${previousOffset}` })
      }
      previousOffset = offset
      yield answer
      if (results.length === 0 || offset + results.length >= count) return
    }
  }
  return {
    list: read,
    pages,
    async* iterate(options) {
      const seen = new Set<string>()
      for await (const answer of pages(options)) {
        for (const row of info(answer).results) {
          if (seen.has(row.uuid)) continue
          seen.add(row.uuid)
          yield row
        }
      }
    }
  }
}

function projectResources(request: RequestFn, projectSlug: ProjectSlugFn): ProjectResources {
  /** Under `/projects/:slug`. A refused write is refused first, so it spends no request on the slug lookup. */
  async function call<T>(method: HttpMethod, path: () => string, options?: CallOptions, extra?: Extra): Promise<T> {
    assertWriteAllowed(method)
    const rest = path()
    return send<T>(request, method, `/projects/${segment('project', await projectSlug(options?.signal))}${rest}`, options, extra)
  }
  const get = <T>(path: () => string, options?: CallOptions) => call<T>('GET', path, options)
  const post = <T>(path: () => string, body?: unknown, options?: CallOptions) =>
    call<T>('POST', path, options, { body })

  /** The list, get, create and update every structure resource shares. */
  function structure<List, One, Created, Updated, Write>(base: string) {
    const item = (slug: string) => () => `${base}/${segment('slug', slug)}`
    return {
      list: (options?: CallOptions) => get<List>(() => base, options),
      get: (slug: string, options?: CallOptions) => get<One>(item(slug), options),
      create: (body: Write, options?: CallOptions) => post<Created>(() => base, body, options),
      update: (slug: string, body: Write, options?: CallOptions) => post<Updated>(item(slug), body, options)
    }
  }

  /** The reads and writes documents and terms share, under the collection `base` names. */
  function content(base: string) {
    const { get, create, update } = structure<never, unknown, unknown, unknown, unknown>(base)
    const action = (name: string) => (slug: string, options?: CallOptions) =>
      post(() => `${base}/${segment('slug', slug)}/${name}`, undefined, options)
    return { get, create, update, publish: action('publish'), unpublish: action('unpublish'), trash: action('trash') }
  }

  const mediaOptions = (options: UploadOptions) => ({ ...options, timeoutMs: options.timeoutMs ?? MEDIA_TIMEOUT_MS })

  return {
    documents(doctype) {
      const base = `/doctypes/${segment('doctype', doctype)}/documents`
      return {
        ...paged<'listDocuments', Schemas['ListedDocument']>(options => get(() => base, options), page => page.documents),
        ...content(base),
        schedule: (slug: string, body: Schemas['DocumentSchedule'], options?: CallOptions) =>
          post(() => `${base}/${segment('slug', slug)}/schedule`, body, options)
      } as DocumentsResource
    },
    terms(taxonomy) {
      const parent = `/taxonomies/${segment('taxonomy', taxonomy)}`
      return {
        ...paged<'getTaxonomy', Schemas['ListedTerm']>(options => get(() => parent, options), page => page.terms),
        ...content(`${parent}/terms`)
      } as TermsResource
    },
    import: (body, options) => post(() => '/import', body, options),
    doctypes: structure<Answer<'listDocumentTypes'>, Answer<'getDocumentType'>, Answer<'createDocumentType'>, Answer<'updateDocumentType'>, Schemas['DocumentTypeWrite']>('/doctypes'),
    taxonomies: structure<Answer<'listTaxonomies'>, Answer<'getTaxonomy'>, Answer<'createTaxonomy'>, Answer<'updateTaxonomy'>, Schemas['TaxonomyWrite']>('/taxonomies'),
    atoms: structure<Answer<'listAtoms'>, Answer<'getAtom'>, Answer<'createAtom'>, Answer<'updateAtom'>, Schemas['AtomWrite']>('/atoms'),
    molecules: structure<Answer<'listMolecules'>, Answer<'getMolecule'>, Answer<'createMolecule'>, Answer<'updateMolecule'>, Schemas['MoleculeWrite']>('/molecules'),
    settings: {
      list: options => get(() => '/settings', options),
      get: (slug, options) => get(() => `/settings/${segment('slug', slug)}`, options)
    },
    designTokens: {
      list: options => get(() => '/design-tokens', options),
      update: (body, options) => post(() => '/design-tokens', body, options),
      schemes: options => get(() => '/design-token-schemes', options),
      theme: options => get(() => '/design-token-theme', options),
      updateTheme: (body, options) => post(() => '/design-token-theme', body, options),
      // The transport answers an empty body as null.
      css: async options => (await call<string | null>('GET', () => '/design-tokens.css', options, { accept: 'text/css' })) ?? '',
      w3c: options => get(() => '/design-tokens.tokens.json', options),
      swift: async options => (await call<string | null>('GET', () => '/design-tokens.swift', options, { accept: 'text/plain' })) ?? '',
      kotlin: async options => (await call<string | null>('GET', () => '/design-tokens.kt', options, { accept: 'text/plain' })) ?? ''
    },
    library: {
      list: options => get(() => '/library', options),
      plan: (items, options) => get(() => '/library/plan', { ...options, items: items.map(libraryPair).join(',') } as CallOptions),
      insert: (items, options) => post(() => '/library/insert', { items }, options)
    },
    media: {
      ...paged<'listMedia', Schemas['MediaItem']>(options => get(() => '/media', options), page => page.images),
      get: (uuid, options) => get(() => `/media/${segment('uuid', uuid)}`, options),
      upload(files, { title, alt, ...options } = {}) {
        const form = new FormData()
        const list: readonly Blob[] = Array.isArray(files) ? files : [files as Blob]
        for (const file of list) form.append('files', file)
        if (title !== undefined) form.set('title', title)
        if (alt !== undefined) form.set('alt', alt)
        return post(() => '/media', form, mediaOptions(options))
      },
      uploadFromUrl(url, { title, alt, ...options } = {}) {
        return post(() => '/media', { url, title, alt }, mediaOptions(options))
      },
      import: (items, options = {}) => post(() => '/media/import', { items }, mediaOptions(options))
    }
  }
}

export function clientResources(request: RequestFn, tokenProjectSlug: ProjectSlugFn): ClientResources {
  return {
    whoami: options => send(request, 'GET', '/token', options, { orgless: true }),
    orgToken: options => send(request, 'GET', '/token', options),
    projects: paged<'listProjects', Schemas['Project']>(
      options => send(request, 'GET', '/projects', options),
      page => page
    ),
    project(slug) {
      if (slug === undefined) return projectResources(request, tokenProjectSlug)
      segment('project', slug)
      return projectResources(request, () => Promise.resolve(slug))
    }
  }
}
