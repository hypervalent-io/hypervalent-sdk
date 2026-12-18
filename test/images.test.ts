import { IMAGE_PRESETS, imageUrl } from '../src'

import { describe, expect, it } from 'vitest'

const KEY = 'orgs/o/images/i/original.jpg'
const CDN = 'https://cdn.example.com'
const edge = (width: number) => `${CDN}/cdn-cgi/image/width=${width},fit=scale-down,format=auto,onerror=redirect/${KEY}`

const photo = {
  cdnUrl: `${CDN}/${KEY}`,
  presets: { sm: edge(320), md: edge(768), lg: edge(1280), xl: edge(1920) }
}
const thumb = `${CDN}/orgs/o/images/i/thumb_1024.webp`
const stored = {
  cdnUrl: `${CDN}/${KEY}`,
  presets: { sm: thumb, md: thumb, lg: `${CDN}/${KEY}`, xl: `${CDN}/${KEY}` }
}

describe('imageUrl', () => {
  it('lists the presets the API answers', () => {
    expect(IMAGE_PRESETS).toEqual({ sm: 320, md: 768, lg: 1280, xl: 1920 })
  })

  it('answers a preset by name', () => {
    expect(imageUrl(photo, { preset: 'md' })).toBe(edge(768))
  })

  it('snaps a width up to the smallest preset at least that wide, else xl', () => {
    expect(imageUrl(photo, { width: 1 })).toBe(edge(320))
    expect(imageUrl(photo, { width: 320 })).toBe(edge(320))
    expect(imageUrl(photo, { width: 321 })).toBe(edge(768))
    expect(imageUrl(photo, { width: 5000 })).toBe(edge(1920))
  })

  it('prefers the preset over a width', () => {
    expect(imageUrl(photo, { preset: 'sm', width: 1900 })).toBe(edge(320))
  })

  it('answers the original with no size', () => {
    expect(imageUrl(photo)).toBe(photo.cdnUrl)
  })

  it('crops to the aspect ratio of width × height at the snapped preset', () => {
    expect(imageUrl(photo, { width: 400, height: 300, fit: 'cover' }))
      .toBe(`${CDN}/cdn-cgi/image/width=768,height=576,fit=cover,format=auto,onerror=redirect/${KEY}`)
  })

  it('takes a height alone as given, and a fit alone with the preset width', () => {
    expect(imageUrl(photo, { preset: 'sm', height: 200, fit: 'crop' }))
      .toBe(`${CDN}/cdn-cgi/image/width=320,height=200,fit=crop,format=auto,onerror=redirect/${KEY}`)
    expect(imageUrl(photo, { preset: 'lg', fit: 'contain' }))
      .toBe(`${CDN}/cdn-cgi/image/width=1280,fit=contain,format=auto,onerror=redirect/${KEY}`)
  })

  it('answers a stored thumbnail or the original unchanged, whatever the fit', () => {
    expect(imageUrl(stored, { width: 500, height: 500, fit: 'cover' })).toBe(thumb)
    expect(imageUrl(stored, { preset: 'xl' })).toBe(stored.cdnUrl)
  })

  it('falls back to the original when the answer has no presets (API before spec 1.24.0)', () => {
    expect(imageUrl({ cdnUrl: photo.cdnUrl }, { preset: 'md' })).toBe(photo.cdnUrl)
  })

  it('refuses an unknown preset or fit and a size that is not a positive number', () => {
    expect(() => imageUrl(photo, { preset: 'xxl' as never })).toThrow(TypeError)
    expect(() => imageUrl(photo, { width: 300, fit: 'stretch' as never })).toThrow(TypeError)
    expect(() => imageUrl(photo, { width: 0 })).toThrow(TypeError)
    expect(() => imageUrl(photo, { width: 300, height: Number.NaN })).toThrow(TypeError)
  })
})
