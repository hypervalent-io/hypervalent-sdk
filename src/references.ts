import type { components } from './generated/openapi'

/**
 * A document a reference field points at (CMS-904), as a content read lists it in
 * `referencedDocuments`: its uuid, slug, title, description, icon, publish date and
 * document type. Depth 0: read the document itself for its content.
 */
export type ReferencedDocument = components['schemas']['ReferencedDocument']

/** Any content read: a document, a document page, a taxonomy with its terms, or a term. */
export interface DocumentReferences {
  referencedDocuments: ReferencedDocument[]
}

/**
 * Looks up one uuid of a reference field's value in the read that carried it.
 * A reference value lists only documents the read may show, so every uuid in it
 * is found; `undefined` means the uuid came from somewhere else.
 */
export function findReferencedDocument(body: DocumentReferences, uuid: string): ReferencedDocument | undefined {
  if (typeof uuid !== 'string' || !uuid) return undefined
  const wanted = uuid.toLowerCase()
  return (body.referencedDocuments ?? []).find(document => document.uuid.toLowerCase() === wanted)
}
