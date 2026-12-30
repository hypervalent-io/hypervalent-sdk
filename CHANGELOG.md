# Changelog

Each release of `@hypervalent-io/sdk` has a section here, and a `vX.Y.Z` tag cannot publish without one. Before 1.0.0 a minor version could break the client's API. From 1.0.0, releases follow the [versioning policy](https://github.com/hypervalent-io/hypervalent-sdk#versioning).

## 1.12.0

Design tokens for iOS and Android apps, and wire types synced to API spec 1.41.0. Calls written for 1.11.0 still compile and behave the same.

- `designTokens.swift()` and `designTokens.kotlin()` answer a project's design tokens as a SwiftUI source file and a Jetpack Compose source file, as text (spec 1.40.0)
- `tokens pull` writes them too: an `--out` ending in `.swift` gets the SwiftUI file and `.kt` the Jetpack Compose file, from a release (`@1.4.2`, `@1`, `@stable`) or the plain address. Each file holds every color scheme, so `--scheme` stays for the tokens JSON
- The spec's descriptions say that a public project's cached design-token exports show a change within a minute (spec 1.39.0), and that a write to a frozen version is not refused when it creates a new version (spec 1.41.0). No type changes
- Needs API v0.13.1 or later for the Swift and Kotlin files; everything else reads older answers unchanged

## 1.11.0

Design tokens on disk with one command. Calls written for 1.10.0 still compile and behave the same.

- `npx @hypervalent-io/sdk tokens pull @1 --project marketing --out public/design-tokens.css` writes a project's design tokens to a file for a build. Name a release (`@1.4.2`), the newest release of a major version (`@1`) or the stable release (`@stable`). Without a version it writes the stable release, or the saved tokens in a project that doesn't use releases
- An `--out` ending in `.css` gets the stylesheet and `.json` the W3C tokens JSON; `--scheme` picks one color scheme's JSON
- It says which release it wrote. When it fails it exits 1 and leaves the file from the last run as it was
- A `read` token is enough. Needs no newer API than 1.10.0 does

## 1.10.0

Scheduling, bulk import and wire types synced to API spec 1.38.0. Calls written for 1.9.0 still compile and behave the same.

- `documents(type).schedule(slug, { publishAt, unpublishAt })` sets, changes or clears when a document is published and unpublished. A key left out keeps its stored date and `null` clears it. Refusals are 409 `SCHEDULE_NOT_DRAFT`, `SCHEDULE_NEEDS_PUBLISH` and `SCHEDULE_NOT_SET`
- `project().import({ terms, documents, dryRun })` creates or updates up to 100 terms and documents in one request, matched by slug, so the same body can be sent again. It is all or nothing: one refused item refuses the request with 422 `IMPORT_INVALID`, and the error's new `items` lists each failed item with its `kind`, `index`, `slug`, `code` and `fields`. `ImportFailure` is exported
- `media.import([{ url, title, alt }])` has the server fetch up to 20 URLs. Each item answers on its own with an `image` or an `error`, so one refused URL does not refuse the others
- A write to a frozen version is refused with 409 `VERSION_FROZEN`. The error carries `frozenUntil` (`null` when the freeze holds until someone lifts it in Studio) and `frozenBy`
- `ApiErrorCode` names `VERSION_FROZEN`, `IMPORT_INVALID`, `FILE_TOO_LARGE` and the three `SCHEDULE_*` codes
- A document read gains the optional `schedule` and `milestone`
- **Type change:** `Image`, `ReferencedImage` and `MediaItem` gain the required `credit`, `visibility`, `urlExpiresAt` and `originalUrl`, `ReferencedFile` the first three, and `MediaItem` also `licence` and `rightsExpiresAt`. A hand-written mock of one needs them to compile
- Needs API v0.13.0 or later for the new routes and fields; the SDK reads older answers unchanged

## 1.9.0

Wire types synced to API spec 1.31.0. Calls written for 1.8.0 still compile and behave the same.

