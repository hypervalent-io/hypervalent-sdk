// Compile-time test, checked by `npm run typecheck`: the library calls take the kinds spec 1.23.0
// adds (CMS-883), and their answers carry the new catalogue and plan fields.
import type { ProjectResources } from '../src/resources'

type Library = ProjectResources['library']
type Items = Parameters<Library['plan']>[0]
type Catalogue = Awaited<ReturnType<Library['list']>>
type Plan = Awaited<ReturnType<Library['plan']>>

export const doctypeItems: Items = [{ kind: 'doctype', slug: 'blog-posts' }, { kind: 'taxonomy', slug: 'categories' }]
export const withoutTaxonomies: Items = [{ kind: 'doctype', slug: 'blog-posts', taxonomies: false }]

// @ts-expect-error not a library kind
export const unknownKind: Items = [{ kind: 'template', slug: 'saas-marketing' }]

export const doctypeSlugs = (catalogue: Catalogue): string[] => catalogue.doctypes.map(d => d.slug)
export const termCount = (catalogue: Catalogue): number => catalogue.taxonomies.reduce((n, t) => n + t.terms.length, 0)
export const fits = (plan: Plan): boolean => plan.limits.ok && plan.conflicts.length === 0
export const addedDoctypes = (plan: Plan): number => plan.tables.doctypes.add
