import { describe, it, expect } from 'vitest'

describe('StickyNav exports', () => {
  it('StickyNav is a named export', async () => {
    const mod = await import('./StickyNav')
    expect(typeof mod.StickyNav).toBe('function')
  })

  it('NavSentinel is a named export', async () => {
    const mod = await import('./StickyNav')
    expect(typeof mod.NavSentinel).toBe('function')
  })

  it('has no default export', async () => {
    const mod = await import('./StickyNav')
    expect((mod as { default?: unknown }).default).toBeUndefined()
  })
})