- `DesignTokenScheme` gains the optional `sourceColor` and `variant`: a custom colour scheme generated from its own colour carries its source hex and M3 variant, and every colour role's value for it comes from the generator. Empty for the six built-in schemes and for a scheme coloured by hand (spec 1.31.0)
- A document type's `publishChecks` (`warn` or `block`), the `PublishCheckIssue` shape, a publish's `warnings` and the 422 `PUBLISH_CHECKS_FAILED` refusal, which `ApiErrorCode` now names (spec 1.29.0)
- Text and textarea fields document `minLength` / `maxLength` in `fieldConfig` (spec 1.28.1)
- The design-token exports document that they answer with no token once a project switches on public design tokens (spec 1.30.0)
- Needs the API releases with those specs for the fields to appear; the SDK reads older answers unchanged

## 1.8.0

Types for replayed webhook events. Calls written for 1.7.0 still compile and behave the same.

- `WebhookEvent` gains the optional `replayed` (always `true` when present) and `occurredAt`. A webhook that resumes after a pause can send the events it missed; each carries `replayed: true`, `occurredAt` (when the event happened) and a `timestamp` from when it was sent. Live deliveries carry neither field
- Needs the API release that replays missed webhook events for the fields to appear; the SDK reads deliveries from older releases unchanged

## 1.7.0

The `term` field type, `referencedTerms` and `findReferencedTerm`, and wire types synced to API spec 1.28.0. Calls written for 1.6.0 still compile and behave the same.

- Typegen maps a `term` field to `string[]`, `multiple` or not: the uuids of the taxonomy terms it names, in the author's order. A single value still read as one string is answered as an array, and `''` as `null`, like a reference field
- Every content read (a document, a document page, a taxonomy with its terms, a term) carries `referencedTerms`: each term a term field names, once, with its uuid, slug, title, description, icon, parent's slug and taxonomy. A term value lists only those terms: a term that is unpublished, trashed or gone is left out of both (spec 1.28.0)
- `findReferencedTerm(read, uuid)` answers the `ReferencedTerm` a term value's uuid names, or `undefined`. `ReferencedTerm` and `TermReferences` are exported
- `AtomWrite.fieldType` and the other field-type unions include `term`, and `fieldConfig` documents its `taxonomy` key (spec 1.28.0)
- **Type change:** `DocumentRead`, `DocumentList`, `TaxonomyRead` and `TermRead` gain the required `referencedTerms`. A hand-written mock of one needs it to compile
- Needs the API release with spec 1.28.0 for the new field type

## 1.6.0

The `reference` field type, `referencedDocuments` and `findReferencedDocument`, and wire types synced to API spec 1.27.0. Calls written for 1.5.0 still compile and behave the same.

- Typegen maps a `reference` field to `string[]`, `multiple` or not: the uuids of the documents it points at, in the author's order. A single value still read as one string is answered as an array, like a media field
- Every content read (a document, a document page, a taxonomy with its terms, a term) carries `referencedDocuments`: each document a reference field points at, once, with its uuid, slug, title, description, icon, publish date and document type. A reference value lists only those documents: a target that is unpublished, trashed or gone is left out of both (spec 1.27.0)
- A typed read answers `null` for an image, file, video or reference field stored as `''`, where it answered `['']`
- `findReferencedDocument(read, uuid)` answers the `ReferencedDocument` a reference value's uuid names, or `undefined`. `ReferencedDocument` and `DocumentReferences` are exported
- `AtomWrite.fieldType` and the other field-type unions include `reference`, and `fieldConfig` documents its `documentTypes` key (spec 1.27.0)
- **Type change:** `DocumentRead`, `DocumentList`, `TaxonomyRead` and `TermRead` gain the required `referencedDocuments`. A hand-written mock of one needs it to compile
- Needs the API release with spec 1.27.0 for the new field type

## 1.5.0

The `time` and `datetime` field types, and wire types synced to API spec 1.26.0. Calls written for 1.4.0 still compile and behave the same.

- Typegen maps a `time` field and a `datetime` field to `string`. A time is a 24-hour `"HH:MM"` (`00:00` to `23:59`) with no time zone, such as an opening hour. A datetime is an RFC 3339 date-time with an offset and `:00` seconds, such as `"2027-03-14T19:00:00-05:00"`, returned exactly as it was written: `new Date(value)` gives the instant, and the string keeps the wall-clock time. The API refuses any other form with 422 `VALIDATION_ERROR` (spec 1.26.0)
- `AtomWrite.fieldType` and the other field-type unions include `time` and `datetime`, and `fieldConfig` documents their `step` and `timeZone` keys (spec 1.26.0)
- A `VERSION_LOCKED` error's body can carry `heldSince`, when the editor holding the lock opened the version (spec 1.25.0)
- Needs the API release with spec 1.26.0 for the new field types

