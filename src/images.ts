import type { components } from './generated/openapi'

type ReferencedImage = components['schemas']['ReferencedImage']

/** The preset widths every image carries in `presets` (API spec 1.24.0). */
export type ImagePreset = keyof ReferencedImage['presets']

/** Each preset's width in pixels, smallest first. */
export const IMAGE_PRESETS: Readonly<Record<ImagePreset, number>> = Object.freeze({ sm: 320, md: 768, lg: 1280, xl: 1920 })

/** How a resized image fills `width` × `height`, as Cloudflare Image Transformations names it. */
export type ImageFit = 'scale-down' | 'contain' | 'cover' | 'crop' | 'pad'

export interface ImageUrlOptions {
  /** A preset by name. Takes precedence over `width`. */
  preset?: ImagePreset
  /** The width you render at, in pixels. Snapped up to the smallest preset at least this wide, or `xl`. */
  width?: number
  /**
   * The height you render at, in pixels. With `width`, it sets the aspect ratio, which the snapped
   * preset keeps. Edge-resized images only.
   */
  height?: number
  /** Defaults to `scale-down`, which never enlarges. Edge-resized images only. */
  fit?: ImageFit
}

/** What `imageUrl` reads: an image from `referencedImages`, a media read or an upload. */
export type ImageUrlSource = Pick<ReferencedImage, 'cdnUrl'> & { presets?: ReferencedImage['presets'] }

const TRANSFORM = /\/cdn-cgi\/image\/[^/]+\//
const FITS: readonly ImageFit[] = ['scale-down', 'contain', 'cover', 'crop', 'pad']
const ORDER = Object.keys(IMAGE_PRESETS) as ImagePreset[]

function positive(value: number | undefined, name: string): void {
  if (value !== undefined && !(Number.isFinite(value) && value > 0)) {
    throw new TypeError(`imageUrl: ${name} must be a positive number`)
  }
}

function snap(width: number): ImagePreset {
  return ORDER.find(name => IMAGE_PRESETS[name] >= width) ?? 'xl'
}

/**
 * The URL of an image at about the size you render it. Pick a `preset`, or give the
 * `width` you render at and it snaps up to a preset, so pages share cached sizes.
 * With neither, answers the original (`cdnUrl`).
 *
 * `height` and `fit` (crop to an aspect ratio, for example) apply when the API
 * answered an edge-resized preset URL. Otherwise (SVG, files, videos, a deploy
 * without edge resizing) the preset URL is answered as is: a stored thumbnail or
 * the original, never cropped.
 */
export function imageUrl(image: ImageUrlSource, options: ImageUrlOptions = {}): string {
  const { preset, width, height, fit } = options
  if (preset !== undefined && !(preset in IMAGE_PRESETS)) {
    throw new TypeError(`imageUrl: preset must be one of ${ORDER.join(', ')}`)
  }
  if (fit !== undefined && !FITS.includes(fit)) throw new TypeError(`imageUrl: fit must be one of ${FITS.join(', ')}`)
  positive(width, 'width')
  positive(height, 'height')

  const name = preset ?? (width !== undefined ? snap(width) : undefined)
  if (!name) return image.cdnUrl
  const url = image.presets?.[name]
  if (!url) return image.cdnUrl
  if ((height === undefined && fit === undefined) || !TRANSFORM.test(url)) return url

  const presetWidth = IMAGE_PRESETS[name]
  const parts = [`width=${presetWidth}`]
  if (height !== undefined) {
    // With a width, keep its aspect ratio at the preset's width; alone, the height is taken as given.
    parts.push(`height=${width !== undefined ? Math.max(1, Math.round(presetWidth * height / width)) : Math.round(height)}`)
  }
  parts.push(`fit=${fit ?? 'scale-down'}`, 'format=auto', 'onerror=redirect')
  return url.replace(TRANSFORM, `/cdn-cgi/image/${parts.join(',')}/`)
}
