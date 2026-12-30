// GENERATED from openapi.json by scripts/generate.mjs. Do not edit by hand:
// run `npm run generate`. `npm run check` fails when this file differs.

export interface paths {
    "/orgs/{org_id}/projects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List reachable projects
         * @description The projects this token can reach: every live project for an organization-wide token; exactly its own for a project-narrowed one. The only way an organization-wide token discovers project slugs.
         */
        get: operations["listProjects"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/atoms": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List atoms (field definitions)
         * @description Every published atom. Root-atom values and content nodes reference atoms by `uuid`; this list is how a consumer resolves them to a field definition.
         */
        get: operations["listAtoms"];
        put?: never;
        /**
         * Create an atom
         * @description Create a field definition. `fieldType`, `category`, `fieldConfig` (only the keys the field type reads) and `defaultValue` (a value of the field's own shape) are checked before anything is written — every problem at once, as 422 with `issues`. A draft by default: pass `status: published` to bind it into a molecule or document type straight away. Answers the public atom shape plus `status`.
         */
        post: operations["createAtom"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/atoms/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get an atom */
        get: operations["getAtom"];
        put?: never;
        /**
         * Edit an atom
         * @description Edit an atom in the working view (draft or published; trashed is a 404). Every key of `AtomWrite` is optional and an omitted key is left alone; the checks run against the atom as it will be, so a new `fieldType` re-checks the stored `fieldConfig` and `defaultValue` (resend them when they no longer fit; `defaultValue: null` clears it). While the atom is bound in a molecule, document type or taxonomy its `fieldType` and `multiple` cannot change, and `status: draft` is 409 `CANNOT_DRAFT_IN_USE`.
         */
        post: operations["updateAtom"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/design-token-schemes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List design token schemes
         * @description Every published scheme (e.g. light / dark). A token's missing scheme value inherits from the scheme's `baseSchemeSlug`.
         */
        get: operations["listDesignTokenSchemes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/design-token-theme": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get the design theme
         * @description The generator input the palettes and color roles are built from: the source color, the M3 scheme variant and the optional secondary / tertiary / neutral key colors, plus the variants a theme may name.
         */
        get: operations["getDesignTheme"];
        put?: never;
        /**
         * Save the design theme and regenerate
         * @description Save any of the theme's keys (a key color sent as `null` or `""` is cleared, and the variant then derives that palette from the source) and regenerate every palette and color role from it. Color tokens with `valueSource: manual` keep their values.
         */
        post: operations["updateDesignTheme"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/design-tokens": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List design tokens
         * @description Every published design token, with each scheme value expanded (colors into hex / rgb / hsl forms). `status=draft` (a `read_write` token on a plan with API writes) adds the draft rows — the unpublished component tokens — each carrying its `status`.
         */
        get: operations["listDesignTokens"];
        put?: never;
        /**
         * Edit design tokens
         * @description Edit existing tokens by slug (`tokens`), and add (`create`) or remove (`trash`) font-family sets, up to 200 entries in one transaction. Font-family sets are the only tokens a project adds or removes itself; every other token is seeded or generated and only edited, and a set a typography role or component token still names is never trashed. A font-family set's `title` can be edited; no other token's can. `schemeValues` keys replace the stored ones and the rest are kept: a color role is keyed by scheme slug (hex values), a palette by tone, every other type by `default` — a CSS string, a typography composite (merged by property; `fontFamily` names a font-family set), or a component's `{ ref: '<group>.<token>' }` / `{ value }`. A color edit stamps `valueSource: manual` so regeneration keeps it; `valueSource: generated` hands the color back to the generator and regenerates. `status` moves a token between `draft` and `published` (publishing a component's tokens adds it to the export). Every problem is reported at once as 422 with `issues`; nothing is written until all pass.
         */
        post: operations["updateDesignTokens"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/design-tokens.css": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * CSS custom-property export
         * @description A stylesheet of custom properties per scheme (Material 3 roles), ready to link from a site. When a font-family set has web font URLs, the sheet starts with the rules that load them: an `@import` per stylesheet URL and an `@font-face` (with `font-display: swap`) per font file. Errors from this raw export use the nested `{ error }` envelope; an unknown org or project answers a `text/plain` CSS comment. Once the project uses releases this URL serves the release its `stable` channel points at, and the `X-Design-Token-Release` response header names the version; until the first release (or after **Stop using releases**) it serves the tokens as saved. Pin a version with `design-tokens@{ref}`. **No token needed** once the project has switched on public design tokens (Studio: the project's Details tab): anyone may then load its published tokens, so a static site can `<link>` the stylesheet. An anonymous `200` is cacheable (`Cache-Control: public, max-age=30, s-maxage=30`), so a published change, or switching it off, reaches cached copies within a minute. With no token, a project that is unknown or not public answers 401, never 404, and drafts always need a token.
         */
        get: operations["getDesignTokensCss"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/design-tokens.kt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Kotlin (Jetpack Compose) export
         * @description A Jetpack Compose source file for an Android app: the `DesignTokens` object, in the package `io.hypervalent.designtokens`, holds the color schemes, palettes, type roles, shapes, spacing, elevation, state layers, motion and components. One file holds every published color scheme. Sizes are plain numbers: one CSS `px` is one point or one `dp` / `sp`, and `1rem` is 16. A value with no native form is left out and named in a comment at the top. Served as `text/plain`. Errors from this raw export use the nested `{ error }` envelope; an unknown org or project answers a `text/plain` comment. Once the project uses releases this URL serves the release its `stable` channel points at, and the `X-Design-Token-Release` response header names the version; until the first release (or after **Stop using releases**) it serves the tokens as saved. Pin a version with `design-tokens@{ref}`. **No token needed** once the project has switched on public design tokens (Studio: the project's Details tab): anyone may then load its published tokens, so a static site can `<link>` the stylesheet. An anonymous `200` is cacheable (`Cache-Control: public, max-age=30, s-maxage=30`), so a published change, or switching it off, reaches cached copies within a minute. With no token, a project that is unknown or not public answers 401, never 404, and drafts always need a token.
         */
        get: operations["getDesignTokensKotlin"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/design-tokens.swift": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Swift (SwiftUI) export
         * @description A SwiftUI source file for an iOS or macOS app: `DesignTokens` holds the color schemes, palettes, type roles, shapes, spacing, elevation, state layers, motion and components. One file holds every published color scheme. Sizes are plain numbers: one CSS `px` is one point or one `dp` / `sp`, and `1rem` is 16. A value with no native form is left out and named in a comment at the top. Served as `text/plain`. Errors from this raw export use the nested `{ error }` envelope; an unknown org or project answers a `text/plain` comment. Once the project uses releases this URL serves the release its `stable` channel points at, and the `X-Design-Token-Release` response header names the version; until the first release (or after **Stop using releases**) it serves the tokens as saved. Pin a version with `design-tokens@{ref}`. **No token needed** once the project has switched on public design tokens (Studio: the project's Details tab): anyone may then load its published tokens, so a static site can `<link>` the stylesheet. An anonymous `200` is cacheable (`Cache-Control: public, max-age=30, s-maxage=30`), so a published change, or switching it off, reaches cached copies within a minute. With no token, a project that is unknown or not public answers 401, never 404, and drafts always need a token.
         */
        get: operations["getDesignTokensSwift"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/design-tokens.tokens.json": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * W3C tokens.json export
         * @description The published tokens in the W3C Design Tokens JSON format. Each color role's `$value` is the `light-standard` scheme's, and every scheme's value is in its `$extensions["com.atomic-cms.modes"]`. A font-family set that has web font URLs carries them in `$extensions["com.atomic-cms.font-urls"]`. A color role with schemes linked to a palette tone carries the links, scheme slug → `{ palette, tone }`, in `$extensions["com.atomic-cms.palette-tones"]`; its values are the resolved hex either way. Pass `scheme` for one scheme's values as plain `$value`s, the one-file-per-mode form Figma's variable import and Tokens Studio themes read. Errors from this raw export use the nested `{ error }` envelope; an unknown org or project answers `{ "error": "Not found" }`, and an unknown `scheme` a 400 `VALIDATION_ERROR`. Once the project uses releases this URL serves the release its `stable` channel points at, and the `X-Design-Token-Release` response header names the version; until the first release (or after **Stop using releases**) it serves the tokens as saved. Pin a version with `design-tokens@{ref}`. **No token needed** once the project has switched on public design tokens (Studio: the project's Details tab): anyone may then load its published tokens, so a static site can `<link>` the stylesheet. An anonymous `200` is cacheable (`Cache-Control: public, max-age=30, s-maxage=30`), so a published change, or switching it off, reaches cached copies within a minute. With no token, a project that is unknown or not public answers 401, never 404, and drafts always need a token.
         */
        get: operations["getDesignTokensW3C"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/design-tokens@{ref}.css": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * CSS export of a release
         * @description The same document as the plain URL, served from a **release**: a frozen copy that never changes for an exact version. `X-Design-Token-Release` names the version served, which is how a `1` or `stable` URL tells you what it resolved to. The "Powered by" stamp still follows the organization's current plan. **No token needed** once the project has switched on public design tokens (Studio: the project's Details tab): anyone may then load its published tokens, so a static site can `<link>` the stylesheet. An anonymous `200` is cacheable (`Cache-Control: public, max-age=30, s-maxage=30`), so a published change, or switching it off, reaches cached copies within a minute. With no token, a project that is unknown or not public answers 401, never 404, and drafts always need a token.
         */
        get: operations["getDesignTokensCssRelease"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/design-tokens@{ref}.kt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Kotlin (Jetpack Compose) export of a release
         * @description The same document as the plain URL, served from a **release**: a frozen copy that never changes for an exact version. `X-Design-Token-Release` names the version served, which is how a `1` or `stable` URL tells you what it resolved to. The "Powered by" stamp still follows the organization's current plan. **No token needed** once the project has switched on public design tokens (Studio: the project's Details tab): anyone may then load its published tokens, so a static site can `<link>` the stylesheet. An anonymous `200` is cacheable (`Cache-Control: public, max-age=30, s-maxage=30`), so a published change, or switching it off, reaches cached copies within a minute. With no token, a project that is unknown or not public answers 401, never 404, and drafts always need a token.
         */
        get: operations["getDesignTokensKotlinRelease"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/design-tokens@{ref}.swift": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Swift (SwiftUI) export of a release
         * @description The same document as the plain URL, served from a **release**: a frozen copy that never changes for an exact version. `X-Design-Token-Release` names the version served, which is how a `1` or `stable` URL tells you what it resolved to. The "Powered by" stamp still follows the organization's current plan. **No token needed** once the project has switched on public design tokens (Studio: the project's Details tab): anyone may then load its published tokens, so a static site can `<link>` the stylesheet. An anonymous `200` is cacheable (`Cache-Control: public, max-age=30, s-maxage=30`), so a published change, or switching it off, reaches cached copies within a minute. With no token, a project that is unknown or not public answers 401, never 404, and drafts always need a token.
         */
        get: operations["getDesignTokensSwiftRelease"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/design-tokens@{ref}.tokens.json": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * W3C tokens.json of a release
         * @description The same document as the plain URL, served from a **release**: a frozen copy that never changes for an exact version. `X-Design-Token-Release` names the version served, which is how a `1` or `stable` URL tells you what it resolved to. The "Powered by" stamp still follows the organization's current plan. `scheme` answers one of the schemes the release was cut with. **No token needed** once the project has switched on public design tokens (Studio: the project's Details tab): anyone may then load its published tokens, so a static site can `<link>` the stylesheet. An anonymous `200` is cacheable (`Cache-Control: public, max-age=30, s-maxage=30`), so a published change, or switching it off, reaches cached copies within a minute. With no token, a project that is unknown or not public answers 401, never 404, and drafts always need a token.
         */
        get: operations["getDesignTokensW3CRelease"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/doctypes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List document types
         * @description Every published document type with its published-document count, root-atom bindings (`atoms`), offered `taxonomies` and supported molecule uuids (`supports`).
         */
        get: operations["listDocumentTypes"];
        put?: never;
        /**
         * Create a document type
         * @description Create a content blueprint: root atom bindings, the molecules its content tree may hold at the top level, the taxonomies it offers and its preset tree — every reference a published row of this project, checked before anything is written. The plan's document-type cap applies (403 `LIMIT_EXCEEDED`). A draft by default; documents can be created under a draft document type, but only a published one is served by the reads.
         */
        post: operations["createDocumentType"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/doctypes/{doctypeSlug}/documents": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List documents of a type
         * @description One page of the document type's published documents, each with its active version's content and projected root atoms inline. The page's referenced images ship once in `referencedImages`, and the files and videos its file and video fields reference once in `referencedFiles`. The documents its reference fields point at ship once in `referencedDocuments` (one entry per document, no content), and each reference value lists only those; the terms its term fields name ship once in `referencedTerms` the same way.
         */
        get: operations["listDocuments"];
        put?: never;
        /**
         * Create a draft document
         * @description Create a draft document and its first version. The payload is validated against the document type before any write (422 with a per-field `fields` map). Content goes through the editor's own save path, so the write has exactly the guards the editor has. Answers the working view of the new document — the same body `GET …/documents/{slug}?status=draft` serves.
         */
        post: operations["createDocument"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/doctypes/{doctypeSlug}/documents/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a document
         * @description One document with its version, tagged taxonomy terms (with their content), referenced images, and the documents its reference fields point at (`referencedDocuments`: published ones only to a read token, drafts too with `status=draft`; a target that is not listed is also left out of the value), and the terms its term fields name (`referencedTerms`, filtered the same way). Anything not published — or not existing — is a plain 404 to a read token.
         */
        get: operations["getDocument"];
        put?: never;
        /**
         * Edit a document
         * @description Edit the working document (draft or published; a trashed document is a 404). `content` / `rootAtoms` / `taxonomyTerms` land on the working version FIRST — an editor holding a fresh checkout refuses the whole save with 409 `VERSION_LOCKED` and nothing is written — then `title` / `description` / `slug` land on the row. Editing a published version with versioning on forks a new draft, as the editor would. **Each of `content`, `rootAtoms` and `taxonomyTerms` that is sent REPLACES the stored value whole; nothing is merged.** A root atom left out of `rootAtoms` is cleared (it reads back with its binding's default), a block left out of `content` is removed, and a term left out of `taxonomyTerms` is untagged. A key the body omits entirely leaves that value as it was, and `title`, `description` and `slug` are each edited on their own. To change some fields and keep the rest, read the working view (`GET …/documents/{slug}?status=draft`), merge your changes into its `rootAtoms` (an array there: send it back as an object keyed by atom `uuid`), `content` or tags, and send the whole set.
         */
        post: operations["updateDocument"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/doctypes/{doctypeSlug}/documents/{slug}/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Publish a document
         * @description Make the working version live — **visible on the public read API and therefore on the customer's site at once**. Idempotent: an already-published working version is left alone. Lock-checked like any save. The document type's publish checks run first: an empty required field or a text outside its length limits is a field that needs attention. When the type is set to block (`publishChecks: block`), such a publish is refused with 422 `PUBLISH_CHECKS_FAILED` and nothing changes; otherwise it publishes and the response lists those fields in `warnings`.
         */
        post: operations["publishDocument"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/doctypes/{doctypeSlug}/documents/{slug}/schedule": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Schedule a document
         * @description Set, change or clear the publish schedule of the working version. `publishAt` is when a draft goes live: it publishes the version and the document, exactly as `…/publish` would, within a minute or two of that time, and the document type's publish checks run then. `unpublishAt` is when the document goes back to draft and leaves the public read API; it needs a published working version, or a `publishAt` it is later than. Both are ISO 8601 date-times with a zone, in the future and at most five years ahead. A key the body leaves out keeps its stored date and `null` clears it; clearing the last date cancels the schedule. The run acts as this token: if the token is revoked, expired or no longer `read_write` when a date falls due, nothing is published and the schedule is removed. A scheduled publish that the document type's checks block is removed the same way and recorded as a `schedule.failed` event. Publishing the draft yourself before `publishAt` drops that date. Answers the working view, which carries `schedule` while one is set.
         */
        post: operations["scheduleDocument"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/doctypes/{doctypeSlug}/documents/{slug}/trash": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Trash a document
         * @description Soft-trash the document. The slug is rewritten to `<slug>-trashed-<uuid>` so the original is free again. There is no purge and no restore through the public surface — an admin restores from Studio.
         */
        post: operations["trashDocument"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/doctypes/{doctypeSlug}/documents/{slug}/unpublish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Unpublish a document
         * @description Move the document row back to draft. Published versions are immutable and stay in the history.
         */
        post: operations["unpublishDocument"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/doctypes/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a document type
         * @description One published document type — the authoring schema a write payload is validated against.
         */
        get: operations["getDocumentType"];
        put?: never;
        /**
         * Edit a document type
         * @description Edit a document type in the working view. Every key of `DocumentTypeWrite` is optional; `atoms`, `supports`, `taxonomies` and `content` each REPLACE the stored list or tree when sent. Existing documents keep their stored values; a root atom removed from `atoms` drops out of their reads. Unpublishing a document type that documents use is 409 `CANNOT_DRAFT_IN_USE`. Answers the working-view read.
         */
        post: operations["updateDocumentType"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Import documents and terms in bulk
         * @description Create or update up to 100 taxonomy terms and documents in one request, for a migration. **All or nothing**: every item is checked first, with the same rules as the single-item writes, and one refused item refuses the whole request with 422 `IMPORT_INVALID`, whose `items` names each failed item, its `code` and its `fields`. Otherwise terms, then documents, are written in one transaction. Items are matched by `slug` (a document's within its document type, a term's within the project): an existing one is updated, a new one is created, and one that changes nothing is `unchanged` and writes nothing, so a rerun of the same file is safe. `status: published` publishes the item (a `block` document type's publish checks can refuse it); anything else creates a draft and leaves an existing item's status alone. The import never unpublishes or trashes. An update follows the editor's rule: a published version of a versioned type gets a new version rather than being overwritten. A document is tagged by term uuid (`taxonomyTerms`) or by `{ taxonomy, slug }` (`terms`), which may name a term the same request creates. `dryRun: true` answers the same result without writing. Document types, taxonomies and the fields they bind are not created here. One `content.import` activity event is recorded per request that wrote, not one per item.
         */
        post: operations["importContent"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/library": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List the library
         * @description The platform's catalogue of ready-made atoms, molecules, document types and taxonomies, which any project can insert. It is the same for every project and says nothing about what a project already holds: compare slugs with `/atoms`, `/molecules`, `/doctypes` and `/taxonomies`, or call `/library/plan`. Strings are `en-US`.
         */
        get: operations["listLibrary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/library/insert": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Insert library items
         * @description Insert items and their whole dependency closure in one all-or-nothing transaction. A document type brings its root atoms, its blocks and, unless its item says `taxonomies: false`, its taxonomies with their starter terms. **Inserted rows are published immediately**, so they can be bound at once. A slug the project already has is reused and never overwritten; a matching draft is published in place. Calling it again changes nothing. Document types and taxonomies count against the plan's limits: one over the limit is 403 `LIMIT_EXCEEDED` and nothing is written. Unknown items are 404 `LIBRARY_ITEM_NOT_FOUND`, a malformed list 400 `LIBRARY_ITEMS_INVALID`.
         */
        post: operations["insertLibraryItems"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/library/plan": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Plan a library insert
         * @description A dry run of `POST …/library/insert` against this project; writes nothing. Lists every row of the dependency closure with what the insert would do to it: `add`, `reuse` (the slug exists and the project's definition wins) or `publish` (the slug exists as a draft and would be published in place). A `publish` row has no `uuid` unless the token can read drafts. `conflicts` names reused items of another shape, and `limits` says whether the document types and taxonomies it adds fit the plan; the insert refuses one that does not. Unknown items are 404 `LIBRARY_ITEM_NOT_FOUND`, a malformed list 400 `LIBRARY_ITEMS_INVALID`.
         */
        get: operations["planLibraryInsert"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/media": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List media
         * @description One page of the project's media library — images, files and videos, newest first (`dateCreated`, then a stable tie-break, so offset paging neither skips nor repeats a row). Trashed items are left out. **Needs a `read_write` token on a plan with API writes**, like `status=draft`: the library holds assets for unpublished work, so a `read` token is refused (403 `TOKEN_SCOPE_READ_ONLY`). A published content read already lists the media it uses in `referencedImages` / `referencedFiles`.
         */
        get: operations["listMedia"];
        put?: never;
        /**
         * Upload an image, file or video
         * @description Upload one or more images, files or videos as `multipart/form-data` (`file` / `files` + `title` / `alt`), or one by public URL as JSON `{ url }` fetched server-side. Same ingest pipeline as Studio: content sniffing, a type allow-list (by default JPEG, PNG, WebP, GIF, AVIF, TIFF and SVG images, PDF, Word, Excel and PowerPoint documents, zip, CSV and plain text, and MP4, WebM and MOV videos), SVG sanitizing, sha256 de-duplication, the plan's storage cap (403 `LIMIT_EXCEEDED`) and async thumbnails for images (files and videos have none, and no `width` / `height`). A TIFF is stored untouched (`originalUrl`) with a WebP web version made at upload, which is what `cdnUrl`, the thumbnails and the presets serve; a TIFF that cannot be read, or of more than 100 megapixels, is 415 `UNSUPPORTED_MEDIA_TYPE`. Per-file size caps, by default 20 MiB for images and files and 30 MiB for videos and TIFFs; a file over its cap is 413 `FILE_TOO_LARGE`. Use the returned `uuid` in an image field (images only), a file field, or a video field (videos only).
         */
        post: operations["uploadMedia"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/media/{uuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a media item
         * @description One item of the project's media library by `uuid`. A trashed item, another project's and an unknown `uuid` are all 404. **Needs a `read_write` token on a plan with API writes**; a `read` token gets the same 403 `TOKEN_SCOPE_READ_ONLY` whether or not the `uuid` exists.
         */
        get: operations["getMedia"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/media/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Import media by URL
         * @description Fetch up to 20 public URLs server-side and store each through the same pipeline as `POST …/media`, for a migration. **Each item is reported on its own**: the request answers 200 with one entry per URL, an `image` for a stored or already-stored asset and an `error` for one that was refused, and one failure does not undo the others. A URL whose bytes the project already has answers the existing asset with `deduped: true`, so running the same list again stores nothing twice. A new file that would take the organization over its plan's storage cap is that item's `LIMIT_EXCEEDED`; a file already stored costs nothing, so a rerun works at the cap. A malformed request, or more than 20 items, is 422 `VALIDATION_ERROR` and nothing is fetched.
         */
        post: operations["importMedia"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/molecules": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List molecules (reusable blocks) */
        get: operations["listMolecules"];
        put?: never;
        /**
         * Create a molecule
         * @description Create a reusable block: its atom bindings (published atoms of this project, each once, with typed defaults and sibling visibility conditions), the published molecules it may nest (`supports`) and its preset tree (`content`). Checked against the project's published structure before anything is written. A draft by default. Answers the public molecule shape plus `status`.
         */
        post: operations["createMolecule"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/molecules/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a molecule */
        get: operations["getMolecule"];
        put?: never;
        /**
         * Edit a molecule
         * @description Edit a molecule in the working view. Every key of `MoleculeWrite` is optional; `atoms`, `supports` and `content` each REPLACE the stored list or tree when sent (read it with `?status=draft` first) and are left alone when omitted. A `supports` change re-checks the stored preset tree. Unpublishing a molecule another structure supports is 409 `CANNOT_DRAFT_IN_USE`.
         */
        post: operations["updateMolecule"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List settings
         * @description Every published General Setting with its configured value under `value`.
         */
        get: operations["listSettings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/settings/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a setting
         * @description One published setting by slug — the read for a single configured value such as `site-title`.
         */
        get: operations["getSetting"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/taxonomies": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List taxonomies
         * @description Every published taxonomy with its published-term count, root-atom bindings and the document types that offer it. `?status=draft` lists draft taxonomies too, each with its preset `content`.
         */
        get: operations["listTaxonomies"];
        put?: never;
        /**
         * Create a taxonomy
         * @description Create a taxonomy — the term blueprint: root atom bindings, the molecules a term's content tree may hold at the top level and its preset tree, every reference a published row of this project, checked before anything is written (422 with `issues`). The plan's taxonomy cap applies (403 `LIMIT_EXCEEDED`). A draft by default; terms can be created under a draft taxonomy, but a document type can only offer a published one.
         */
        post: operations["createTaxonomy"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/taxonomies/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a taxonomy with a page of its terms
         * @description The taxonomy plus one page of its terms, each with its active version's content inline. `modifiedSince` narrows the terms and their `count`, while the taxonomy's `termCount` stays its total. The documents the terms' reference fields point at ship once in `referencedDocuments`, and the terms their term fields name in `referencedTerms`.
         */
        get: operations["getTaxonomy"];
        put?: never;
        /**
         * Edit a taxonomy
         * @description Edit a taxonomy in the working view. Every key of `TaxonomyWrite` is optional; `atoms`, `supports` and `content` each REPLACE the stored list or tree when sent (read it with `?status=draft` first). Existing terms keep their stored values. Unpublishing a taxonomy a document type offers or that has live terms is 409 `CANNOT_DRAFT_IN_USE`. Answers the working-view read.
         */
        post: operations["updateTaxonomy"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/taxonomies/{taxonomySlug}/terms": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create a draft term
         * @description Create a draft term and its first version under the taxonomy. `parentSlug` must name a live term of the SAME taxonomy. Answers the working view of the new term.
         */
        post: operations["createTerm"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/taxonomies/{taxonomySlug}/terms/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a term
         * @description One term with its active version, hydrated like a document (`referencedDocuments` and `referencedTerms` included). `version` is `null` for a published term that never had a published version.
         */
        get: operations["getTerm"];
        put?: never;
        /**
         * Edit a term
         * @description Edit the working term: content first (lock check on), then the row — including `parentSlug` (`null` = top level; never itself). **`content` and `rootAtoms`, when sent, each REPLACE the stored value whole; nothing is merged.** A root atom left out of `rootAtoms` is cleared (it reads back with its binding's default) and a block left out of `content` is removed. A key the body omits entirely leaves that value as it was. To change some fields and keep the rest, read the working view (`GET …/terms/{slug}?status=draft`), merge your changes into its `rootAtoms` (an array there: send it back as an object keyed by atom `uuid`) or `content`, and send the whole set.
         */
        post: operations["updateTerm"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/taxonomies/{taxonomySlug}/terms/{slug}/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Publish a term
         * @description Make the working version live and the term row published — **visible on the public read API, and in every published document tagged with it, at once**. Idempotent: an already-published working version is left alone. Lock-checked like any save. A term with no version publishes its row alone.
         */
        post: operations["publishTerm"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/taxonomies/{taxonomySlug}/terms/{slug}/trash": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Trash a term
         * @description Soft-trash the term. The slug is rewritten to `<slug>-trashed-<uuid>` so the original is free again. A term any document is tagged with is 409 `CANNOT_TRASH_IN_USE`. No purge and no restore through the public surface — an admin restores from Studio.
         */
        post: operations["trashTerm"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/projects/{projectSlug}/taxonomies/{taxonomySlug}/terms/{slug}/unpublish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Unpublish a term
         * @description Move the term row back to draft. A term any document is tagged with is 409 `CANNOT_DRAFT_IN_USE`.
         */
        post: operations["unpublishTerm"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orgs/{org_id}/token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Who am I
         * @description The presented token's scope, project narrowing, expiry, its organization (uuid, id and title) and the public feature trio. A project-narrowed token is a valid caller here (there is no path project to mismatch) and is confined instead.
         */
        get: operations["getToken"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read a preview
         * @description The document version a Studio preview link names, in the same shape as `GET …/documents/{slug}`. Send the link's `previewToken` query value as `Authorization: Bearer hvp_…`; no other credential is accepted, and the token is accepted nowhere else. It answers exactly that version, draft or published, as saved at the moment of the read, so a page reloaded after an autosave shows the change. A token lives 60 minutes (`PREVIEW_TOKEN_EXPIRED` after that) and stops working at once when the version or its document is trashed. Always `Cache-Control: no-store`, with no `ETag`. Any origin may call it from a browser, without credentials.
         */
        get: operations["getPreview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Who am I (no organization)
         * @description The same answer as `GET /orgs/{org_id}/token` — for a caller that does not know its organization yet (an MCP client connected by OAuth login). There is no path organization to cross-check; the token's own organization is used.
         */
        get: operations["getTokenOrgless"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** @description The flat error envelope handlers answer with (`src/errors/error-handler.js`). `message` is localized; `code` is the stable key to branch on. */
        Error: {
            status: number;
            code: string;
            message: string;
            /** @description Set (with `upgrade: true`) when a plan upgrade would unlock the call. */
            requiredPlan?: string;
            upgrade?: boolean;
            /** @description The entitlement slug a `FEATURE_DISABLED` refusal names. */
            feature?: string;
            /** @description On `VALIDATION_ERROR` (422): one message per refused field, keyed by the field name as sent. On `PUBLISH_CHECKS_FAILED` (422): the same messages as `issues`, under their top-level key (`content`, `rootAtoms`). */
            fields?: {
                [key: string]: string;
            };
            /** @description On `VERSION_LOCKED` (409): the display name of the editor holding the checkout — never their email or id. */
            holder?: {
                name?: string;
            };
            /**
             * Format: date-time
             * @description On `VERSION_LOCKED`: when the editor lock lapses.
             */
            expiresAt?: string;
            /**
             * Format: date-time
             * @description On `VERSION_LOCKED`: when the editor opened the version (the start of their current checkout).
             */
            heldSince?: string;
            /**
             * Format: date-time
             * @description On `VERSION_FROZEN` (409): when the version was frozen.
             */
            frozenAt?: string;
            /**
             * Format: date-time
             * @description On `VERSION_FROZEN`: when the freeze ends, or `null` when it holds until someone lifts it in Studio.
             */
            frozenUntil?: string | null;
            /** @description On `VERSION_FROZEN`: the display name of the member who froze the version — never their email or id. `null` when their account is gone. */
            frozenBy?: {
                name?: string;
            } | null;
            /** @description On `IMPORT_INVALID` (422): every item of a bulk import that was refused. Nothing of the request was written. */
            items?: components["schemas"]["ContentImportFailure"][];
            /** @description On a structure create's `VALIDATION_ERROR` (atoms, molecules, document types): every refusal with its exact path (`atoms[2].condition.when`, `content[0].children[1].uuid`). `fields` then carries the same messages under the top-level body key. On `PUBLISH_CHECKS_FAILED` (422): every field that needs attention, as `PublishCheckIssue` (`atomSlug`, `label` and `rule` added). */
            issues?: {
                path: string;
                message: string;
                atomSlug?: string | null;
                label?: string;
                /** @enum {string} */
                rule?: "required" | "tooLong" | "tooShort";
            }[];
        };
        /** @description The nested shape middleware answers with — the token authenticator (401 `INVALID_API_TOKEN`, 403 `TOKEN_SCOPE_READ_ONLY`) and the raw design-token exports. Same fields as `Error`, one level down. */
        ErrorEnvelope: {
            error: components["schemas"]["Error"];
        };
        /** @description GET /orgs/{org_id}/token — `shapePublicToken`, the token's own organization (CMS-810) and `shapePublicFeatures` (`routes/public-org.js`, `routes/public-api.js`). */
        TokenWhoami: {
            token: {
                /** @description The 12-character display prefix — the only credential fragment that ever appears in a body. */
                prefix: string;
                title: string;
                /** @enum {string} */
                scope: "read" | "read_write";
                /**
                 * Format: uuid
                 * @description `null` for an organization-wide token.
                 */
                projectUuid: string | null;
                /** @description `null` for an organization-wide token, or for a narrowed token whose project was deleted. */
                projectSlug: string | null;
                /** Format: date-time */
                expiresAt: string | null;
            };
            org: {
                /** Format: uuid */
                uuid: string;
                /** @description The organization id used in `/orgs/{org_id}/…` paths and in Studio URLs. */
                slug: string | null;
                title: string | null;
            };
            /** @description The fixed public feature trio — never the organization's whole entitlement map. */
            features: {
                mcpServer: boolean;
                /** @description Whether this token may write today: `true` only when its scope is `read_write` AND the plan allows API writes, so a `read` token always answers `false`. The other two flags describe the plan. */
                apiTokensWrite: boolean;
                removeBranding: boolean;
            };
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description GET /token (CMS-687) — the TokenWhoami body, for a caller that does not know its organization yet (`routes/public-org.js`). */
        TokenWhoamiOrgless: {
            token: {
                /** @description The 12-character display prefix — the only credential fragment that ever appears in a body. */
                prefix: string;
                title: string;
                /** @enum {string} */
                scope: "read" | "read_write";
                /**
                 * Format: uuid
                 * @description `null` for an organization-wide token.
                 */
                projectUuid: string | null;
                /** @description `null` for an organization-wide token, or for a narrowed token whose project was deleted. */
                projectSlug: string | null;
                /** Format: date-time */
                expiresAt: string | null;
            };
            org: {
                /** Format: uuid */
                uuid: string;
                /** @description The organization id used in `/orgs/{org_id}/…` paths and in Studio URLs. */
                slug: string | null;
                title: string | null;
            };
            /** @description The fixed public feature trio — never the organization's whole entitlement map. */
            features: {
                mcpServer: boolean;
                /** @description Whether this token may write today: `true` only when its scope is `read_write` AND the plan allows API writes, so a `read` token always answers `false`. The other two flags describe the plan. */
                apiTokensWrite: boolean;
                removeBranding: boolean;
            };
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description `shapePublicProject` (`routes/public-org.js`). */
        Project: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
        };
        /** @description GET /orgs/{org_id}/projects — every live project for an organization-wide token; exactly its own for a project-narrowed one. */
        ProjectList: {
            results: components["schemas"]["Project"][];
            /** @description The TOTAL number of rows, not the page size. */
            count: number;
            /** @description The effective page size after clamping to the server maximum (50). */
            limit: number;
            offset: number;
            /** @description 1-based page number. */
            page: number;
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description A field definition — `shapePublicAtom` (`routes/atomic-atoms.js`). `uuid` is the key a version's `rootAtoms` and content nodes reference the atom by. The working view (`?status=draft`) adds `status`. */
        Atom: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            description: string | null;
            icon: string | null;
            category: string | null;
            /** @description The editor field type (e.g. `text`, `textarea`, `image`, `select`). */
            fieldType: string;
            /** @description Per-field-type options (choices, limits, …). */
            fieldConfig: {
                [key: string]: unknown;
            } | null;
            /**
             * @description `1` when the field holds an array of values.
             * @enum {integer}
             */
            multiple: 0 | 1;
            /** @description Any JSON value. */
            defaultValue: unknown;
        };
        /** @description GET …/atoms — every published atom in the project. */
        AtomList: {
            results: components["schemas"]["Atom"][];
            /** @description Equal to `results.length` — the list is never paginated. */
            count: number;
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        AtomRead: {
            atom: components["schemas"]["Atom"];
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description A reusable content block — `shapePublicMolecule` (`routes/molecules.js`). The working view (`?status=draft`) adds `status`. */
        Molecule: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            description: string | null;
            icon: string | null;
            /** @description The molecule's content tree (nodes keyed by atom slug/uuid). */
            content: unknown[] | Record<string, never> | null;
            /** @description The atoms an instance of this molecule carries, in editor order — a content node's `atoms` map is keyed by these atoms' slugs. */
            atoms: components["schemas"]["RootAtomBinding"][];
            /** @description Uuids of the molecules that may nest inside this one (a node's `children`) — resolve against `/molecules`. */
            supports: string[];
        };
        /** @description A catalogue atom — `atomItem` (`library/index.js`). */
        LibraryAtom: {
            /** @enum {string} */
            kind: "atom";
            slug: string;
            title: string;
            description: string;
            icon: string | null;
            category: string;
            fieldType: string;
            /** @enum {integer} */
            multiple: 0 | 1;
        };
        /** @description A catalogue molecule — `moleculeItem` (`library/index.js`). */
        LibraryMolecule: {
            /** @enum {string} */
            kind: "molecule";
            slug: string;
            title: string;
            description: string;
            icon: string | null;
            group: string;
            groupTitle: string;
            /** @description The atoms it binds, in editor order. */
            atoms: components["schemas"]["LibraryBoundAtom"][];
            /** @description Slugs of the molecules that may nest inside it. */
            supports: string[];
            /** @description The full closure an insert brings in, minus the molecule itself. */
            dependencies: components["schemas"]["LibraryItemRef"][];
        };
        /** @description A catalogue atom as a molecule, document type or taxonomy binds it. */
        LibraryBoundAtom: components["schemas"]["LibraryAtom"] & {
            required: boolean;
            locked: boolean;
        };
        /** @description A catalogue document type (CMS-883) — `doctypeItem` (`library/index.js`). Inserting it brings its root atoms, the molecules it supports (with their atoms and children) and, unless the item says `taxonomies: false`, its taxonomies with their starter terms. */
        LibraryDoctype: {
            /** @enum {string} */
            kind: "doctype";
            slug: string;
            title: string;
            titlePlural: string;
            description: string;
            icon: string | null;
            /** @description Its root atoms, in editor order. */
            atoms: components["schemas"]["LibraryBoundAtom"][];
            /** @description Slugs of the molecules a document of this type may hold. */
            supports: string[];
            /** @description The starting blocks a new document gets, in order. */
            preset: components["schemas"]["LibraryPresetEntry"][];
            /** @description Slugs of the catalogue taxonomies it offers. */
            taxonomies: string[];
            /** @description The full closure an insert brings in, minus the document type itself. */
            dependencies: components["schemas"]["LibraryItemRef"][];
        };
        /** @description A catalogue taxonomy (CMS-883) — `taxonomyItem` (`library/index.js`). Inserting it brings its starter terms; a term the project already has by slug is reused. */
        LibraryTaxonomy: {
            /** @enum {string} */
            kind: "taxonomy";
            slug: string;
            title: string;
            titlePlural: string;
            description: string;
            icon: string | null;
            /** @description A term's root atoms, in editor order. */
            atoms: components["schemas"]["LibraryBoundAtom"][];
            /** @description Slugs of the molecules a term may hold. */
            supports: string[];
            /** @description A new term's starting blocks. */
            preset: components["schemas"]["LibraryPresetEntry"][];
            /** @description The starter terms, a parent before its children. */
            terms: {
                slug: string;
                title: string;
                icon: string | null;
                /** @description The parent term's slug, or null for a top-level term. */
                parent: string | null;
            }[];
            /** @description The full closure an insert brings in, minus the taxonomy itself. */
            dependencies: components["schemas"]["LibraryItemRef"][];
        };
        LibraryPresetEntry: {
            /** @description A supported molecule. */
            slug: string;
            count: number;
        };
        LibraryItemRef: {
            /** @enum {string} */
            kind: "atom" | "molecule" | "doctype" | "taxonomy";
            slug: string;
            /** @description A `doctype` item only: `false` leaves its taxonomies out. Defaults to `true`. */
            taxonomies?: boolean;
        };
        /** @description GET …/library — `listLibrary` (`library/index.js`). */
        LibraryCatalogue: {
            version: number;
            locale: string;
            groups: {
                slug: string;
                title: string;
            }[];
            atoms: components["schemas"]["LibraryAtom"][];
            molecules: components["schemas"]["LibraryMolecule"][];
            doctypes: components["schemas"]["LibraryDoctype"][];
            taxonomies: components["schemas"]["LibraryTaxonomy"][];
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        LibraryPlanRow: {
            /** @enum {string} */
            kind: "atom" | "molecule" | "doctype" | "taxonomy" | "term";
            slug: string;
            /** @enum {string} */
            action: "add" | "reuse" | "publish";
            /**
             * Format: uuid
             * @description The target row. Absent from a plan's `add` rows (the row does not exist yet) and from its `publish` rows when the token cannot read drafts.
             */
            uuid?: string;
        };
        /** @description The plan (GET …/library/plan) or the result (POST …/library/insert) — `shapeResult` (`atom-library-service.js`). */
        LibraryPlan: {
            dryRun: boolean;
            applied: boolean;
            /** @description Every row of the closure: atoms, molecules, document types, taxonomies, then terms. */
            rows: components["schemas"]["LibraryPlanRow"][];
            /** @description How many rows of each kind take each action. Every count is present, 0 included. */
            tables: {
                atoms: {
                    add: number;
                    reuse: number;
                    publish: number;
                };
                molecules: {
                    add: number;
                    reuse: number;
                    publish: number;
                };
                taxonomies: {
                    add: number;
                    reuse: number;
                    publish: number;
                };
                terms: {
                    add: number;
                    reuse: number;
                    publish: number;
                };
                doctypes: {
                    add: number;
                    reuse: number;
                    publish: number;
                };
            };
            /** @description Every slug involved, the requested items and their dependencies — `resolveClosure` (`library/index.js`). Each list puts a dependency before what needs it (a supported child molecule before its parent, a taxonomy before the document type that offers it); `atoms` is in the order they were reached. A kind with none is an empty array. */
            closure: {
                atoms: string[];
                molecules: string[];
                taxonomies: string[];
                doctypes: string[];
            };
            inserted: components["schemas"]["LibraryPlanRow"][];
            reused: components["schemas"]["LibraryPlanRow"][];
            published: components["schemas"]["LibraryPlanRow"][];
            /** @description Reused items whose shape differs from the library's: an atom of another field type, or a molecule binding other atoms. The new rows bind the project's item as it is; nothing is overwritten. A draft is never a conflict, since the insert publishes it. */
            conflicts: {
                /** @enum {string} */
                kind: "atom" | "molecule";
                slug: string;
                /** @enum {string} */
                reason: "shape";
                /** @description Slugs of the inserted document types that use the item. */
                affects: string[];
            }[];
            /** @description The plan's document-type and taxonomy caps, counting the additions only. `ok: false` carries the `LIMIT_EXCEEDED` error the insert would answer. An insert that went through always says `ok: true`. */
            limits: {
                ok: boolean;
                error?: components["schemas"]["Error"];
            };
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        LibraryInsert: {
            items: components["schemas"]["LibraryItemRef"][];
        };
        /** @description GET …/molecules — every published molecule in the project. */
        MoleculeList: {
            results: components["schemas"]["Molecule"][];
            /** @description Equal to `results.length` — the list is never paginated. */
            count: number;
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        MoleculeRead: {
            molecule: components["schemas"]["Molecule"];
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description An atom binding on a document type, taxonomy (its root atoms) or molecule, in editor order (`rootAtomBindingsColumn`, `queries/helpers/structure-aggregates.js`). Resolve `uuid` against `/atoms`. */
        RootAtomBinding: {
            /** Format: uuid */
            uuid: string;
            /** @description Any JSON value. */
            defaultValue: unknown;
            /** @enum {integer} */
            locked: 0 | 1;
            /** @enum {integer} */
            required: 0 | 1;
            /** @description Visibility condition, when one is set. */
            condition?: Record<string, never> | string | null;
        };
        TaxonomySummary: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            titlePlural: string | null;
            icon: string | null;
        };
        DocumentTypeSummary: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            titlePlural: string | null;
            icon: string | null;
        };
        /** @description `shapePublicDocumentType` (`services/public-doctype-service.js`). The preset editor content tree is deliberately not served. */
        DocumentType: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            titlePlural: string | null;
            description: string | null;
            icon: string | null;
            /**
             * @description `published`, or `draft` in the working view (`?status=draft`).
             * @enum {string}
             */
            status: "draft" | "published";
            /** @enum {integer} */
            versioningEnabled: 0 | 1;
            /**
             * @description What a publish does while fields need attention (an empty required field, a text outside its length limits): `warn` publishes and lists them in `warnings`, `block` refuses with 422 `PUBLISH_CHECKS_FAILED`.
             * @enum {string}
             */
            publishChecks: "warn" | "block";
            /** Format: date-time */
            dateCreated: string;
            /** Format: date-time */
            dateModified: string;
            /** @description The preset tree — served in the working view only (`?status=draft`), for an author about to replace it. */
            content?: unknown[] | null;
            atoms: components["schemas"]["RootAtomBinding"][];
            /** @description Uuids of the molecules a document of this type may nest — resolve against `/molecules`. */
            supports: string[];
            /** @description Published documents of this type. */
            documentCount: number;
            /** @description The taxonomies this document type offers. */
            taxonomies: components["schemas"]["TaxonomySummary"][];
        };
        /** @description GET …/doctypes — every published document type in the project. */
        DocumentTypeList: {
            results: components["schemas"]["DocumentType"][];
            /** @description Equal to `results.length` — the list is never paginated. */
            count: number;
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        DocumentTypeRead: {
            documentType: components["schemas"]["DocumentType"];
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description One atom bound into a molecule or document type, in editor order. */
        AtomBindingWrite: {
            /**
             * Format: uuid
             * @description A published atom of this project (`GET …/atoms`). Each atom once.
             */
            uuid: string;
            /** @description This binding's default — a value of the atom's own field shape (see `AtomWrite.defaultValue`). */
            defaultValue?: unknown;
            /** @enum {boolean|integer} */
            locked?: true | false | 0 | 1;
            /** @enum {boolean|integer} */
            required?: true | false | 0 | 1;
            /** @description Show this field only while a sibling binding matches: `{ when: <uuid of another atom in this list>, operator: equals | notEquals | isEmpty | isNotEmpty, value? }` (`value` required for equals / notEquals). */
            condition?: {
                /** Format: uuid */
                when?: string;
                /** @enum {string} */
                operator?: "equals" | "notEquals" | "isEmpty" | "isNotEmpty";
                value?: unknown;
            } | null;
        };
        /** @description A molecule instance in a preset content tree. Every node is given a fresh `key`. */
        PresetNode: {
            /**
             * Format: uuid
             * @description The molecule TEMPLATE uuid — at the top a molecule the parent `supports`, below a node a molecule its molecule supports.
             */
            uuid: string;
            /** @description The block's name, shown in Studio's outline. Trimmed; omitted or blank, it is the molecule's title. */
            title?: string;
            /** @description Values keyed by the molecule's bound atom SLUGS. */
            atoms?: {
                [key: string]: unknown;
            };
            /** @description Nested nodes, same shape. */
            children?: {
                [key: string]: unknown;
            }[];
        };
        AtomWrite: {
            title: string;
            /** @description Omit to derive a unique slug from the title. Supplied, it is used as-is — a collision is a 409 `SLUG_CONFLICT`. */
            slug?: string;
            description?: string;
            /** @description A Material Design Icons name. */
            icon?: string;
            /**
             * @description Only a published atom can be bound into a molecule or document type.
             * @default draft
             * @enum {string}
             */
            status?: "draft" | "published";
            /** @enum {string} */
            fieldType: "text" | "textarea" | "html" | "markdown" | "json" | "number" | "color" | "token" | "image" | "select" | "range" | "spacing" | "date" | "time" | "datetime" | "boolean" | "icon" | "link" | "video" | "file" | "email" | "tel" | "slug" | "reference" | "term";
            /**
             * @description Editor layout: `style` atoms edit in the right rail, `content` / `media` in the canvas.
             * @default content
             * @enum {string}
             */
            category?: "style" | "content" | "media";
            /**
             * @description An array of values instead of one. Not supported by `token`.
             * @default false
             * @enum {boolean|integer}
             */
            multiple?: true | false | 0 | 1;
            /** @description Only the keys the field type reads: text / textarea `minLength`, `maxLength` (whole numbers of characters, counted in Unicode code points so an emoji is one; `minLength` ≤ `maxLength`; each item of a `multiple` field; a document draft may hold a value outside them, Studio flags it); select `options` (required — `[{ value, text?, selected? }]` or strings); number / range `min`, `max`, `step`; html `toolbar` (the toolbar switches, `headings: [1–6]`); image `dragDropEnabled`; image / file / video `maxFileSizeBytes`; token `tokenType` (required — `radius`, `elevation` or `typography`: the design-token type the field picks from); spacing `allowCustom` (default `true`; `false` limits every side to a step of the spacing scale); icon `iconSet` (`mdi` (the default) or `lucide`: the icon set the field picks from); time / datetime `step` (minutes, 1–60: the picker's step); datetime `timeZone` (an IANA zone such as `America/Chicago`: the zone Studio works the offset out in; without it Studio offers a zone picker); reference `documentTypes` (document type slugs or uuids of this project the field may point at, stored as uuids; empty or absent = any type); term `taxonomy` (required — the slug or uuid of the one taxonomy of this project the field picks terms from, stored as its uuid; a taxonomy a term field names cannot be trashed or unpublished). Any other key is refused. */
            fieldConfig?: {
                [key: string]: unknown;
            };
            /** @description A value of the field's shape: a string for text-like types (a safe link for `link`; for text / textarea, within `minLength` / `maxLength`); for time, a 24-hour `"HH:MM"` (`00:00`–`23:59`); for datetime, an RFC 3339 date-time with an offset and `:00` seconds, such as `"2027-03-14T19:00:00-05:00"`, stored exactly as sent; for icon, an icon name of the field's `iconSet`: `mdi-<name>` (Material Design Icons, e.g. `mdi-star`) or `lucide:<name>` (Lucide, e.g. `lucide:star`); for color, a CSS colour string or `{ "token": "<slug>" }` naming one of the project's published colour roles; for token, `{ "token": "<slug>" }` naming one of the project's published tokens of the field's `tokenType`; a number for number / range, within `min` / `max`; a boolean; one of the option values for select; `{ top?, right?, bottom?, left? }` for spacing, each side a number of pixels or `{ "token": "<slug>" }` naming one of the project's published spacing steps (steps only when `allowCustom` is `false`); an array of media uuids (or video URLs) for image / file / video; an array of document uuids for reference, and of term uuids for term (one at most unless `multiple`). An array of those when `multiple`. */
            defaultValue?: unknown;
        };
        MoleculeWrite: {
            title: string;
            /** @description Omit to derive a unique slug from the title. */
            slug?: string;
            description?: string;
            icon?: string;
            /**
             * @description Only a published molecule can be supported by another molecule or a document type.
             * @default draft
             * @enum {string}
             */
            status?: "draft" | "published";
            atoms?: components["schemas"]["AtomBindingWrite"][];
            /** @description Published molecules of this project that may nest inside this one. */
            supports?: string[];
            /** @description The preset tree a fresh use of this molecule starts from — top-level nodes must be molecules in `supports`. */
            content?: components["schemas"]["PresetNode"][];
        };
        DocumentTypeWrite: {
            title: string;
            titlePlural?: string;
            /** @description Omit to derive a unique slug from the title. */
            slug?: string;
            description?: string;
            icon?: string;
            /**
             * @description Never `trashed` on the public surface — a trashed row is a plain 404.
             * @default draft
             * @enum {string}
             */
            status?: "draft" | "published";
            /**
             * @description Keep a version history (fork on publish).
             * @default true
             * @enum {boolean|integer}
             */
            versioningEnabled?: true | false | 0 | 1;
            /**
             * @description What a publish of a document of this type does while fields need attention: `warn` publishes and reports them, `block` refuses. Switching to `block` unpublishes nothing; it applies from the next publish.
             * @default warn
             * @enum {string}
             */
            publishChecks?: "warn" | "block";
            /** @description The root atoms (top-level fields) of a document of this type. */
            atoms?: components["schemas"]["AtomBindingWrite"][];
            /** @description Published molecules a document's content tree may hold at the top level. */
            supports?: string[];
            /** @description Published taxonomies of this project a document may be tagged in. */
            taxonomies?: string[];
            /** @description The preset tree every new document starts from — top-level nodes must be molecules in `supports`. */
            content?: components["schemas"]["PresetNode"][];
        };
        AtomCreated: {
            atom: components["schemas"]["Atom"] & {
                /**
                 * @description Never `trashed` on the public surface — a trashed row is a plain 404.
                 * @enum {string}
                 */
                status: "draft" | "published";
            };
        };
        MoleculeCreated: {
            molecule: components["schemas"]["Molecule"] & {
                /**
                 * @description Never `trashed` on the public surface — a trashed row is a plain 404.
                 * @enum {string}
                 */
                status: "draft" | "published";
            };
        };
        /** @description The document type as the working-view read (`GET …/doctypes/{slug}?status=draft`) serves it. */
        DocumentTypeCreated: {
            documentType: components["schemas"]["DocumentType"];
        };
        /** @description `shapePublicSetting` (`routes/settings.js`) — an admin-defined config field with its configured value. */
        Setting: {
            slug: string;
            title: string;
            description: string | null;
            fieldType: string;
            /** @enum {integer} */
            multiple: 0 | 1;
            /** @description The configured value — any JSON value, `null` when unset. */
            value: unknown;
        };
        /** @description GET …/settings — every published setting in the project. */
        SettingList: {
            results: components["schemas"]["Setting"][];
            /** @description Equal to `results.length` — the list is never paginated. */
            count: number;
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        SettingRead: {
            setting: components["schemas"]["Setting"];
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description A `color` token value expanded into every common format (`expandColor`, `requests/utilities/cast-design-token-results.js`). */
        ColorValue: {
            /** @example #6750A4 */
            hex: string;
            /** @example #6750A4FF */
            hexa: string;
            /** @example rgb(103, 80, 164) */
            rgb: string;
            /** @example rgba(103, 80, 164, 1) */
            rgba: string;
            /** @example hsl(256, 34%, 48%) */
            hsl: string;
            /** @example hsla(256, 34%, 48%, 1) */
            hsla: string;
            components: {
                r: number;
                g: number;
                b: number;
                a: number;
            };
        };
        /** @description A published design token row (`design_tokens`, cast by `castDesignTokenRow`). `schemeValues` maps scheme slug → value: a `ColorValue` for `color` tokens, the stored value verbatim for other token types; `schemeValuesRaw` keeps the stored strings. */
        DesignToken: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            description?: string | null;
            icon?: string | null;
            /**
             * @description `draft` only in the `status=draft` working view.
             * @enum {string}
             */
            status: "published" | "draft";
            sortOrder?: number | null;
            /** @description `color`, `typography`, `radius`, `elevation`, `state`, `motion`, `font-family`, `spacing` or `component`. */
            designTokenType: string;
            tokenCategory?: string | null;
            materialRole?: string | null;
            component?: string | null;
            componentCategory?: string | null;
            valueSource?: string | null;
            schemeValues: {
                [key: string]: components["schemas"]["ColorValue"] | string | {
                    [key: string]: unknown;
                } | null;
            };
            schemeValuesRaw: {
                [key: string]: unknown;
            };
            /** @description Color roles only: the schemes whose value is a tone of a reference palette, scheme slug → `{ palette, tone }`. The tone follows the theme: regenerating resolves it again. `schemeValues` always holds the resolved hex; `{}` when no scheme is linked. */
            schemeRefs?: {
                [key: string]: {
                    /** @enum {string} */
                    palette: "primary" | "secondary" | "tertiary" | "neutral" | "neutral-variant" | "error";
                    tone: number;
                };
            };
            /** @description Font-family sets only: the web font URLs the CSS export loads for the set. Absent on every other token type. */
            fontUrls?: {
                /** @description An `https://` URL. A stylesheet (e.g. a Google Fonts `css2` URL) is loaded with `@import`; a font file (`.woff2`, `.woff`, `.ttf`, `.otf`) gets an `@font-face` rule with `font-display: swap`, declared under the first family of the set's stack. */
                url: string;
                /** @description Font files only: the `font-weight` of the file, `400`, or a variable font's range, `100 900`. */
                weight?: string;
                /**
                 * @description Font files only: the `font-style` of the file.
                 * @enum {string}
                 */
                style?: "normal" | "italic";
            }[];
            /** Format: date-time */
            dateCreated?: string;
            /** Format: date-time */
            dateModified?: string;
        } & {
            [key: string]: unknown;
        };
        /** @description At least one of `tokens`, `create` and `trash`, at most 200 entries in all. The batch is one change: a typography role may name a set created in the same call, and a set may be trashed when the same call points its last roles elsewhere. */
        DesignTokenEdits: {
            tokens?: {
                /** @description An existing token of this project. */
                slug: string;
                /** @description Merged into the stored map: scheme slug → hex or a palette tone `{ "palette": "primary", "tone": 30 }` (color roles), tone → hex (palettes), or `default` → the value (every other type). A palette tone (any whole tone 0–100 of `primary`, `secondary`, `tertiary`, `neutral`, `neutral-variant` or `error`) is stored as its hex and stays linked: changing the theme resolves it again. A hex unlinks its scheme. */
                schemeValues?: {
                    [key: string]: unknown;
                };
                /** @enum {string} */
                status?: "draft" | "published";
                /**
                 * @description Color tokens only. `generated` regenerates the color from the theme.
                 * @enum {string}
                 */
                valueSource?: "generated" | "manual";
                /** @description Font-family sets only: the set's name. */
                title?: string;
                /** @description Font-family sets only: the set's web font URLs. Replaces the whole list — send every URL the set keeps, or `[]` to clear it. */
                fontUrls?: {
                    /** @description An `https://` URL. A stylesheet (e.g. a Google Fonts `css2` URL) is loaded with `@import`; a font file (`.woff2`, `.woff`, `.ttf`, `.otf`) gets an `@font-face` rule with `font-display: swap`, declared under the first family of the set's stack. */
                    url: string;
                    /** @description Font files only: the `font-weight` of the file, `400`, or a variable font's range, `100 900`. */
                    weight?: string;
                    /**
                     * @description Font files only: the `font-style` of the file.
                     * @enum {string}
                     */
                    style?: "normal" | "italic";
                }[];
            }[];
            /** @description New font-family sets — the only design tokens a project adds itself. No other type can be created. */
            create?: {
                /** @enum {string} */
                designTokenType: "font-family";
                /** @description The set's name, e.g. `Mono`. */
                title: string;
                /** @description Optional. Defaults to the slugified title, with `-2`, `-3`… when taken. A slug you name must be free. The set exports as `--md-sys-font-family-<slug>`. */
                slug?: string;
                schemeValues: {
                    /** @description The CSS font stack, e.g. `"JetBrains Mono", ui-monospace, monospace`. */
                    default: string;
                };
                /** @description Optional: where the set's fonts load from. The CSS export then loads them itself. */
                fontUrls?: {
                    /** @description An `https://` URL. A stylesheet (e.g. a Google Fonts `css2` URL) is loaded with `@import`; a font file (`.woff2`, `.woff`, `.ttf`, `.otf`) gets an `@font-face` rule with `font-display: swap`, declared under the first family of the set's stack. */
                    url: string;
                    /** @description Font files only: the `font-weight` of the file, `400`, or a variable font's range, `100 900`. */
                    weight?: string;
                    /**
                     * @description Font files only: the `font-style` of the file.
                     * @enum {string}
                     */
                    style?: "normal" | "italic";
                }[];
                /**
                 * @default published
                 * @enum {string}
                 */
                status?: "draft" | "published";
            }[];
            /** @description Slugs of font-family sets to remove. A set a typography role or a component token still names is refused (422); point those at another set first, in this call or an earlier one. No other type can be trashed. */
            trash?: string[];
        };
        DesignTokenEditResult: {
            /** @description The changed tokens as stored now. */
            tokens: ({
                slug?: string;
                title?: string;
                designTokenType?: string;
                component?: string;
                /** @enum {string} */
                status?: "draft" | "published";
                /** @enum {string} */
                valueSource?: "generated" | "manual";
                schemeValues?: {
                    [key: string]: unknown;
                };
                /** @description Color roles only: the schemes whose value is a tone of a reference palette, scheme slug → `{ palette, tone }`. The tone follows the theme: regenerating resolves it again. `schemeValues` always holds the resolved hex; `{}` when no scheme is linked. */
                schemeRefs?: {
                    [key: string]: {
                        /** @enum {string} */
                        palette: "primary" | "secondary" | "tertiary" | "neutral" | "neutral-variant" | "error";
                        tone: number;
                    };
                };
                /** @description A font-family set's web font URLs. */
                fontUrls?: {
                    /** @description An `https://` URL. A stylesheet (e.g. a Google Fonts `css2` URL) is loaded with `@import`; a font file (`.woff2`, `.woff`, `.ttf`, `.otf`) gets an `@font-face` rule with `font-display: swap`, declared under the first family of the set's stack. */
                    url: string;
                    /** @description Font files only: the `font-weight` of the file, `400`, or a variable font's range, `100 900`. */
                    weight?: string;
                    /**
                     * @description Font files only: the `font-style` of the file.
                     * @enum {string}
                     */
                    style?: "normal" | "italic";
                }[];
            } & {
                [key: string]: unknown;
            })[];
            /** @description The font-family sets the call created, as stored. */
            created: ({
                slug?: string;
                title?: string;
                designTokenType?: string;
                /** @enum {string} */
                status?: "draft" | "published";
                schemeValues?: {
                    [key: string]: unknown;
                };
                /** @description A font-family set's web font URLs. */
                fontUrls?: {
                    /** @description An `https://` URL. A stylesheet (e.g. a Google Fonts `css2` URL) is loaded with `@import`; a font file (`.woff2`, `.woff`, `.ttf`, `.otf`) gets an `@font-face` rule with `font-display: swap`, declared under the first family of the set's stack. */
                    url: string;
                    /** @description Font files only: the `font-weight` of the file, `400`, or a variable font's range, `100 900`. */
                    weight?: string;
                    /**
                     * @description Font files only: the `font-style` of the file.
                     * @enum {string}
                     */
                    style?: "normal" | "italic";
                }[];
            } & {
                [key: string]: unknown;
            })[];
            /** @description The slugs of the font-family sets the call trashed. */
            trashed: string[];
            updated: number;
            /** @description Entries in `tokens` that matched what was stored. */
            unchanged: number;
            /** @description Present when a color was handed back to the generator. */
            regenerated?: {
                generated?: number;
                skipped?: number;
            };
        } & {
            [key: string]: unknown;
        };
        DesignTheme: {
            /** @description #RRGGBB — what every palette is generated from. */
            sourceColor?: string | null;
            /** @description The M3 scheme variant (`tonalSpot`, `vibrant`, …). */
            variant?: string;
            secondaryColor?: string | null;
            tertiaryColor?: string | null;
            neutralColor?: string | null;
        };
        DesignThemeRead: {
            theme: components["schemas"]["DesignTheme"];
            variants: string[];
        } & {
            [key: string]: unknown;
        };
        DesignThemeWrite: {
            /** @description #RRGGBB. */
            sourceColor?: string;
            variant?: string;
            /** @description #RRGGBB, or null / "" to clear. */
            secondaryColor?: string | null;
            tertiaryColor?: string | null;
            neutralColor?: string | null;
        };
        DesignThemeResult: {
            theme: components["schemas"]["DesignTheme"];
            /** @description Palette and color-role tokens written. */
            generated: number;
            /** @description Manual color overrides left alone. */
            skipped: number;
        } & {
            [key: string]: unknown;
        };
        /** @description GET …/design-tokens — every published token, optionally filtered by `?token_type=`. */
        DesignTokenList: {
            results: components["schemas"]["DesignToken"][];
            /** @description Equal to `results.length` — the list is never paginated. */
            count: number;
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description A published design token scheme row (`design_token_schemes`). A missing key in a token's `schemeValues` inherits from `baseSchemeSlug`. */
        DesignTokenScheme: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            description?: string | null;
            icon?: string | null;
            /** @enum {string} */
            status: "published";
            sortOrder?: number | null;
            designTokenType: string;
            baseSchemeSlug?: string | null;
            /** @description `light` / `dark` for color schemes. */
            mode?: string | null;
            contrastLevel?: string | number | null;
            /** @description A custom colour scheme generated from its own colour: the source hex (`#c62828`). Every colour role's value for this scheme comes from the generator's sub-scheme for `mode` × `contrastLevel`. Empty for the six built-in schemes, which follow the project theme, and for a scheme coloured by hand. */
            sourceColor?: string | null;
            /** @description The M3 scheme variant a generated scheme uses (`tonalSpot`, `vibrant`, …). Read only when `sourceColor` is set. */
            variant?: string | null;
            /** Format: date-time */
            dateCreated?: string;
            /** Format: date-time */
            dateModified?: string;
        } & {
            [key: string]: unknown;
        };
        /** @description GET …/design-token-schemes — every published scheme. */
        DesignTokenSchemeList: {
            results: components["schemas"]["DesignTokenScheme"][];
            /** @description Equal to `results.length` — the list is never paginated. */
            count: number;
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description The W3C Design Tokens Community Group JSON (`toW3CTokens`, `services/design-token-export.js`): nested groups of `{ $type, $value }` leaves. Organizations without `removeBranding` carry the stamp in the top-level `$description`. */
        W3CDesignTokens: {
            $description?: string;
        } & {
            [key: string]: unknown;
        };
        /** @description The ten-field public version envelope shared by documents and terms — `shapePublicVersion` (`services/public-read-helpers.js`). */
        Version: {
            /** Format: uuid */
            uuid: string;
            title: string | null;
            description: string | null;
            /**
             * @description Never `trashed` on the public surface — a trashed row is a plain 404.
             * @enum {string}
             */
            status: "draft" | "published";
            /** @enum {string|null} */
            versionType: "version" | "template" | null;
            /** Format: date-time */
            dateCreated: string;
            /** Format: date-time */
            dateModified: string;
            /** Format: date-time */
            datePublished: string | null;
            /** @description The content tree: an array of nodes keyed by atom/molecule slugs, each with the block's `title` (its name in Studio; missing on content saved before every write named its blocks). `null` when the version has no content. */
            content: {
                [key: string]: unknown;
            }[] | null;
            rootAtoms: components["schemas"]["ProjectedRootAtom"][];
        };
        /** @description A root-atom VALUE projected against the container's current bindings (`projectVersionRootAtoms`, `queries/helpers/doctype-root-for-version.js`): atoms the type dropped are omitted, atoms it added surface with their default. Resolve `uuid` against `/atoms`. */
        ProjectedRootAtom: {
            /** Format: uuid */
            uuid: string;
            /** @description Any JSON value. An image field holds image uuid(s) — look them up in `referencedImages`. A file field holds media uuid(s) — look them up in `referencedFiles`; a non-uuid string there is an external URL written before file fields picked from the media library. A video field holds video uuid(s) — also in `referencedFiles` — and/or external video URLs (YouTube, Vimeo, …) as non-uuid strings. A color field holds a CSS colour string or `{ "token": "<slug>" }`, and a token field `{ "token": "<slug>" }` — look the slug up in `referencedTokens`. A time field holds a 24-hour `"HH:MM"` (wall-clock time, no zone), and a datetime field an RFC 3339 date-time with its offset, such as `"2027-03-14T19:00:00-05:00"`, exactly as it was written. A reference field holds an array of document uuids in the author's order — look each up in `referencedDocuments`; the array is filtered to the documents this read may show, so a draft or trashed target never appears in it. A term field holds an array of taxonomy term uuids in the author's order — look each up in `referencedTerms`, filtered the same way. */
            value: unknown;
            /** @enum {integer} */
            locked: 0 | 1;
            /** @enum {integer} */
            required: 0 | 1;
            /** @description The binding's visibility condition, `null` when it has none. */
            condition: Record<string, never> | string | null;
        };
        /** @description The public image shape — `shapePublicImage` (`routes/media.js`). `cdnUrl` and the thumbnails are absolute URLs: permanent CDN addresses for `public` media, signed ones that expire at `urlExpiresAt` for `private` media. */
        Image: {
            /** Format: uuid */
            uuid: string;
            title: string | null;
            alt: string | null;
            /** @description The credit or attribution set on the item in the media library (for example the photographer or agency), to show beside it. An empty string when none is set. */
            credit: string;
            mime: string;
            sizeBytes: number;
            width: number | null;
            height: number | null;
            /**
             * Format: uri
             * @description The address to show the media from. The stored file itself, except for a TIFF (`mime` `image/tiff`): browsers do not show TIFF, so this is its WebP web version, at most 2560 px wide.
             */
            cdnUrl: string;
            /**
             * Format: uri
             * @description The stored file, byte for byte as it was uploaded: the address to download it from. The same as `cdnUrl` for everything but a TIFF.
             */
            originalUrl: string;
            /**
             * Format: uri
             * @description `null` until the async thumbnail job has run.
             */
            thumb256Url: string | null;
            /** Format: uri */
            thumb1024Url: string | null;
            /** @description The image at preset widths — `sm` 320, `md` 768, `lg` 1280, `xl` 1920 px (`services/image-presets.js`). On Hypervalent's CDN a JPEG, PNG, WebP or GIF preset is resized at the edge, never enlarged, and served as AVIF or WebP when the browser accepts it. A TIFF's presets are resized from its web version, never from the TIFF. Anything the CDN does not resize (SVG, AVIF, files, videos, very large images, `private` media) and deploys without edge resizing get the smallest stored thumbnail at least that wide, else `cdnUrl`; for a non-image every preset is `cdnUrl`. */
            presets: {
                /** Format: uri */
                sm: string;
                /** Format: uri */
                md: string;
                /** Format: uri */
                lg: string;
                /** Format: uri */
                xl: string;
            };
            /**
             * @description `public`: the URLs are permanent CDN addresses. `private`: nothing serves the media without a signature, so every URL here is signed and stops working at `urlExpiresAt`.
             * @enum {string}
             */
            visibility: "public" | "private";
            /**
             * Format: date-time
             * @description When the URLs in this object stop working, for `private` media; `null` for `public` media, whose URLs do not expire. Do not store a signed URL: store the `uuid` and read it again. Each read answers fresh URLs.
             */
            urlExpiresAt: string | null;
            /** Format: date-time */
            dateCreated: string;
            /** @description `true` when an upload matched an existing image by content hash and the existing row was returned. A match in the trash is restored first. */
            deduped: boolean;
        };
        /** @description An image referenced by a version's image fields (content or root atoms), — `shapeReferencedImage` (`queries/images/cast-image-row.js`). The `Image` fields except `deduped`, which only an upload answers. */
        ReferencedImage: {
            /** Format: uuid */
            uuid: string;
            title: string | null;
            alt: string | null;
            /** @description The credit or attribution set on the item in the media library (for example the photographer or agency), to show beside it. An empty string when none is set. */
            credit: string;
            mime: string;
            sizeBytes: number;
            width: number | null;
            height: number | null;
            /**
             * Format: uri
             * @description The address to show the media from. The stored file itself, except for a TIFF (`mime` `image/tiff`): browsers do not show TIFF, so this is its WebP web version, at most 2560 px wide.
             */
            cdnUrl: string;
            /**
             * Format: uri
             * @description The stored file, byte for byte as it was uploaded: the address to download it from. The same as `cdnUrl` for everything but a TIFF.
             */
            originalUrl: string;
            /**
             * Format: uri
             * @description `null` until the async thumbnail job has run.
             */
            thumb256Url: string | null;
            /** Format: uri */
            thumb1024Url: string | null;
            /** @description The image at preset widths — `sm` 320, `md` 768, `lg` 1280, `xl` 1920 px (`services/image-presets.js`). On Hypervalent's CDN a JPEG, PNG, WebP or GIF preset is resized at the edge, never enlarged, and served as AVIF or WebP when the browser accepts it. A TIFF's presets are resized from its web version, never from the TIFF. Anything the CDN does not resize (SVG, AVIF, files, videos, very large images, `private` media) and deploys without edge resizing get the smallest stored thumbnail at least that wide, else `cdnUrl`; for a non-image every preset is `cdnUrl`. */
            presets: {
                /** Format: uri */
                sm: string;
                /** Format: uri */
                md: string;
                /** Format: uri */
                lg: string;
                /** Format: uri */
                xl: string;
            };
            /**
             * @description `public`: the URLs are permanent CDN addresses. `private`: nothing serves the media without a signature, so every URL here is signed and stops working at `urlExpiresAt`.
             * @enum {string}
             */
            visibility: "public" | "private";
            /**
             * Format: date-time
             * @description When the URLs in this object stop working, for `private` media; `null` for `public` media, whose URLs do not expire. Do not store a signed URL: store the `uuid` and read it again. Each read answers fresh URLs.
             */
            urlExpiresAt: string | null;
            /** Format: date-time */
            dateCreated: string;
        };
        /** @description A media-library file or video referenced by a version's file or video fields (content or root atoms) — `shapeReferencedFile` (`queries/images/cast-image-row.js`). `url` is the absolute URL: a permanent CDN address for a `public` file, a signed one that expires at `urlExpiresAt` for a `private` file. */
        ReferencedFile: {
            /** Format: uuid */
            uuid: string;
            title: string | null;
            /** Format: uri */
            url: string;
            /** @description The name the file was uploaded with. */
            filename: string;
            /** @description The sniffed type, e.g. `application/pdf`. */
            mime: string;
            /** @description Bytes. */
            size: number;
            /** @description The credit or attribution set on the item in the media library (for example the photographer or agency), to show beside it. An empty string when none is set. */
            credit: string;
            /**
             * @description `public`: the URLs are permanent CDN addresses. `private`: nothing serves the media without a signature, so every URL here is signed and stops working at `urlExpiresAt`.
             * @enum {string}
             */
            visibility: "public" | "private";
            /**
             * Format: date-time
             * @description When the URLs in this object stop working, for `private` media; `null` for `public` media, whose URLs do not expire. Do not store a signed URL: store the `uuid` and read it again. Each read answers fresh URLs.
             */
            urlExpiresAt: string | null;
        };
        /** @description A published design token referenced by a version's color or token fields, or a side of its spacing fields, as `{ "token": "<slug>" }` (content or root atoms) — `shapeReferencedColorToken` / `shapeReferencedDesignToken` (`services/referenced-tokens.js`). A reference to a token that is missing, unpublished or a palette tone — or, from a token field, a token of another type than its `tokenType` — is left out; fall back to the field's default. */
        ReferencedToken: {
            /** @description The token slug the value names. */
            slug: string;
            /**
             * @description The token type: `color` from a color field, the field's `tokenType` from a token field, `spacing` from a spacing field's side.
             * @enum {string}
             */
            type: "color" | "radius" | "elevation" | "typography" | "spacing";
            /** @description The custom property the public CSS export (`…/design-tokens.css`) sets for this token: `--md-sys-color-<slug>` (it follows the active colour scheme), `--md-sys-shape-<slug>`, `--md-sys-elevation-<slug>`, `--md-sys-spacing-<slug>`. A typography role sets one property per value — `<cssVar>-font-family`, `-font-size`, `-line-height`, `-font-weight`, `-letter-spacing` — and `cssVar` is their prefix, `--md-sys-typescale-<slug>`. */
            cssVar: string;
            /** @description What the sheet's `:root` sets: a colour role's default-scheme value (`#6750a4`), a radius (`12px`), a box-shadow or a spacing step (`24px`); for typography an object `{ fontFamily, fontSize, lineHeight, fontWeight, letterSpacing }`, `fontFamily` as the font-family stack. `null` when the token has none. */
            value: string | {
                [key: string]: unknown;
            } | null;
        };
        /** @description A document named by a reference field's value (content or root atoms) — `shapeReferencedDocument` (`services/referenced-documents.js`). Depth 0: no content and no root atoms; read the document itself for those. Only documents this read may show are listed: the default (published) read lists published documents of a document type that is not in the trash; `?status=draft` (a read_write token) also lists drafts. The reference values are filtered the same way, so every uuid in a value is in this list. */
        ReferencedDocument: {
            /** Format: uuid */
            uuid: string;
            /** @description The document's current slug: a slug change shows here on the next read, with no write to the referring document. */
            slug: string;
            title: string;
            description: string | null;
            icon: string | null;
            /** Format: date-time */
            datePublished: string | null;
            documentType: {
                /** Format: uuid */
                uuid: string;
                slug: string;
                title: string;
            };
        };
        /** @description A taxonomy term named by a term field's value (content or root atoms) — `shapeReferencedTerm` (`services/referenced-terms.js`). Depth 0: no content and no root atoms; read the term itself for those. Only terms this read may show are listed: the default (published) read lists published terms of a taxonomy that is not in the trash; `?status=draft` (a read_write token) also lists draft terms. The term values are filtered the same way, so every uuid in a value is in this list. */
        ReferencedTerm: {
            /** Format: uuid */
            uuid: string;
            /** @description The term's current slug: a slug change shows here on the next read, with no write to the content that names it. */
            slug: string;
            title: string;
            description: string | null;
            icon: string | null;
            /** @description The parent term's slug, or `null` for a top-level term — also `null` when the parent is not one this read may show (a draft parent on the published read). */
            parentSlug: string | null;
            taxonomy: {
                /** Format: uuid */
                uuid: string;
                slug: string;
                title: string;
            };
        };
        /** @description The `document` half of a single document read — `shapePublicDocument` (`services/public-document-service.js`). */
        Document: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            description: string | null;
            icon: string | null;
            /**
             * @description Never `trashed` on the public surface — a trashed row is a plain 404.
             * @enum {string}
             */
            status: "draft" | "published";
            /** Format: date-time */
            dateCreated: string;
            /** Format: date-time */
            dateModified: string;
            /** Format: date-time */
            datePublished: string | null;
            /** Format: uuid */
            parentUuid: string | null;
            documentType: components["schemas"]["DocumentTypeSummary"];
        };
        /** @description A term tagged on a document, with its active version's content inline (`groupTermsByTaxonomy`). */
        TaggedTerm: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            description: string | null;
            icon: string | null;
            /** Format: uuid */
            parentUuid: string | null;
            /** @description The parent term's slug when the parent is published; `null` at the top level. */
            parentSlug: string | null;
            /** @description The term's manual position among its siblings (terms sharing its parent); terms are listed in this order, then by title. */
            sortOrder: number;
            /** Format: date-time */
            datePublished: string | null;
            content: {
                [key: string]: unknown;
            }[] | null;
            rootAtoms: components["schemas"]["ProjectedRootAtom"][];
        };
        /** @description A taxonomy the document is tagged in, with the tagged terms grouped under it. */
        DocumentTaxonomy: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            titlePlural: string | null;
            description: string | null;
            icon: string | null;
            terms: components["schemas"]["TaggedTerm"][];
        };
        /** @description A field that needs attention before a publish (`services/publish-checks.js`): an empty required field, or a text / textarea value outside its `minLength` / `maxLength`. A field hidden by its condition and a locked field are never listed. */
        PublishCheckIssue: {
            /** @description Where the field is, as a write addresses it: `rootAtoms.<atom uuid>` or `content[0].children[1].atoms.<slug>`. */
            path: string;
            atomSlug: string | null;
            /** @description The field's title, as Studio shows it. */
            label: string;
            /** @enum {string} */
            rule: "required" | "tooLong" | "tooShort";
            message: string;
        };
        /** @description One document with its version, tagged terms and referenced images. Every document write answers with this same shape (the working view), minus `poweredBy`. */
        DocumentRead: {
            document: components["schemas"]["Document"];
            version: components["schemas"]["Version"] | null;
            taxonomies: components["schemas"]["DocumentTaxonomy"][];
            referencedImages: components["schemas"]["ReferencedImage"][];
            referencedFiles: components["schemas"]["ReferencedFile"][];
            referencedTokens: components["schemas"]["ReferencedToken"][];
            referencedDocuments: components["schemas"]["ReferencedDocument"][];
            referencedTerms: components["schemas"]["ReferencedTerm"][];
            /** @description On a publish only, and only when there are some: the fields that needed attention when the version went live (the document type warns rather than blocks). */
            warnings?: components["schemas"]["PublishCheckIssue"][];
            /** @description In the working view (`status=draft`, and every write's answer) only, and only while the version has a publish schedule: when it goes live and when the document comes down. */
            schedule?: {
                /**
                 * Format: date-time
                 * @description When the draft publishes, or `null`.
                 */
                publishAt: string | null;
                /**
                 * Format: date-time
                 * @description When the document goes back to draft, or `null`. The date stays with the published version it was set on, so it is reported here even when a newer version is the working one.
                 */
                unpublishAt: string | null;
            };
            /** @description Only when the version served carries a production milestone, such as "Sent to print": a member marked it in Studio. The name is one of the project's milestone names as it was when the version was marked. */
            milestone?: {
                /** @description The milestone, for example `Sent to print`. */
                name: string;
                /**
                 * Format: date-time
                 * @description When the version was marked.
                 */
                markedAt: string | null;
            };
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description The body of `POST …/documents/{slug}/schedule`. Send at least one key. A key left out keeps its stored date; `null` clears it. */
        DocumentSchedule: {
            /**
             * Format: date-time
             * @description When the working draft goes live: an ISO 8601 date-time with a zone, such as `2027-01-31T09:00:00Z`, in the future. `null` clears it.
             */
            publishAt?: string | null;
            /**
             * Format: date-time
             * @description When the document goes back to draft. Later than `publishAt`. `null` clears it, on the working version and on any older published version that carries one.
             */
            unpublishAt?: string | null;
        };
        /** @description One entry of a document list — `shapePublicListedDocument`: the document fields plus the active version's `content` and projected `rootAtoms` inline. */
        ListedDocument: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            description: string | null;
            icon: string | null;
            /**
             * @description Never `trashed` on the public surface — a trashed row is a plain 404.
             * @enum {string}
             */
            status: "draft" | "published";
            /** Format: uuid */
            parentUuid: string | null;
            /** Format: date-time */
            dateCreated: string;
            /** Format: date-time */
            dateModified: string;
            /** Format: date-time */
            datePublished: string | null;
            content: {
                [key: string]: unknown;
            }[] | null;
            rootAtoms: components["schemas"]["ProjectedRootAtom"][];
        };
        /** @description GET …/doctypes/{doctypeSlug}/documents — one page of the document type's documents; the page's referenced images ship once at the top level. */
        DocumentList: {
            documentType: components["schemas"]["DocumentTypeSummary"];
            documents: {
                results: components["schemas"]["ListedDocument"][];
                /** @description The TOTAL number of rows, not the page size. */
                count: number;
                /** @description The effective page size after clamping to the server maximum (50). */
                limit: number;
                offset: number;
                /** @description 1-based page number. */
                page: number;
            };
            referencedImages: components["schemas"]["ReferencedImage"][];
            referencedFiles: components["schemas"]["ReferencedFile"][];
            referencedTokens: components["schemas"]["ReferencedToken"][];
            referencedDocuments: components["schemas"]["ReferencedDocument"][];
            referencedTerms: components["schemas"]["ReferencedTerm"][];
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        DocumentTrashed: {
            document: {
                /** Format: uuid */
                uuid: string;
                /** @description The rewritten slug `<slug>-trashed-<uuid>` — the original slug is free again. */
                slug: string;
                /** @enum {string} */
                status: "trashed";
            };
        };
        /** @description Body for creating or editing a document (`services/public-document-write-service.js`, validated by `validateContainerPayload`). `content` and `rootAtoms` may also be sent as JSON strings. */
        DocumentWrite: {
            /** @description Required on create; optional on edit. */
            title?: string;
            /** @description Omit on create to derive a unique slug from the title (`-2`, `-3`, … on collision). Supplied, it is used as-is — a collision is a 409 `SLUG_CONFLICT`. */
            slug?: string;
            description?: string;
            /** @description The content tree — an array of nodes shaped like the document type's preset template (`{ uuid, key?, title?, atoms, children }`). A node's `title` is the block's name in Studio's outline: trimmed, at most 255 characters, and the molecule's title when omitted or blank, at every depth. On an edit it replaces the stored tree whole. */
            content?: {
                [key: string]: unknown;
            }[];
            /** @description Root-atom values keyed by ATOM UUID (the `uuid` of each entry in the document type's `atoms`). Unknown keys are refused with 422 naming the allowed list. Image fields take image uuid(s) from `POST …/media`. On an edit it replaces the stored set whole: an atom left out is cleared, so send every value to keep. */
            rootAtoms?: {
                [key: string]: unknown;
            };
            /** @description Uuids of the terms to tag. On an edit it replaces the tags whole. */
            taxonomyTerms?: string[];
        };
        /** @description `shapePublicTaxonomy` (`services/public-taxonomy-service.js`). The preset editor content tree is served in the working view only. */
        Taxonomy: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            titlePlural: string | null;
            description: string | null;
            icon: string | null;
            /**
             * @description `published`, or `draft` in the working view (`?status=draft`). The detail read resolves the taxonomy in any live status — it is the namespace for its terms.
             * @enum {string}
             */
            status: "draft" | "published";
            /** @enum {integer} */
            versioningEnabled: 0 | 1;
            /** Format: date-time */
            dateCreated: string;
            /** Format: date-time */
            dateModified: string;
            /** @description The preset tree every new term starts from — served in the working view only (`?status=draft`), for an author about to replace it. */
            content?: unknown[] | null;
            /** @description The root atoms a term of this taxonomy carries — what term writes validate `rootAtoms` against. */
            atoms: components["schemas"]["RootAtomBinding"][];
            /** @description Uuids of the molecules a term's content tree may hold at the top level — resolve against `/molecules`. */
            supports: string[];
            /** @description Published terms — on the detail read in the working view (`?status=draft`), every non-trashed term (the term page's total). */
            termCount: number;
            /** @description The document types that offer this taxonomy. */
            documentTypes: components["schemas"]["DocumentTypeSummary"][];
        };
        /** @description GET …/taxonomies — every published taxonomy in the project (drafts too with `?status=draft`). */
        TaxonomyList: {
            results: components["schemas"]["Taxonomy"][];
            /** @description Equal to `results.length` — the list is never paginated. */
            count: number;
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description Body for creating or editing a taxonomy (`services/public-structure-write-service.js`) — `DocumentTypeWrite` without `taxonomies` (document types list the taxonomies they offer) or `publishChecks` (a document type setting). */
        TaxonomyWrite: {
            title: string;
            titlePlural?: string;
            /** @description Omit to derive a unique slug from the title. */
            slug?: string;
            description?: string;
            icon?: string;
            /**
             * @description Only a published taxonomy can be offered by a document type.
             * @default draft
             * @enum {string}
             */
            status?: "draft" | "published";
            /**
             * @description Keep a version history of every term (fork on publish). Studio's create form defaults this off; the API takes the column default.
             * @default true
             * @enum {boolean|integer}
             */
            versioningEnabled?: true | false | 0 | 1;
            /** @description The root atoms (top-level fields) of a term of this taxonomy. */
            atoms?: components["schemas"]["AtomBindingWrite"][];
            /** @description Published molecules a term's content tree may hold at the top level. */
            supports?: string[];
            /** @description The preset tree every new term starts from — top-level nodes must be molecules in `supports`. */
            content?: components["schemas"]["PresetNode"][];
        };
        /** @description The taxonomy as the working-view read (`GET …/taxonomies/{slug}?status=draft`) serves it, without the page of terms. */
        TaxonomyCreated: {
            taxonomy: components["schemas"]["Taxonomy"];
        };
        /** @description `shapePublicTerm` (`services/public-taxonomy-service.js`). */
        Term: {
            /** Format: uuid */
            uuid: string;
            slug: string;
            title: string;
            description: string | null;
            icon: string | null;
            /**
             * @description Never `trashed` on the public surface — a trashed row is a plain 404.
             * @enum {string}
             */
            status: "draft" | "published";
            /**
             * Format: uuid
             * @description The parent term (`null` = top level) — terms are hierarchical within a taxonomy.
             */
            parentUuid: string | null;
            /** @description The parent term's slug when the parent is readable in the same view (published, or any live status in the `status=draft` view); `null` at the top level. */
            parentSlug: string | null;
            /** @description The term's manual position among its siblings (terms sharing its parent), as arranged in Studio. Term lists are ordered by it, then by title. */
            sortOrder: number;
            /** Format: date-time */
            dateCreated: string;
            /** Format: date-time */
            dateModified: string;
            /** Format: date-time */
            datePublished: string | null;
        };
        /** @description One entry of a taxonomy's term page — the term fields plus its active version's content inline. */
        ListedTerm: components["schemas"]["Term"] & {
            /** @description `null` for a term that never had a published version. */
            content: {
                [key: string]: unknown;
            }[] | null;
            rootAtoms: components["schemas"]["ProjectedRootAtom"][];
        };
        /** @description GET …/taxonomies/{slug} — the taxonomy plus one page of its published terms. */
        TaxonomyRead: {
            taxonomy: components["schemas"]["Taxonomy"];
            terms: {
                results: components["schemas"]["ListedTerm"][];
                /** @description The TOTAL number of rows, not the page size. */
                count: number;
                /** @description The effective page size after clamping to the server maximum (50). */
                limit: number;
                offset: number;
                /** @description 1-based page number. */
                page: number;
            };
            referencedImages: components["schemas"]["ReferencedImage"][];
            referencedFiles: components["schemas"]["ReferencedFile"][];
            referencedTokens: components["schemas"]["ReferencedToken"][];
            referencedDocuments: components["schemas"]["ReferencedDocument"][];
            referencedTerms: components["schemas"]["ReferencedTerm"][];
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description One term with its active version, hydrated like a document. `version` is `null` for a published term that never had a published version — a legitimate state for terms, unlike documents. Every term write answers with this same shape (the working view), minus `poweredBy`. */
        TermRead: {
            term: components["schemas"]["Term"] & {
                taxonomy: components["schemas"]["TaxonomySummary"];
            };
            version: components["schemas"]["Version"] | null;
            referencedImages: components["schemas"]["ReferencedImage"][];
            referencedFiles: components["schemas"]["ReferencedFile"][];
            referencedTokens: components["schemas"]["ReferencedToken"][];
            referencedDocuments: components["schemas"]["ReferencedDocument"][];
            referencedTerms: components["schemas"]["ReferencedTerm"][];
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        TermTrashed: {
            term: {
                /** Format: uuid */
                uuid: string;
                /** @description The rewritten slug `<slug>-trashed-<uuid>` — the original slug is free again. */
                slug: string;
                /** @enum {string} */
                status: "trashed";
            };
        };
        /** @description Body for creating or editing a term (`services/public-term-write-service.js`). Same rules as `DocumentWrite`, plus hierarchy. */
        TermWrite: {
            /** @description Required on create; optional on edit. */
            title?: string;
            /** @description Omit on create to derive a unique slug from the title. */
            slug?: string;
            description?: string;
            /** @description The slug of a live term in the SAME taxonomy to nest under; `null` makes the term top-level; absent leaves the parent alone. Never the term itself. */
            parentSlug?: string | null;
            /** @description The content tree. A node without a `title` is named after its molecule, as on `DocumentWrite`. On an edit it replaces the stored tree whole. */
            content?: {
                [key: string]: unknown;
            }[];
            /** @description Root-atom values keyed by atom uuid — must be atoms the taxonomy binds (`atoms` on the taxonomy read). On an edit it replaces the stored set whole: an atom left out is cleared, so send every value to keep. */
            rootAtoms?: {
                [key: string]: unknown;
            };
        };
        MediaUploadByUrl: {
            /**
             * Format: uri
             * @description A public `http(s)` URL of an image, file or video, fetched server-side (max 3 redirects, 10 s). Private/loopback addresses, a served content type the library does not take and a body past the larger upload cap are refused with 422 — `fields.url` names the reason class (`URL_PRIVATE_ADDRESS`, `URL_TOO_LARGE`, `URL_NOT_ACCEPTED`, …). A fetched file over its own type's cap (20 MiB for images and files, 30 MiB for videos and TIFFs by default) is 413 `FILE_TOO_LARGE`, and a sniffed type the library does not take is 415 `UNSUPPORTED_MEDIA_TYPE`.
             */
            url: string;
            title?: string;
            alt?: string;
        };
        MediaUploadMultipart: {
            /**
             * Format: binary
             * @description One image, file or video.
             */
            file?: string;
            /** @description Several images, files or videos (up to 25 parts per field). */
            files?: string[];
            title?: string;
            alt?: string;
        };
        /** @description One media-library row — `shapePublicMedia` (`services/public-media-service.js`): the `Image` fields except `deduped`, plus `filename`, `description`, the usage rights (`licence`, `rightsExpiresAt`) and `dateModified`. Files and videos have no `width` / `height` and no thumbnails, and every one of their `presets` is `cdnUrl`. */
        MediaItem: {
            /** Format: uuid */
            uuid: string;
            title: string | null;
            alt: string | null;
            /** @description The credit or attribution set on the item in the media library (for example the photographer or agency), to show beside it. An empty string when none is set. */
            credit: string;
            mime: string;
            sizeBytes: number;
            width: number | null;
            height: number | null;
            /**
             * Format: uri
             * @description The address to show the media from. The stored file itself, except for a TIFF (`mime` `image/tiff`): browsers do not show TIFF, so this is its WebP web version, at most 2560 px wide.
             */
            cdnUrl: string;
            /**
             * Format: uri
             * @description The stored file, byte for byte as it was uploaded: the address to download it from. The same as `cdnUrl` for everything but a TIFF.
             */
            originalUrl: string;
            /**
             * Format: uri
             * @description `null` until the async thumbnail job has run.
             */
            thumb256Url: string | null;
            /** Format: uri */
            thumb1024Url: string | null;
            /** @description The image at preset widths — `sm` 320, `md` 768, `lg` 1280, `xl` 1920 px (`services/image-presets.js`). On Hypervalent's CDN a JPEG, PNG, WebP or GIF preset is resized at the edge, never enlarged, and served as AVIF or WebP when the browser accepts it. A TIFF's presets are resized from its web version, never from the TIFF. Anything the CDN does not resize (SVG, AVIF, files, videos, very large images, `private` media) and deploys without edge resizing get the smallest stored thumbnail at least that wide, else `cdnUrl`; for a non-image every preset is `cdnUrl`. */
            presets: {
                /** Format: uri */
                sm: string;
                /** Format: uri */
                md: string;
                /** Format: uri */
                lg: string;
                /** Format: uri */
                xl: string;
            };
            /**
             * @description `public`: the URLs are permanent CDN addresses. `private`: nothing serves the media without a signature, so every URL here is signed and stops working at `urlExpiresAt`.
             * @enum {string}
             */
            visibility: "public" | "private";
            /**
             * Format: date-time
             * @description When the URLs in this object stop working, for `private` media; `null` for `public` media, whose URLs do not expire. Do not store a signed URL: store the `uuid` and read it again. Each read answers fresh URLs.
             */
            urlExpiresAt: string | null;
            /** Format: date-time */
            dateCreated: string;
            /** @description The name the file was uploaded with. */
            filename: string | null;
            description: string | null;
            /** @description The licence the item is used under, as typed in the media library (for example `Getty RF 123456` or `CC BY 4.0`). An empty string when none is set. */
            licence: string;
            /**
             * Format: date
             * @description The last day the item may be used, `YYYY-MM-DD` (a UTC day), or `null` when its rights have no end date. Nothing stops serving the item after it: the organization is emailed before the date.
             */
            rightsExpiresAt: string | null;
            /** Format: date-time */
            dateModified: string;
        };
        /** @description GET …/media — one page of the project's media library, newest first. */
        MediaList: {
            images: {
                results: components["schemas"]["MediaItem"][];
                /** @description The TOTAL number of rows, not the page size. */
                count: number;
                /** @description The effective page size after clamping to the server maximum (50). */
                limit: number;
                offset: number;
                /** @description 1-based page number. */
                page: number;
            };
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description GET …/media/{uuid} — one media-library row. */
        MediaRead: {
            image: components["schemas"]["MediaItem"];
            /** @description Present on every read for organizations without the `removeBranding` entitlement (the value is `Powered by Hypervalent`). Never present on write responses. */
            poweredBy?: string;
        };
        /** @description Body of `POST …/media/import` (`routes/media.js` `importPublicMedia`). */
        MediaImport: {
            /** @description The URLs to fetch, each with an optional `title` and `alt`. At most 20 a request. */
            items: components["schemas"]["MediaUploadByUrl"][];
        };
        MediaImportResult: {
            summary: {
                /** @description New assets stored. */
                stored: number;
                /** @description URLs whose bytes the project already had; the existing asset was returned. */
                deduped: number;
                /** @description URLs that were refused; each has an `error`. */
                failed: number;
            };
            /** @description One entry per URL sent, in the order sent. */
            items: {
                /** @description The item's position in the request. */
                index: number;
                url: string;
                image?: components["schemas"]["Image"];
                /** @description Why this URL was not stored: `VALIDATION_ERROR` with `fields.url` naming the reason class of a refused fetch (`URL_PRIVATE_ADDRESS`, `URL_TOO_LARGE`, `URL_NOT_ACCEPTED`, …), `UNSUPPORTED_MEDIA_TYPE`, `FILE_TOO_LARGE`, `EMPTY_FILE`, or `LIMIT_EXCEEDED` (with `limit`, `max` and `current`). */
                error?: {
                    code: string;
                    message: string;
                    fields?: {
                        [key: string]: string;
                    };
                } & {
                    [key: string]: unknown;
                };
            }[];
        };
        /** @description One term of a bulk import. The keys of `TermWrite`, plus the taxonomy and the status. `slug` is required: it is how a rerun finds the term. */
        ContentImportTerm: {
            /** @description The slug of the term's taxonomy. The taxonomy must exist; the import does not create it. */
            taxonomy: string;
            /** @description Unique among the project's terms, across taxonomies. */
            slug: string;
            /** @description Required when the term is new. */
            title?: string;
            description?: string;
            /** @description The slug of the parent term in the same taxonomy, or `null` for top level. A parent this request creates must come before its children in `terms`. */
            parentSlug?: string | null;
            /** @description As on `TermWrite`. */
            content?: {
                [key: string]: unknown;
            }[];
            /** @description As on `TermWrite`. */
            rootAtoms?: {
                [key: string]: unknown;
            };
            /**
             * @description `published` publishes the term. Otherwise a new term is a draft and an existing one keeps its status.
             * @enum {string}
             */
            status?: "draft" | "published";
        };
        /** @description One document of a bulk import. The keys of `DocumentWrite`, plus the document type, the status and tags by slug. `slug` is required: it is how a rerun finds the document. */
        ContentImportDocument: {
            /** @description The slug of the document type. It must exist; the import does not create it. */
            doctype: string;
            /** @description Unique within the document type. */
            slug: string;
            /** @description Required when the document is new. */
            title?: string;
            description?: string;
            /** @description The content tree, as on `DocumentWrite`. Sent, it replaces the stored tree whole. */
            content?: {
                [key: string]: unknown;
            }[];
            /** @description Root-atom values keyed by atom uuid, as on `DocumentWrite`. Sent, it replaces the stored set whole. */
            rootAtoms?: {
                [key: string]: unknown;
            };
            /** @description Uuids of published terms to tag. */
            taxonomyTerms?: string[];
            /** @description Terms to tag, by slug: published terms of the project, or terms this request publishes. Sending `terms` or `taxonomyTerms` replaces the tags with both lists. */
            terms?: {
                taxonomy: string;
                slug: string;
            }[];
            /**
             * @description `published` publishes the document and the version written. Otherwise a new document is a draft and an existing one keeps its status.
             * @enum {string}
             */
            status?: "draft" | "published";
        };
        /** @description Body of `POST …/import` (`services/public-content-import-service.js`). At most 100 items a request, terms and documents together, inside the 1 MB request body limit. */
        ContentImport: {
            /** @description `true` runs every check and answers the result without writing. */
            dryRun?: boolean;
            /** @description Written first, in order. */
            terms?: components["schemas"]["ContentImportTerm"][];
            documents?: components["schemas"]["ContentImportDocument"][];
        };
        /** @description What the import did, or with `dryRun` would do, with one item. */
        ContentImportRow: {
            /** @description The item's position in its list (`terms` or `documents`) in the request. */
            index: number;
            /** @description On a document: its document type's slug. */
            doctype?: string;
            /** @description On a term: its taxonomy's slug. */
            taxonomy?: string;
            slug: string;
            /** @enum {string} */
            action: "create" | "update" | "unchanged";
            /**
             * Format: uuid
             * @description The document's or term's uuid. `null` only on a dry run, for an item that would be created.
             */
            uuid: string | null;
            /**
             * @description The status of the document or term after the import.
             * @enum {string}
             */
            status: "draft" | "published";
            /** @description On a document that was published while fields needed attention (its document type warns rather than blocks). */
            warnings?: components["schemas"]["PublishCheckIssue"][];
        };
        ContentImportResult: {
            dryRun: boolean;
            summary: {
                terms: components["schemas"]["ContentImportCounts"];
                documents: components["schemas"]["ContentImportCounts"];
            };
            terms: components["schemas"]["ContentImportRow"][];
            documents: components["schemas"]["ContentImportRow"][];
        };
        ContentImportCounts: {
            created: number;
            updated: number;
            unchanged: number;
        };
        /** @description One refused item of a bulk import. */
        ContentImportFailure: {
            /** @enum {string} */
            kind: "term" | "document";
            /** @description The item's position in its list in the request. */
            index: number;
            /** @description The slug as sent, `null` when it was missing. */
            slug: string | null;
            /** @description On a document: the document type as sent. */
            doctype?: string | null;
            /** @description On a term: the taxonomy as sent. */
            taxonomy?: string | null;
            /** @description The code the single-item write would have answered: `VALIDATION_ERROR`, `PUBLISH_CHECKS_FAILED`, `VERSION_LOCKED`, `VERSION_FROZEN`, `SLUG_CONFLICT`, …. */
            code: string;
            message: string;
            /** @description One message per refused field of the item, keyed by the field name as sent. */
            fields?: {
                [key: string]: string;
            };
            /** @description As on `Error.issues`, for this item. */
            issues?: {
                [key: string]: unknown;
            }[];
            /** @description On `VERSION_LOCKED`: the editor who has the item open. */
            holder?: {
                name?: string | null;
            };
            /**
             * Format: date-time
             * @description On `VERSION_FROZEN`: when the freeze on the item's working version ends, or `null` when it holds until it is lifted.
             */
            frozenUntil?: string | null;
            /** @description On `VERSION_FROZEN`: who froze it. */
            frozenBy?: {
                name?: string;
            } | null;
        };
        /** @description A multipart upload answers `{ images, errors }`; a JSON `{ url }` upload answers `{ image }`. */
        MediaUploadResult: {
            image?: components["schemas"]["Image"];
            images?: components["schemas"]["Image"][];
            /** @description Per-file failures of a multipart upload (the request still answers 200 when at least one file was stored). */
            errors?: {
                filename: string;
                error: components["schemas"]["Error"];
            }[];
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    listProjects: {
        parameters: {
            query?: {
                /** @description Page size, clamped to the server maximum (50). */
                limit?: number;
                /** @description 1-based page number. Wins over `offset` when both are given. */
                page?: number;
                /** @description Row offset — an alternative to `page`, ignored when a valid `page` is given. */
                offset?: number;
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProjectList"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    listAtoms: {
        parameters: {
            query?: {
                /** @description `published` (default) reads live content. `draft` reads the **working view** — every non-trashed row, draft or published, with its latest working version — and needs a `read_write` token on a plan with API writes. Any other caller asking for `draft` is refused with 403 (`TOKEN_SCOPE_READ_ONLY` for a `read` token, `FEATURE_DISABLED` when the plan has no API writes) before the resource is looked up, so the answer is the same for every slug and a read token never learns what draft work exists. Any other value reads published. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AtomList"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    createAtom: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AtomWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AtomCreated"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getAtom: {
        parameters: {
            query?: {
                /** @description `published` (default) reads live content. `draft` reads the **working view** — every non-trashed row, draft or published, with its latest working version — and needs a `read_write` token on a plan with API writes. Any other caller asking for `draft` is refused with 403 (`TOKEN_SCOPE_READ_ONLY` for a `read` token, `FEATURE_DISABLED` when the plan has no API writes) before the resource is looked up, so the answer is the same for every slug and a read token never learns what draft work exists. Any other value reads published. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AtomRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    updateAtom: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AtomWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AtomCreated"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. Also: CANNOT_DRAFT_IN_USE. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    listDesignTokenSchemes: {
        parameters: {
            query?: {
                /** @description Filter by token type (e.g. `color`). */
                token_type?: string;
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DesignTokenSchemeList"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getDesignTheme: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DesignThemeRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    updateDesignTheme: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DesignThemeWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DesignThemeResult"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    listDesignTokens: {
        parameters: {
            query?: {
                /** @description `published` (default) reads live content. `draft` reads the **working view** — every non-trashed row, draft or published, with its latest working version — and needs a `read_write` token on a plan with API writes. Any other caller asking for `draft` is refused with 403 (`TOKEN_SCOPE_READ_ONLY` for a `read` token, `FEATURE_DISABLED` when the plan has no API writes) before the resource is looked up, so the answer is the same for every slug and a read token never learns what draft work exists. Any other value reads published. */
                status?: "published" | "draft";
                /** @description Filter by token type (e.g. `color`). */
                token_type?: string;
                /** @description Filter component tokens by their M3 component (e.g. `switch`); comma-separate several. */
                component?: string;
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DesignTokenList"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    updateDesignTokens: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DesignTokenEdits"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DesignTokenEditResult"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getDesignTokensCss: {
        parameters: {
            query?: {
                /** @description `draft` serves the **working set**: the tokens that are turned on, as saved in Studio now, whether or not they have been released. It needs a `read_write` token on a plan with API writes; any other caller asking for `draft` is refused: 401 `API_TOKEN_REQUIRED` with no token (even on a project with public design tokens), 403 `TOKEN_SCOPE_READ_ONLY` for a `read` token, 403 `FEATURE_DISABLED` when the plan has no API writes. Any other value is ignored. On a project that has never cut a release, or has stopped using releases, the plain URL already serves the working set. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/css": string;
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). Also: with no credential, the project has not switched on public design tokens, or the request asks for `status=draft` (the same answer whether or not the org or project exists). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getDesignTokensKotlin: {
        parameters: {
            query?: {
                /** @description `draft` serves the **working set**: the tokens that are turned on, as saved in Studio now, whether or not they have been released. It needs a `read_write` token on a plan with API writes; any other caller asking for `draft` is refused: 401 `API_TOKEN_REQUIRED` with no token (even on a project with public design tokens), 403 `TOKEN_SCOPE_READ_ONLY` for a `read` token, 403 `FEATURE_DISABLED` when the plan has no API writes. Any other value is ignored. On a project that has never cut a release, or has stopped using releases, the plain URL already serves the working set. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). Also: with no credential, the project has not switched on public design tokens, or the request asks for `status=draft` (the same answer whether or not the org or project exists). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getDesignTokensSwift: {
        parameters: {
            query?: {
                /** @description `draft` serves the **working set**: the tokens that are turned on, as saved in Studio now, whether or not they have been released. It needs a `read_write` token on a plan with API writes; any other caller asking for `draft` is refused: 401 `API_TOKEN_REQUIRED` with no token (even on a project with public design tokens), 403 `TOKEN_SCOPE_READ_ONLY` for a `read` token, 403 `FEATURE_DISABLED` when the plan has no API writes. Any other value is ignored. On a project that has never cut a release, or has stopped using releases, the plain URL already serves the working set. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). Also: with no credential, the project has not switched on public design tokens, or the request asks for `status=draft` (the same answer whether or not the org or project exists). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getDesignTokensW3C: {
        parameters: {
            query?: {
                /** @description A published color scheme slug (e.g. `dark-high`; list them with `GET …/design-token-schemes`). Each color role's `$value` becomes that scheme's value, inherited through `baseSchemeSlug` when the scheme has none of its own, and the document's root `$extensions["com.atomic-cms.scheme"]` names it. Every other token is the same in every scheme. */
                scheme?: string;
                /** @description `draft` serves the **working set**: the tokens that are turned on, as saved in Studio now, whether or not they have been released. It needs a `read_write` token on a plan with API writes; any other caller asking for `draft` is refused: 401 `API_TOKEN_REQUIRED` with no token (even on a project with public design tokens), 403 `TOKEN_SCOPE_READ_ONLY` for a `read` token, 403 `FEATURE_DISABLED` when the plan has no API writes. Any other value is ignored. On a project that has never cut a release, or has stopped using releases, the plain URL already serves the working set. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["W3CDesignTokens"];
                };
            };
            /** @description `VALIDATION_ERROR` (`field: "scheme"`) — `scheme` names no published color scheme; the message lists the ones there are */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). Also: with no credential, the project has not switched on public design tokens, or the request asks for `status=draft` (the same answer whether or not the org or project exists). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getDesignTokensCssRelease: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description Which design token release to serve: an exact version (`1.4.2`, which never changes), a major version (`1`, the newest 1.x release and never 2.0.0) or `stable` (the release the project's stable channel points at). */
                ref: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/css": string;
                };
            };
            /** @description `VALIDATION_ERROR` (`field: "release"`) — `ref` is not a version, a major version or `stable` */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). Also: with no credential, the project has not switched on public design tokens, or the request asks for `status=draft` (the same answer whether or not the org or project exists). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". Also: `RELEASE_NOT_FOUND` — the project has no such release (or no stable release yet). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RELEASE_UNAVAILABLE` — the stored release could not be read; retry */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
        };
    };
    getDesignTokensKotlinRelease: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description Which design token release to serve: an exact version (`1.4.2`, which never changes), a major version (`1`, the newest 1.x release and never 2.0.0) or `stable` (the release the project's stable channel points at). */
                ref: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            /** @description `VALIDATION_ERROR` (`field: "release"`) — `ref` is not a version, a major version or `stable` */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). Also: with no credential, the project has not switched on public design tokens, or the request asks for `status=draft` (the same answer whether or not the org or project exists). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". Also: `RELEASE_NOT_FOUND` — the project has no such release (or no stable release yet). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RELEASE_UNAVAILABLE` — the stored release could not be read; retry */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
        };
    };
    getDesignTokensSwiftRelease: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description Which design token release to serve: an exact version (`1.4.2`, which never changes), a major version (`1`, the newest 1.x release and never 2.0.0) or `stable` (the release the project's stable channel points at). */
                ref: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            /** @description `VALIDATION_ERROR` (`field: "release"`) — `ref` is not a version, a major version or `stable` */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). Also: with no credential, the project has not switched on public design tokens, or the request asks for `status=draft` (the same answer whether or not the org or project exists). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". Also: `RELEASE_NOT_FOUND` — the project has no such release (or no stable release yet). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RELEASE_UNAVAILABLE` — the stored release could not be read; retry */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
        };
    };
    getDesignTokensW3CRelease: {
        parameters: {
            query?: {
                /** @description A published color scheme slug (e.g. `dark-high`; list them with `GET …/design-token-schemes`). Each color role's `$value` becomes that scheme's value, inherited through `baseSchemeSlug` when the scheme has none of its own, and the document's root `$extensions["com.atomic-cms.scheme"]` names it. Every other token is the same in every scheme. */
                scheme?: string;
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description Which design token release to serve: an exact version (`1.4.2`, which never changes), a major version (`1`, the newest 1.x release and never 2.0.0) or `stable` (the release the project's stable channel points at). */
                ref: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["W3CDesignTokens"];
                };
            };
            /** @description `VALIDATION_ERROR` (`field: "release"`) — `ref` is not a version, a major version or `stable`; or (`field: "scheme"`) `scheme` names no scheme of the release */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). Also: with no credential, the project has not switched on public design tokens, or the request asks for `status=draft` (the same answer whether or not the org or project exists). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". Also: `RELEASE_NOT_FOUND` — the project has no such release (or no stable release yet). */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RELEASE_UNAVAILABLE` — the stored release could not be read; retry */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
        };
    };
    listDocumentTypes: {
        parameters: {
            query?: {
                /** @description `published` (default) reads live content. `draft` reads the **working view** — every non-trashed row, draft or published, with its latest working version — and needs a `read_write` token on a plan with API writes. Any other caller asking for `draft` is refused with 403 (`TOKEN_SCOPE_READ_ONLY` for a `read` token, `FEATURE_DISABLED` when the plan has no API writes) before the resource is looked up, so the answer is the same for every slug and a read token never learns what draft work exists. Any other value reads published. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentTypeList"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    createDocumentType: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DocumentTypeWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentTypeCreated"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) Also: LIMIT_EXCEEDED. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    listDocuments: {
        parameters: {
            query?: {
                /** @description `published` (default) reads live content. `draft` reads the **working view** — every non-trashed row, draft or published, with its latest working version — and needs a `read_write` token on a plan with API writes. Any other caller asking for `draft` is refused with 403 (`TOKEN_SCOPE_READ_ONLY` for a `read` token, `FEATURE_DISABLED` when the plan has no API writes) before the resource is looked up, so the answer is the same for every slug and a read token never learns what draft work exists. Any other value reads published. */
                status?: "published" | "draft";
                /** @description The order of the list; a leading `-` reverses it. Every order breaks ties the same way, so offset paging stays deterministic. A document with no `datePublished` (a never-published draft in the `status=draft` view) sorts as the oldest: first ascending, last descending. */
                sort?: "title" | "-title" | "datePublished" | "-datePublished" | "dateModified" | "-dateModified";
                /** @description The slug of the taxonomy that owns `term`. Send both or neither. */
                taxonomy?: string;
                /** @description Lists only the documents tagged with this term, and `count` counts only those. Tags belong to a version, so a published read matches the active version's tags and `status=draft` the working version's. A term this read cannot see answers 404, the same as an unknown slug. */
                term?: string;
                /** @description Lists only the rows with a `dateModified` at or after this instant, and `count` counts only those. An ISO 8601 date-time with a zone, like `2026-01-31T09:30:00Z`; anything else is a 422, and a `+` offset must be percent-encoded. Inclusive to the second, so a row can come back twice across builds but is not missed. It **cannot report removals**: a row that leaves the view, trashed or (in the published view) unpublished, just stops appearing, so pair it with a periodic full walk or with webhooks. An edit to a term or image a row references does not move the row's `dateModified`. Saving a draft of a published row moves it too, so a published read can return it with its content unchanged. */
                modifiedSince?: string;
                /** @description Page size, clamped to the server maximum (50). */
                limit?: number;
                /** @description 1-based page number. Wins over `offset` when both are given. */
                page?: number;
                /** @description Row offset — an alternative to `page`, ignored when a valid `page` is given. */
                offset?: number;
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The document type slug — a path namespace, so a draft document type can still own published documents. */
                doctypeSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentList"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — `sort` is not one of the listed orders, `taxonomy` and `term` are not one non-blank value each, or `modifiedSince` is not a date-time with a zone; `fields` names the problem */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    createDocument: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The document type slug — a path namespace, so a draft document type can still own published documents. */
                doctypeSlug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DocumentWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getDocument: {
        parameters: {
            query?: {
                /** @description `published` (default) reads live content. `draft` reads the **working view** — every non-trashed row, draft or published, with its latest working version — and needs a `read_write` token on a plan with API writes. Any other caller asking for `draft` is refused with 403 (`TOKEN_SCOPE_READ_ONLY` for a `read` token, `FEATURE_DISABLED` when the plan has no API writes) before the resource is looked up, so the answer is the same for every slug and a read token never learns what draft work exists. Any other value reads published. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The document type slug — a path namespace, so a draft document type can still own published documents. */
                doctypeSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    updateDocument: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The document type slug — a path namespace, so a draft document type can still own published documents. */
                doctypeSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DocumentWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    publishDocument: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The document type slug — a path namespace, so a draft document type can still own published documents. */
                doctypeSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. Also: `PUBLISH_CHECKS_FAILED` — the document type blocks a publish while fields need attention; `issues` lists each by `path`, with `atomSlug`, `label`, `rule` (`required`, `tooLong` or `tooShort`) and `message`. Nothing was published. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    scheduleDocument: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The document type slug — a path namespace, so a draft document type can still own published documents. */
                doctypeSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DocumentSchedule"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. Also: `SCHEDULE_NOT_DRAFT` — `publishAt` was sent but the working version is not a draft; `SCHEDULE_NEEDS_PUBLISH` — `unpublishAt` on a draft with no publish date; `SCHEDULE_NOT_SET` — both dates cleared, and none was set. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. Also: `VALIDATION_ERROR` — a date that is not an ISO 8601 date-time with a zone, is in the past, is more than five years ahead, or an `unpublishAt` that is not later than `publishAt`; `fields` names it. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    trashDocument: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The document type slug — a path namespace, so a draft document type can still own published documents. */
                doctypeSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentTrashed"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    unpublishDocument: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The document type slug — a path namespace, so a draft document type can still own published documents. */
                doctypeSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getDocumentType: {
        parameters: {
            query?: {
                /** @description `published` (default) reads live content. `draft` reads the **working view** — every non-trashed row, draft or published, with its latest working version — and needs a `read_write` token on a plan with API writes. Any other caller asking for `draft` is refused with 403 (`TOKEN_SCOPE_READ_ONLY` for a `read` token, `FEATURE_DISABLED` when the plan has no API writes) before the resource is looked up, so the answer is the same for every slug and a read token never learns what draft work exists. Any other value reads published. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentTypeRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    updateDocumentType: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DocumentTypeWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentTypeCreated"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. Also: CANNOT_DRAFT_IN_USE. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    importContent: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ContentImport"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContentImportResult"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. Also: `IMPORT_INVALID` — one or more items were refused; `items` lists each with its `kind`, `index`, `slug`, `code`, `message` and `fields`, and nothing was written. `VALIDATION_ERROR` — the request itself is malformed (no items, more than 100, a list that is not an array). */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    listLibrary: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LibraryCatalogue"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    insertLibraryItems: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LibraryInsert"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LibraryPlan"];
                };
            };
            /** @description LIBRARY_ITEMS_INVALID */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) Also: LIMIT_EXCEEDED. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    planLibraryInsert: {
        parameters: {
            query: {
                /** @description Comma-separated `kind:slug` pairs, e.g. `molecule:hero,atom:headline,doctype:blog-posts`. A kind is `atom`, `molecule`, `doctype` or `taxonomy`. Add `:no-taxonomies` to a `doctype` pair to leave its taxonomies out, e.g. `doctype:blog-posts:no-taxonomies`. */
                items: string;
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LibraryPlan"];
                };
            };
            /** @description LIBRARY_ITEMS_INVALID */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    listMedia: {
        parameters: {
            query?: {
                /** @description Page size, clamped to the server maximum (50). */
                limit?: number;
                /** @description 1-based page number. Wins over `offset` when both are given. */
                page?: number;
                /** @description Row offset — an alternative to `page`, ignored when a valid `page` is given. */
                offset?: number;
                /** @description `image`, `video` or `audio` by type; `document` is PDFs, office documents, zip, CSV and text; `file` is everything that is not an image. Anything else is a 422. */
                mediaType?: "image" | "video" | "audio" | "document" | "file";
                /** @description Matches the title or the uploaded filename. */
                search?: string;
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MediaList"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform Also: `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`). */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — an unknown `mediaType`, or a repeated `search`; `fields` names it */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    uploadMedia: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["MediaUploadMultipart"];
                "application/json": components["schemas"]["MediaUploadByUrl"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MediaUploadResult"];
                };
            };
            /** @description EMPTY_FILE / UPLOAD_FAILED */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) Also: LIMIT_EXCEEDED. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description UNSUPPORTED_MEDIA_TYPE */
            415: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getMedia: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The media item's `uuid`, as an upload, a list page or a content read's `referencedImages` / `referencedFiles` returns it. */
                uuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MediaRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform Also: `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`). */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    importMedia: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MediaImport"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MediaImportResult"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    listMolecules: {
        parameters: {
            query?: {
                /** @description `published` (default) reads live content. `draft` reads the **working view** — every non-trashed row, draft or published, with its latest working version — and needs a `read_write` token on a plan with API writes. Any other caller asking for `draft` is refused with 403 (`TOKEN_SCOPE_READ_ONLY` for a `read` token, `FEATURE_DISABLED` when the plan has no API writes) before the resource is looked up, so the answer is the same for every slug and a read token never learns what draft work exists. Any other value reads published. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MoleculeList"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    createMolecule: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MoleculeWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MoleculeCreated"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getMolecule: {
        parameters: {
            query?: {
                /** @description `published` (default) reads live content. `draft` reads the **working view** — every non-trashed row, draft or published, with its latest working version — and needs a `read_write` token on a plan with API writes. Any other caller asking for `draft` is refused with 403 (`TOKEN_SCOPE_READ_ONLY` for a `read` token, `FEATURE_DISABLED` when the plan has no API writes) before the resource is looked up, so the answer is the same for every slug and a read token never learns what draft work exists. Any other value reads published. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MoleculeRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    updateMolecule: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MoleculeWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MoleculeCreated"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. Also: CANNOT_DRAFT_IN_USE. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    listSettings: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SettingList"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getSetting: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SettingRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    listTaxonomies: {
        parameters: {
            query?: {
                /** @description `published` (default) reads live content. `draft` reads the **working view** — every non-trashed row, draft or published, with its latest working version — and needs a `read_write` token on a plan with API writes. Any other caller asking for `draft` is refused with 403 (`TOKEN_SCOPE_READ_ONLY` for a `read` token, `FEATURE_DISABLED` when the plan has no API writes) before the resource is looked up, so the answer is the same for every slug and a read token never learns what draft work exists. Any other value reads published. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TaxonomyList"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    createTaxonomy: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TaxonomyWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TaxonomyCreated"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) Also: LIMIT_EXCEEDED. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getTaxonomy: {
        parameters: {
            query?: {
                /** @description `published` (default) reads live content. `draft` reads the **working view** — every non-trashed row, draft or published, with its latest working version — and needs a `read_write` token on a plan with API writes. Any other caller asking for `draft` is refused with 403 (`TOKEN_SCOPE_READ_ONLY` for a `read` token, `FEATURE_DISABLED` when the plan has no API writes) before the resource is looked up, so the answer is the same for every slug and a read token never learns what draft work exists. Any other value reads published. */
                status?: "published" | "draft";
                /** @description Lists only the rows with a `dateModified` at or after this instant, and `count` counts only those. An ISO 8601 date-time with a zone, like `2026-01-31T09:30:00Z`; anything else is a 422, and a `+` offset must be percent-encoded. Inclusive to the second, so a row can come back twice across builds but is not missed. It **cannot report removals**: a row that leaves the view, trashed or (in the published view) unpublished, just stops appearing, so pair it with a periodic full walk or with webhooks. An edit to a term or image a row references does not move the row's `dateModified`. Saving a draft of a published row moves it too, so a published read can return it with its content unchanged. */
                modifiedSince?: string;
                /** @description Page size, clamped to the server maximum (50). */
                limit?: number;
                /** @description 1-based page number. Wins over `offset` when both are given. */
                page?: number;
                /** @description Row offset — an alternative to `page`, ignored when a valid `page` is given. */
                offset?: number;
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TaxonomyRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — `modifiedSince` is not a date-time with a zone; `fields` names the problem */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    updateTaxonomy: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TaxonomyWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TaxonomyCreated"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. Also: CANNOT_DRAFT_IN_USE. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    createTerm: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The taxonomy slug — a path namespace, like `doctypeSlug`. */
                taxonomySlug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TermWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TermRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getTerm: {
        parameters: {
            query?: {
                /** @description `published` (default) reads live content. `draft` reads the **working view** — every non-trashed row, draft or published, with its latest working version — and needs a `read_write` token on a plan with API writes. Any other caller asking for `draft` is refused with 403 (`TOKEN_SCOPE_READ_ONLY` for a `read` token, `FEATURE_DISABLED` when the plan has no API writes) before the resource is looked up, so the answer is the same for every slug and a read token never learns what draft work exists. Any other value reads published. */
                status?: "published" | "draft";
            };
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The taxonomy slug — a path namespace, like `doctypeSlug`. */
                taxonomySlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TermRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform; `TOKEN_SCOPE_READ_ONLY` — `status=draft` from a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — `status=draft` on a plan with no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    updateTerm: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The taxonomy slug — a path namespace, like `doctypeSlug`. */
                taxonomySlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TermWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TermRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    publishTerm: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The taxonomy slug — a path namespace, like `doctypeSlug`. */
                taxonomySlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TermRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    trashTerm: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The taxonomy slug — a path namespace, like `doctypeSlug`. */
                taxonomySlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TermTrashed"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. Also: CANNOT_TRASH_IN_USE. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    unpublishTerm: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
                /** @description The project slug. Discover it with `GET /orgs/{org_id}/projects`. A project-narrowed token may only name its own project (403 `TOKEN_PROJECT_MISMATCH` otherwise). */
                projectSlug: string;
                /** @description The taxonomy slug — a path namespace, like `doctypeSlug`. */
                taxonomySlug: string;
                /** @description The resource slug. */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TermRead"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform ; `TOKEN_SCOPE_READ_ONLY` — a `read` token (carries `requiredPlan`); `FEATURE_DISABLED` — the plan has no API writes (carries `requiredPlan`) */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VERSION_LOCKED` — an editor holds the checkout (`holder.name`, `expiresAt`, `heldSince`; nothing was written); `VERSION_FROZEN` — the write would change a frozen version (`frozenUntil`, `frozenBy.name`; nothing was written, and it stays refused until the freeze ends or is lifted in Studio). A write that creates a new version instead (an edit to the published version of a document type with versioning on) is not refused; `SLUG_CONFLICT` — the slug is taken. Also: CANNOT_DRAFT_IN_USE. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `VALIDATION_ERROR` — the payload was refused; `fields` names each problem. Nothing was written. */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `PLATFORM_READ_ONLY` / `PLATFORM_MAINTENANCE` — writes are paused platform-wide; `Retry-After` says how long. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getToken: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The organization's public id — shown in Studio → Settings → API tokens and in the MCP server URL. Never the organization's uuid. */
                org_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TokenWhoami"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getPreview: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentRead"];
                };
            };
            /** @description `PREVIEW_TOKEN_INVALID` — no preview token, a malformed or altered one, or any other credential (an `atk_` token included); `PREVIEW_TOKEN_EXPIRED` — the link is more than 60 minutes old: open the preview again from Studio. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `NOT_FOUND` — the version, or its document, was trashed or deleted after the link was made. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the organization's preview limit was hit (a bucket of its own, separate from the delivery reads). `Retry-After` says how long to wait. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
    getTokenOrgless: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TokenWhoamiOrgless"];
                };
            };
            /** @description `API_TOKEN_REQUIRED` — no credential; `INVALID_API_TOKEN` — revoked, expired, unknown, or another organization's token (nested `{ error }` envelope from the authenticator). */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `BILLING_TERMINATED` — the organization's subscription was terminated for non-payment. */
            402: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `TOKEN_ORG_MISMATCH` / `TOKEN_PROJECT_MISMATCH` — the credential does not cover the URL's org or project; `ACCOUNT_CLOSED`; `DELIVERY_BLOCKED` — content delivery for the organization is blocked by the platform */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"] | components["schemas"]["ErrorEnvelope"];
                };
            };
            /** @description `NOT_FOUND` — unknown org id, project slug, or resource. Never distinguishes "does not exist" from "not published". */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `RATE_LIMITED` — the per-credential limit was hit. `Retry-After` says how long to wait; draft-8 `RateLimit` headers name the policy. */
            429: {
                headers: {
                    /** @description Seconds to wait. */
                    "Retry-After"?: number;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            /** @description `QUERY_FAILED` — the read or write could not complete. Never an empty 200. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
        };
    };
}