## 1.4.0

Preset image sizes, and wire types synced to API spec 1.24.0. Calls written for 1.3.0 still compile and behave the same.

- Every image in `referencedImages`, the media list and read, and an upload's answer carries `presets`: URLs for the image at `sm` 320, `md` 768, `lg` 1280 and `xl` 1920 px. On Hypervalent's CDN a JPEG, PNG, WebP or GIF is resized at the edge, never enlarged, and served as AVIF or WebP when the browser accepts it. SVG, AVIF, files, videos and very large images get the smallest stored thumbnail at least that wide, or the original (spec 1.24.0)
- `imageUrl(image, { preset })` or `imageUrl(image, { width })` answers the URL to render. A width snaps up to a preset, so pages share cached sizes. `height` and `fit` (`cover`, `contain`, `crop`, `pad`, `scale-down`) crop or pad an edge-resized image; anything else is answered unchanged. `IMAGE_PRESETS` lists the widths
- **Type change:** `ReferencedImage`, `Image` and `MediaItem` gain the required `presets`. A hand-written mock of one needs it to compile. `imageUrl` itself accepts an image without `presets` and answers `cdnUrl`
- Needs API spec 1.24.0 for `presets`; against an older API, `imageUrl` answers the original

## 1.3.0

Document types and taxonomies from the library, and wire types synced to API spec 1.23.0. Calls written for 1.2.0 still compile and behave the same.

- `library.plan()` and `library.insert()` take `doctype` and `taxonomy` items. A document type brings its root atoms, its blocks and its taxonomies with their starter terms; `{ kind: 'doctype', slug, taxonomies: false }` leaves the taxonomies out, in the plan as in the insert (spec 1.23.0)
- `library.list()` answers the catalogue's `doctypes` and `taxonomies` beside its atoms and molecules
- A plan's rows can be `doctype`, `taxonomy` or `term` rows, and its `tables` and `closure` count them. It also answers `conflicts` (a reused atom or molecule whose shape differs from the library's) and `limits` (whether the document types and taxonomies it adds fit the plan; an insert that does not fit is refused with 403 `LIMIT_EXCEEDED`)
- **Type change:** the library list's answer now always has `doctypes` and `taxonomies`, and a plan's answer always has `conflicts`, `limits` and the `doctypes`, `taxonomies` and `terms` counts in `tables` (with `doctypes` and `taxonomies` in `closure`). A hand-written mock of either answer needs them to compile. A row's `kind` gains `doctype`, `taxonomy` and `term`, so an exhaustive `switch` on it needs those cases
- Needs API v0.11.0 or later, which is live

## 1.2.0

Palette-tone links on colour tokens, and wire types synced to API spec 1.22.0. Every type change adds an optional field or parameter, so code that compiles against 1.1.0 still compiles.

- A colour token can carry `schemeRefs`: per scheme, the palette tone (`{ palette, tone }`) the colour follows, as set in Studio's colour editor. It is on design tokens and on the answer of `designTokens.update()`. `schemeValues` still holds every scheme's resolved hex
- `designTokens.update()` can send a palette tone `{ palette: 'primary', tone: 30 }` as a colour role's scheme value to link it, or a hex to unlink it. A tone needs the project's saved theme (422 otherwise) (spec 1.22.0)
- Font family set tokens carry the optional `fontUrls` list (each `url`, with an optional `weight` and `style`)
- The design-token CSS read takes an optional `status` query (`published` or `draft`)
- The types describe the pinned design-token release URLs (`design-tokens@<ref>.css` / `.tokens.json`, spec 1.20.0) and the site preview read (`GET /v1/preview`, spec 1.21.0). Neither has a client method: the preview read takes a Studio preview token, not an API token
- Needs API v0.10.2 or later, which is live

## 1.1.0

Font family sets through `designTokens.update()`, and wire types synced to API spec 1.18.0.

- `designTokens.update()` can add, rename and remove font family sets, as Studio's Typography does. `create` takes new sets (`designTokenType: 'font-family'`, `title`, `schemeValues.default` for the font stack, and an optional `slug` and `status`). `trash` takes set slugs, and a `title` on a `tokens` entry renames a set. One call can add a set and point typography roles at it. A set that a typography role or component token still uses is refused with 422 `VALIDATION_ERROR` (spec 1.18.0)
- `tokens` is now optional, but a call must carry at least one entry across `tokens`, `create` and `trash`
- **Type change:** the update's answer now always has `created` and `trashed`. A hand-written mock of that answer needs both fields to compile
- Needs API v0.8.10 or later, which is live

## 1.0.0

The first stable release. The client is the same as 0.6.0, with wire types still synced to API spec 1.17.0.

- From this release, the SDK follows the [versioning policy](https://github.com/hypervalent-io/hypervalent-sdk#versioning): a major release for a breaking change, and a minor release for new features and for type changes that follow the API. Every 1.x release uses the API's `/v1`
- You no longer need to pin an exact version: `^1.0.0` is safe for code that only needs to keep running. If a type error would block your build, commit your lockfile or pin the version
- Upgrading from 0.6.0 needs no code changes

## 0.6.0

Organization details on `orgToken()`, named blocks, Lucide icons, and wire types synced to API spec 1.17.0.

- A content block in a document or term write takes an optional `title`, the block's name in Studio's outline: trimmed, at most 255 characters, and the molecule's title when omitted or blank. Reads return each block's `title`, which content saved before the API named every block can lack (spec 1.15.0)
- **Fix:** a client with a `schema` reads and writes `title` on `blocks`. 0.5.0 and earlier left it out, so writing back blocks they had read reset every block's name to its molecule's title. When you rebuild a block to write it, copy its `title` as well as its `key`
- `orgToken()` answers the token's organization as `org: { uuid, slug, title }`, as `whoami()` does (spec 1.16.0)
- An `icon` field holds a Material Design Icons name (`mdi-star`) or, when its `fieldConfig.iconSet` is Lucide, a Lucide name (`lucide:star`). Typegen still maps it to `string`, so code that assumed the `mdi-` prefix must handle both (spec 1.17.0)

## 0.5.0

Spacing steps, and wire types synced to API spec 1.14.0.

- A spacing field's side can be a step of the project's spacing scale, `{ token: '<slug>' }`, as well as a number of pixels (spec 1.14.0). `SpacingValue`'s sides are now `number | TokenRef`, so code that did arithmetic on a side must handle the object. A typed write takes either form. A field whose `fieldConfig.allowCustom` is `false` takes steps only in its default (the atom, binding and preset writes refuse pixels there with 422 `VALIDATION_ERROR`); document and term content is checked for shape only, so stored pixel sides still read and write back
- A read drops a spacing side that is `null` or an unpicked step (`{ token: '' }`), as it does for an empty colour or token field
- `referencedTokens` entries can be `type: 'spacing'`: `cssVar` is `--md-sys-spacing-<slug>` and `value` the step's length, such as `24px`

## 0.4.0

The `json` and `token` field types, colour token references, and wire types synced to API spec 1.13.0.

- Typegen maps a `json` field to `string`: the value is the JSON text exactly as the author wrote it, and your code runs `JSON.parse` on it. The API refuses a write whose JSON does not parse with 422 `VALIDATION_ERROR`
- `AtomWrite.fieldType` and the other field-type unions include `json` (spec 1.10.0; 1.9.0 changed a description only)
- Typegen maps a `color` field to `string | ColorTokenRef`, where `ColorTokenRef` (exported) is `{ token: string }`: a colour picked from the project's design tokens in Studio's Token tab. Code that treated a colour as a string must handle the object. A typed read gives `null` for `{ token: "" }`, the Token tab before a colour is picked
- The W3C design-tokens read takes a `scheme` query (spec 1.11.0): each colour role's `$value` becomes that scheme's, and an unknown scheme is a 400 `VALIDATION_ERROR`
- Document, document list, taxonomy and term reads carry `referencedTokens` (spec 1.12.0): each colour role a `{ token }` value names, once, as `{ slug, type, cssVar, value }` — `cssVar` is the variable the public stylesheet sets (it follows the active scheme), `value` the default scheme's colour. A reference to a missing or unpublished token is left out
- Typegen maps a `token` field to `TokenRef` (exported), `{ token: string }`: the slug of a design token of the type the field's `fieldConfig.tokenType` names — `radius`, `elevation` or `typography` (spec 1.13.0). `{ token: "" }` reads as `null`. `AtomWrite.fieldType` includes `token`, and `referencedTokens` entries can now be `type: 'radius' | 'elevation' | 'typography'` too: `cssVar` is `--md-sys-shape-<slug>`, `--md-sys-elevation-<slug>`, or for typography the `--md-sys-typescale-<slug>` prefix its five properties share, and a typography `value` is an object `{ fontFamily, fontSize, lineHeight, fontWeight, letterSpacing }`

## 0.3.0

Media library reads, and wire types synced to API spec 1.8.0.

- `media.list()`, `pages()` and `iterate()` page through the project's media library, newest first, with `mediaType` (`image`, `video`, `audio`, `document` or `file`) and `search` filters, and `media.get(uuid)` reads one item. Rows are typed as the spec's `MediaItem` (`components['schemas']['MediaItem']`). Both need a `read_write` token on a plan with API writes: a `read` token gets 403 `TOKEN_SCOPE_READ_ONLY`, whether or not the uuid exists, and a plan without API writes 403 `FEATURE_DISABLED`. A trashed item, another project's or an unknown uuid is a 404
- **Behaviour (API, not the SDK):** a read with `status: 'draft'` from a token without the working view is now refused with 403 `TOKEN_SCOPE_READ_ONLY` (a `read` token) or `FEATURE_DISABLED` (a plan without API writes). Before API spec 1.7.0 it silently answered the published view. Code that sent `status: 'draft'` on a `read` token and used the answer as published content must drop the option
- **Behaviour (API, not the SDK):** `whoami().features.apiTokensWrite` describes the token, not the plan: `true` only for a `read_write` token on a plan with API writes, so always `false` for a `read` token. `mcpServer` and `removeBranding` still describe the plan
- `library.plan()` types `closure` as `{ atoms: string[], molecules: string[] }` and `tables` as `{ atoms, molecules }`, each `{ add, reuse, publish }`; 0.2.x typed both `Record<string, never>`
- The generated docs on `documents().update()` and `terms().update()` say that `rootAtoms`, `content` and `taxonomyTerms` replace the whole set: read the draft, merge your change and send all of it

## 0.2.1

Write bodies no longer require the fields the API defaults.

- `atoms.create()` and `.update()` may leave out `status`, `category` and `multiple`; `molecules` may leave out `status`; `doctypes` and `taxonomies` may leave out `status` and `versioningEnabled`. A create gets the default and an update keeps the current value, as before. 0.1.0 and 0.2.0 typed them as required because the generator treated a spec `default` as required; the spec itself never did

## 0.2.0

Typed list filters, the typegen CLI, and wire types synced to API spec 1.5.0.

- `npx @hypervalent-io/sdk typegen`, and `createClient({ schema })`: documents and terms read and write fields by slug with real value types, in one project
- `documents().list()`, `pages()` and `iterate()` take `sort` (`title`, `datePublished` or `dateModified`, with a leading `-` to reverse), `taxonomy` with `term` to list one term's documents, and `modifiedSince`
- `terms().list()`, `pages()` and `iterate()` take `modifiedSince`
- `modifiedSince` takes an ISO 8601 date-time with a zone, or a `Date`, which is sent as its UTC instant. It cannot report removals: a trashed or unpublished row just stops appearing
- **Breaking (types only):** read shapes type `multiple`, `locked`, `required` and `versioningEnabled` as `0 | 1`, which is what the API sends; 0.1.0 typed them `boolean`. Write bodies take either. `ReferencedImage` is now exactly the image fields, without an index signature, and a version's root atom carries its `condition`

## 0.1.0

First release.

- `createClient`, with every public API operation through `project.documents()`, `project.terms()` and the other resources, automatic pagination and media upload
- Generated wire types for the whole public API
- Safe retries, timeouts and a single `HypervalentError`
- `verifyWebhook` from `@hypervalent-io/sdk/webhooks`
- Node 22+, modern browsers, Cloudflare Workers, Deno and Bun, with no runtime dependencies
